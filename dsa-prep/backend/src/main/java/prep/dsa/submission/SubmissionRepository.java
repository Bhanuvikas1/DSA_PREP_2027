package prep.dsa.submission;

import java.util.List;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;

@Repository
class SubmissionRepository {

    private static final String SELECT = """
            SELECT id, problem_id, language, code, passed, total, submitted_at FROM submissions
            WHERE user_id = :user""";
    private static final String NEWEST_FIRST = " ORDER BY submitted_at DESC, id DESC";

    private final JdbcClient jdbc;

    SubmissionRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    List<Submission> findAll(int userId) {
        return jdbc.sql(SELECT + NEWEST_FIRST).param("user", userId).query(Submission.class).list();
    }

    List<Submission> findByProblem(int userId, String problemId) {
        return jdbc.sql(SELECT + " AND problem_id = :problem" + NEWEST_FIRST)
                .param("user", userId).param("problem", problemId).query(Submission.class).list();
    }

    Submission insert(int userId, Submission.Request s, long submittedAt) {
        // The same program with the same result is one submission, with the latest time.
        jdbc.sql("""
                DELETE FROM submissions WHERE user_id = :user AND problem_id = :problem AND language = :language
                AND passed = :passed AND total = :total AND code = BINARY :code""")
                .param("user", userId).param("problem", s.problemId()).param("language", s.language())
                .param("passed", s.passed()).param("total", s.total()).param("code", s.code()).update();
        GeneratedKeyHolder key = new GeneratedKeyHolder();
        jdbc.sql("""
                INSERT INTO submissions (user_id, problem_id, language, code, passed, total, submitted_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)""")
                .params(userId, s.problemId(), s.language(), s.code(), s.passed(), s.total(), submittedAt).update(key);
        return new Submission(key.getKey().longValue(), s.problemId(), s.language(), s.code(), s.passed(), s.total(), submittedAt);
    }

    /** Keeps `most` submissions of a problem. The oldest that failed go first, then the oldest that passed. */
    void deleteBeyond(int userId, String problemId, int most) {
        int count = jdbc.sql("SELECT COUNT(*) FROM submissions WHERE user_id = ? AND problem_id = ?")
                .params(userId, problemId).query(Integer.class).single();
        if (count > most) {
            jdbc.sql("DELETE FROM submissions WHERE user_id = ? AND problem_id = ? ORDER BY passed = total, submitted_at LIMIT ?")
                    .params(userId, problemId, count - most).update();
        }
    }
}
