package prep.dsa.account;

import java.time.Duration;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/** The codes that were sent by email. Each address has at most one for each purpose, and only a hash of it is kept. */
@Repository
class EmailCodeRepository {

    static final Duration LIFE = Duration.ofMinutes(15);
    /** A code has only six digits, so it must not be possible to try many. */
    private static final int MAX_TRIES = 5;

    private final JdbcClient jdbc;

    EmailCodeRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    /** Returns a new code, which replaces the previous one. */
    @Transactional
    String create(String email, EmailCodePurpose purpose) {
        long now = System.currentTimeMillis();
        jdbc.sql("DELETE FROM email_codes WHERE expires_at < ?").param(now).update();
        String code = Secrets.emailCode();
        jdbc.sql("REPLACE INTO email_codes (email, purpose, code, tries, expires_at) VALUES (?, ?, ?, 0, ?)")
                .params(email, purpose.name(), hash(email, code), now + LIFE.toMillis()).update();
        return code;
    }

    /** Counts one try. A right code works only once. */
    boolean use(String email, EmailCodePurpose purpose, String code) {
        // The try is counted before the code is compared, so many requests at once don't get more tries.
        int counted = jdbc.sql("""
                UPDATE email_codes SET tries = tries + 1
                WHERE email = ? AND purpose = ? AND tries < ? AND expires_at > ?""")
                .params(email, purpose.name(), MAX_TRIES, System.currentTimeMillis()).update();
        return counted == 1 && jdbc.sql("DELETE FROM email_codes WHERE email = ? AND purpose = ? AND code = ?")
                .params(email, purpose.name(), hash(email, code)).update() == 1;
    }

    private static String hash(String email, String code) {
        return Secrets.hash(email + " " + code);
    }
}
