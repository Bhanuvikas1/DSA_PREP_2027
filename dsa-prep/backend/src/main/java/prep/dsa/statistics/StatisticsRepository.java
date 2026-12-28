package prep.dsa.statistics;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class StatisticsRepository {

    private static final long DAY = 86_400_000;

    private final JdbcClient jdbc;

    StatisticsRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    void insertVisit(int userId, LocalDate day) {
        jdbc.sql("INSERT IGNORE INTO visits (user_id, day) VALUES (?, ?)").params(userId, day).update();
    }

    int countUsers() {
        return count("SELECT COUNT(*) FROM users");
    }

    int countUsersSince(LocalDate first) {
        return count("SELECT COUNT(*) FROM users WHERE created_at >= ?", first.toEpochDay() * DAY);
    }

    int countActiveSince(LocalDate first) {
        return count("SELECT COUNT(DISTINCT user_id) FROM visits WHERE day >= ?", first);
    }

    int countSolvedProblems() {
        return count("SELECT COUNT(*) FROM problem_results WHERE status IN ('solved', 'hint')");
    }

    int countFinishedDays() {
        return count("SELECT COUNT(*) FROM study_days WHERE done");
    }

    Map<LocalDate, Integer> activeByDay(LocalDate first) {
        Map<LocalDate, Integer> counts = new HashMap<>();
        jdbc.sql("SELECT day, COUNT(*) AS n FROM visits WHERE day >= ? GROUP BY day").param(first)
                .query(row -> { counts.put(row.getObject("day", LocalDate.class), row.getInt("n")); });
        return counts;
    }

    Map<LocalDate, Integer> signUpsByDay(LocalDate first) {
        return countByDay("users", "created_at", first);
    }

    Map<LocalDate, Integer> submissionsByDay(LocalDate first) {
        return countByDay("submissions", "submitted_at", first);
    }

    /** The newest accounts come first. */
    List<Statistics.User> findNewestUsers(int most) {
        return jdbc.sql("""
                SELECT u.id, u.email, u.created_at,
                       (SELECT MAX(day) FROM visits v WHERE v.user_id = u.id) AS last_visit,
                       (SELECT COUNT(*) FROM problem_results p WHERE p.user_id = u.id AND p.status IN ('solved', 'hint')) AS solved,
                       (SELECT COUNT(*) FROM study_days d WHERE d.user_id = u.id AND d.done) AS finished
                FROM users u ORDER BY u.id DESC LIMIT ?""")
                .param(most)
                .query((row, n) -> new Statistics.User(row.getInt("id"), row.getString("email"), row.getLong("created_at"),
                        row.getObject("last_visit", LocalDate.class), row.getInt("solved"), row.getInt("finished")))
                .list();
    }

    /** MySQL updates these sizes about once a day. */
    long getDatabaseSize() {
        return jdbc.sql("SELECT COALESCE(SUM(data_length + index_length), 0) FROM information_schema.tables WHERE table_schema = DATABASE()")
                .query(Long.class).single();
    }

    /** column holds milliseconds since 1970, so a division gives the day in UTC. */
    private Map<LocalDate, Integer> countByDay(String table, String column, LocalDate first) {
        Map<LocalDate, Integer> counts = new HashMap<>();
        jdbc.sql("SELECT %s DIV %d AS epoch_day, COUNT(*) AS n FROM %s WHERE %s >= ? GROUP BY epoch_day".formatted(column, DAY, table, column))
                .param(first.toEpochDay() * DAY)
                .query(row -> { counts.put(LocalDate.ofEpochDay(row.getLong("epoch_day")), row.getInt("n")); });
        return counts;
    }

    private int count(String sql, Object... values) {
        return jdbc.sql(sql).params(values).query(Integer.class).single();
    }
}
