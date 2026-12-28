package prep.dsa.account;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
class AccountRepository {

    record Account(int id, String email, String password) {}

    private static final List<String> TABLES = List.of("plan_settings", "plan_order", "study_days", "problem_results",
            "design_sessions", "day_tasks", "explanations", "solutions", "contest_entries", "earlier_contest_entries", "mistakes", "drill_answers",
            "submissions", "feedback_messages", "visits", "profiles", "group_messages", "group_members", "logins");
    private static final String SELECT = "SELECT id, email, password FROM users WHERE ";

    private final JdbcClient jdbc;
    private final ApplicationEventPublisher events;

    AccountRepository(JdbcClient jdbc, ApplicationEventPublisher events) {
        this.jdbc = jdbc;
        this.events = events;
    }

    Optional<Account> findByEmail(String email) {
        return jdbc.sql(SELECT + "email = ?").param(email).query(Account.class).optional();
    }

    Account get(int id) {
        return jdbc.sql(SELECT + "id = ?").param(id).query(Account.class).single();
    }

    /** Throws DuplicateKeyException when the address already has an account. */
    @Transactional
    int create(String email, String password, LocalDate startDate) {
        GeneratedKeyHolder key = new GeneratedKeyHolder();
        jdbc.sql("INSERT INTO users (email, password, created_at) VALUES (?, ?, ?)")
                .params(email, password, System.currentTimeMillis()).update(key);
        int id = key.getKey().intValue();
        jdbc.sql("INSERT INTO plan_settings (user_id, start_date) VALUES (?, ?)").params(id, startDate).update();
        return id;
    }

    /** A new password logs out every browser. */
    @Transactional
    void changePassword(int id, String password) {
        jdbc.sql("UPDATE users SET password = ? WHERE id = ?").params(password, id).update();
        jdbc.sql("DELETE FROM logins WHERE user_id = ?").param(id).update();
    }

    @Transactional
    void delete(int id) {
        TABLES.forEach(table -> jdbc.sql("DELETE FROM " + table + " WHERE user_id = ?").param(id).update());
        jdbc.sql("DELETE FROM users WHERE id = ?").param(id).update();
        events.publishEvent(new AccountDeleted(id));
    }

    /** Returns the secret for the cookie of this browser. */
    String createLogin(int id) {
        long now = System.currentTimeMillis();
        jdbc.sql("DELETE FROM logins WHERE expires_at < ?").param(now).update();
        String token = Secrets.token();
        jdbc.sql("INSERT INTO logins (token, user_id, expires_at) VALUES (?, ?, ?)")
                .params(Secrets.hash(token), id, now + LoginCookie.LIFE.toMillis()).update();
        return token;
    }

    void deleteLogin(String token) {
        jdbc.sql("DELETE FROM logins WHERE token = ?").param(Secrets.hash(token)).update();
    }

    /** Returns null when the secret is missing, wrong or too old. */
    Integer findUserId(String token) {
        return token == null ? null
                : jdbc.sql("SELECT user_id FROM logins WHERE token = ? AND expires_at > ?")
                        .params(Secrets.hash(token), System.currentTimeMillis()).query(Integer.class).optional().orElse(null);
    }
}
