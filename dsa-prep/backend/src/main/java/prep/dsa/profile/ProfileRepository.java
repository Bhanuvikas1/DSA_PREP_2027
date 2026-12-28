package prep.dsa.profile;

import java.util.Optional;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

import prep.dsa.progress.StudyResultsRepository;

@Repository
class ProfileRepository {

    private record Owner(int userId, String name, String leetcode) {}

    private final JdbcClient jdbc;
    private final StudyResultsRepository results;

    ProfileRepository(JdbcClient jdbc, StudyResultsRepository results) {
        this.jdbc = jdbc;
        this.results = results;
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

    /** Empty when there is no such page, or when its user has switched it off. */
    Optional<PublicProfile> findPublic(String handle) {
        return jdbc.sql("SELECT user_id, name, leetcode FROM profiles WHERE handle = ? AND is_public").param(handle)
                .query(Owner.class).optional()
                .map(owner -> new PublicProfile(owner.name(), owner.leetcode(), results.find(owner.userId())));
    }
}
