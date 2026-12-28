package prep.dsa.progress;

import java.time.Duration;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
public class StudyResultsRepository {

    private static final Duration CONTEST = Duration.ofMinutes(70);

    private record Plan(LocalDate startDate, int planDays, int dailyMinutes) {}

    private final JdbcClient jdbc;

    StudyResultsRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    /** A contest appears once it is over. */
    public StudyResults find(int userId) {
        Plan plan = jdbc.sql("SELECT start_date, plan_days, daily_minutes FROM plan_settings WHERE user_id = ?").param(userId)
                .query(Plan.class).optional().orElseGet(() -> new Plan(LocalDate.now(), 100, 120));
        Map<Integer, List<Integer>> contests = new HashMap<>();
        jdbc.sql("""
                SELECT contest_no, points FROM contest_entries
                WHERE user_id = ? AND (finished_at IS NOT NULL OR started_at < ?)""")
                .params(userId, System.currentTimeMillis() - CONTEST.toMillis())
                .query(rs -> { contests.put(rs.getInt("contest_no"), numbers(rs.getString("points"))); });
        return new StudyResults(plan.startDate(), plan.planDays(), plan.dailyMinutes(),
                jdbc.sql("SELECT days FROM plan_order WHERE user_id = ?").param(userId)
                        .query(String.class).optional().map(StudyResultsRepository::numbers).orElse(null),
                jdbc.sql("SELECT day FROM study_days WHERE user_id = ? AND done ORDER BY day").param(userId)
                        .query(Integer.class).list(),
                jdbc.sql("""
                        SELECT problem_id FROM problem_results
                        WHERE user_id = ? AND status IN ('solved', 'hint') ORDER BY problem_id""").param(userId)
                        .query(String.class).list(),
                contests);
    }

    private static List<Integer> numbers(String text) {
        return Arrays.stream(text.split(",")).map(Integer::valueOf).toList();
    }
}
