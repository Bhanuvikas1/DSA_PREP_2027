package prep.dsa.profile;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class ProfileRepository {

    private record Owner(int userId, String name, String leetcode, LocalDate startDate, int planDays, int dailyMinutes) {}

    private final JdbcClient jdbc;

    ProfileRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    Optional<ProfileSettings> findSettings(int userId) {
        return jdbc.sql("SELECT handle, name, leetcode, is_public FROM profiles WHERE user_id = ?").param(userId)
                .query((rs, row) -> new ProfileSettings(rs.getString("handle"), rs.getString("name"), rs.getString("leetcode"),
                        rs.getBoolean("is_public"))).optional();
    }

    /**
     * Throws DuplicateKeyException when another user has the handle.
     * REPLACE would delete the row of that user instead, so this updates or inserts.
     */
    void saveSettings(int userId, ProfileSettings s) {
        int found = jdbc.sql("UPDATE profiles SET handle = ?, name = ?, leetcode = ?, is_public = ? WHERE user_id = ?")
                .params(s.handle(), s.name(), s.leetcode(), s.isPublic(), userId).update();
        if (found == 0) {
            jdbc.sql("INSERT INTO profiles (user_id, handle, name, leetcode, is_public) VALUES (?, ?, ?, ?, ?)")
                    .params(userId, s.handle(), s.name(), s.leetcode(), s.isPublic()).update();
        }
    }

    /** Empty when there is no such page, or when its user has switched it off. A contest appears once it is over. */
    Optional<PublicProfile> findPublic(String handle, long contestsStartedBefore) {
        return jdbc.sql("""
                SELECT profiles.user_id, name, leetcode, start_date, plan_days, daily_minutes FROM profiles
                JOIN plan_settings ON plan_settings.user_id = profiles.user_id
                WHERE handle = ? AND is_public""").param(handle).query(Owner.class).optional().map(owner -> {
            Map<Integer, List<Integer>> contests = new HashMap<>();
            jdbc.sql("""
                    SELECT contest_no, points FROM contest_entries
                    WHERE user_id = ? AND (finished_at IS NOT NULL OR started_at < ?)""")
                    .params(owner.userId(), contestsStartedBefore)
                    .query(rs -> { contests.put(rs.getInt("contest_no"), numbers(rs.getString("points"))); });
            return new PublicProfile(owner.name(), owner.leetcode(), owner.startDate(), owner.planDays(), owner.dailyMinutes(),
                    jdbc.sql("SELECT days FROM plan_order WHERE user_id = ?").param(owner.userId())
                            .query(String.class).optional().map(ProfileRepository::numbers).orElse(null),
                    jdbc.sql("SELECT day FROM study_days WHERE user_id = ? AND done ORDER BY day").param(owner.userId())
                            .query(Integer.class).list(),
                    jdbc.sql("""
                            SELECT problem_id FROM problem_results
                            WHERE user_id = ? AND status IN ('solved', 'hint') ORDER BY problem_id""").param(owner.userId())
                            .query(String.class).list(),
                    contests);
        });
    }

    private static List<Integer> numbers(String text) {
        return Arrays.stream(text.split(",")).map(Integer::valueOf).toList();
    }
}
