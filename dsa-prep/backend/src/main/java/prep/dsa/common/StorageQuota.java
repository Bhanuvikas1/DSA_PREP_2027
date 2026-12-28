package prep.dsa.common;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

/** Limits how much one user can store. Nobody reaches this by studying, but a script could fill the disk. */
@Component
public class StorageQuota {

    private final JdbcClient jdbc;

    StorageQuota(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    /** Throws an error with status 507 when the user has no room left. */
    public void requireRoom(int userId) {
        boolean hasRoom = jdbc.sql("""
                SELECT (SELECT COUNT(*) FROM problem_results WHERE user_id = :user) < 2000
                   AND (SELECT COUNT(*) FROM explanations WHERE user_id = :user) < 2000
                   AND (SELECT COUNT(*) FROM mistakes WHERE user_id = :user) < 2000
                   AND (SELECT COUNT(*) FROM drill_answers WHERE user_id = :user) < 2000
                   AND (SELECT COUNT(*) FROM solutions WHERE user_id = :user) < 2000
                   AND (SELECT COALESCE(SUM(LENGTH(code)), 0) FROM solutions WHERE user_id = :user) < 20000000
                   AND (SELECT COALESCE(SUM(LENGTH(code)), 0) FROM submissions WHERE user_id = :user) < 20000000""")
                .param("user", userId).query(Boolean.class).single();
        if (!hasRoom) {
            throw new ResponseStatusException(HttpStatus.INSUFFICIENT_STORAGE, "Your storage is full.");
        }
    }
}
