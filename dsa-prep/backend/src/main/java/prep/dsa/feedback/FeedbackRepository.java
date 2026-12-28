package prep.dsa.feedback;

import java.util.List;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class FeedbackRepository {

    private final JdbcClient jdbc;

    FeedbackRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    void insert(int userId, FeedbackMessage.Request request, long sentAt) {
        jdbc.sql("INSERT INTO feedback_messages (user_id, target, message, sent_at) VALUES (?, ?, ?, ?)")
                .params(userId, request.target(), request.message().strip(), sentAt).update();
    }

    /** The newest come first. */
    List<FeedbackMessage> findNewest(int most) {
        return jdbc.sql("""
                SELECT m.id, u.email AS sender, m.target, m.message, m.sent_at, m.is_done
                FROM feedback_messages m LEFT JOIN users u ON u.id = m.user_id
                ORDER BY m.sent_at DESC, m.id DESC LIMIT ?""")
                .param(most)
                .query((row, n) -> new FeedbackMessage(row.getLong("id"), row.getString("sender"), row.getString("target"),
                        row.getString("message"), row.getLong("sent_at"), row.getBoolean("is_done")))
                .list();
    }

    void setDone(long id, boolean isDone) {
        jdbc.sql("UPDATE feedback_messages SET is_done = ? WHERE id = ?").params(isDone, id).update();
    }

    void delete(long id) {
        jdbc.sql("DELETE FROM feedback_messages WHERE id = ?").param(id).update();
    }
}
