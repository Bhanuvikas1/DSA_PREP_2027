package prep.dsa.community;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;

import prep.dsa.community.CommunityProblem.Draft;
import prep.dsa.community.CommunityProblem.Status;
import prep.dsa.community.CommunityProblem.TestCase;
import tools.jackson.databind.json.JsonMapper;

@Repository
class CommunityRepository {

    /** authorId is null when the author has deleted their account. */
    record Stored(Integer authorId, Status status, String note, long updatedAt, Draft content) {}

    private static final JsonMapper JSON = JsonMapper.builder().build();
    private static final String SUMMARIES = "SELECT id, title, difficulty, pattern, contributor, status, updated_at FROM community_problems ";

    private final JdbcClient jdbc;

    CommunityRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    /** The newest come first. */
    List<CommunityProblem.Summary> findByStatus(Status status) {
        return jdbc.sql(SUMMARIES + "WHERE status = ? ORDER BY id DESC").param(status.name()).query(CommunityProblem.Summary.class).list();
    }

    List<CommunityProblem.Summary> findByAuthor(int userId) {
        return jdbc.sql(SUMMARIES + "WHERE user_id = ? ORDER BY id DESC").param(userId).query(CommunityProblem.Summary.class).list();
    }

    Optional<Stored> find(long id) {
        return jdbc.sql("SELECT * FROM community_problems WHERE id = ?").param(id).query((rs, row) -> read(rs)).optional();
    }

    /** How many problems of a user are not approved. */
    int countUndecided(int userId) {
        return jdbc.sql("SELECT COUNT(*) FROM community_problems WHERE user_id = ? AND status <> 'APPROVED'").param(userId)
                .query(Integer.class).single();
    }

    long insert(int userId, Draft d, long now) {
        GeneratedKeyHolder key = new GeneratedKeyHolder();
        content("""
                INSERT INTO community_problems SET user_id = :user, status = 'WAITING', note = '', updated_at = :now,""" + CONTENT, d)
                .param("user", userId).param("now", now).update(key);
        return key.getKey().longValue();
    }

    /** Returns false when the problem has changed since `readAt`. */
    boolean update(long id, Draft d, Status status, long readAt, long now) {
        return content("UPDATE community_problems SET status = :status, updated_at = :now," + CONTENT
                + " WHERE id = :id AND updated_at = :readAt", d)
                .param("status", status.name()).param("now", now).param("id", id).param("readAt", readAt).update() > 0;
    }

    /** Returns false when the problem has changed since `readAt`. */
    boolean decide(long id, Status status, String note, long readAt, long now) {
        return jdbc.sql("UPDATE community_problems SET status = ?, note = ?, updated_at = ? WHERE id = ? AND updated_at = ?")
                .params(status.name(), note, now, id, readAt).update() > 0;
    }

    void delete(long id) {
        jdbc.sql("DELETE FROM community_problems WHERE id = ?").param(id).update();
    }

    void forgetAuthor(int userId) {
        jdbc.sql("DELETE FROM community_problems WHERE user_id = ? AND status <> 'APPROVED'").param(userId).update();
        jdbc.sql("UPDATE community_problems SET user_id = NULL, contributor = '', note = '' WHERE user_id = ?").param(userId).update();
    }

    private static final String CONTENT = """
             title = :title, difficulty = :difficulty, pattern = :pattern, contributor = :contributor, statement = :statement,
             limits = :limits, signature = :signature, is_any_order = :isAnyOrder, tests = :tests, approach = :approach,
             solution_language = :solutionLanguage, solution_code = :solutionCode""";

    private JdbcClient.StatementSpec content(String sql, Draft d) {
        return jdbc.sql(sql).param("title", d.title().strip()).param("difficulty", d.difficulty()).param("pattern", d.pattern())
                .param("contributor", d.contributor().strip()).param("statement", d.statement().strip()).param("limits", d.limits().strip())
                .param("signature", d.signature()).param("isAnyOrder", d.isAnyOrder()).param("tests", JSON.writeValueAsString(d.tests()))
                .param("approach", d.approach().strip()).param("solutionLanguage", d.solutionLanguage()).param("solutionCode", d.solutionCode());
    }

    private static Stored read(ResultSet rs) throws SQLException {
        Draft content = new Draft(rs.getString("title"), rs.getString("difficulty"), rs.getString("pattern"), rs.getString("contributor"),
                rs.getString("statement"), rs.getString("limits"), rs.getString("signature"), rs.getBoolean("is_any_order"),
                List.of(JSON.readValue(rs.getString("tests"), TestCase[].class)), rs.getString("approach"),
                rs.getString("solution_language"), rs.getString("solution_code"));
        return new Stored(rs.getObject("user_id", Integer.class), Status.valueOf(rs.getString("status")), rs.getString("note"),
                rs.getLong("updated_at"), content);
    }
}
