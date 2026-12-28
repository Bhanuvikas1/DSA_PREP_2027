package prep.dsa.group;

import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;

@Repository
class GroupRepository {

    record Group(long id, String name, String inviteCode) {}

    record Membership(int userId, String name, boolean isAdmin) {}

    /** Older messages of a group are deleted. */
    private static final int KEPT_MESSAGES = 5000;
    private static final String MESSAGES = """
            SELECT m.id, m.user_id AS member_id, g.name AS author, m.text, m.problem_id, m.sent_at
            FROM group_messages m LEFT JOIN group_members g ON g.group_id = m.group_id AND g.user_id = m.user_id
            WHERE m.group_id = ?""";

    private final JdbcClient jdbc;

    GroupRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    long create(String name, String inviteCode) {
        GeneratedKeyHolder key = new GeneratedKeyHolder();
        jdbc.sql("INSERT INTO study_groups (name, invite_code, created_at) VALUES (?, ?, ?)")
                .params(name, inviteCode, System.currentTimeMillis()).update(key);
        return key.getKey().longValue();
    }

    Optional<Group> find(long id) {
        return jdbc.sql("SELECT id, name, invite_code FROM study_groups WHERE id = ?").param(id).query(Group.class).optional();
    }

    Optional<Group> findByCode(String inviteCode) {
        return jdbc.sql("SELECT id, name, invite_code FROM study_groups WHERE invite_code = ?").param(inviteCode)
                .query(Group.class).optional();
    }

    /** Until the end of the transaction, nobody else can join or leave the group. Returns false when it no longer exists. */
    boolean lock(long id) {
        return jdbc.sql("SELECT id FROM study_groups WHERE id = ? FOR UPDATE").param(id).query(Long.class).optional().isPresent();
    }

    void setInviteCode(long id, String inviteCode) {
        jdbc.sql("UPDATE study_groups SET invite_code = ? WHERE id = ?").params(inviteCode, id).update();
    }

    List<StudyGroup.Summary> findOfUser(int userId) {
        return jdbc.sql("""
                SELECT g.id, g.name,
                    (SELECT COUNT(*) FROM group_members WHERE group_id = g.id) AS member_count,
                    (SELECT COUNT(*) FROM group_messages WHERE group_id = g.id AND id > me.last_read AND user_id <> me.user_id) AS unread_count
                FROM group_members me JOIN study_groups g ON g.id = me.group_id
                WHERE me.user_id = ? ORDER BY g.name, g.id""").param(userId).query(StudyGroup.Summary.class).list();
    }

    int countOfUser(int userId) {
        return jdbc.sql("SELECT COUNT(*) FROM group_members WHERE user_id = ?").param(userId).query(Integer.class).single();
    }

    /** In the order in which they joined. */
    List<Membership> findMembers(long id) {
        return jdbc.sql("SELECT user_id, name, is_admin FROM group_members WHERE group_id = ? ORDER BY joined_at, user_id").param(id)
                .query(Membership.class).list();
    }

    Optional<Membership> findMember(long id, int userId) {
        return jdbc.sql("SELECT user_id, name, is_admin FROM group_members WHERE group_id = ? AND user_id = ?").params(id, userId)
                .query(Membership.class).optional();
    }

    /** Throws DuplicateKeyException when the name is taken in this group. Messages from before are not counted as unread. */
    void addMember(long id, int userId, String name, boolean isAdmin) {
        jdbc.sql("""
                INSERT INTO group_members (group_id, user_id, name, is_admin, joined_at, last_read)
                SELECT ?, ?, ?, ?, ?, COALESCE(MAX(id), 0) FROM group_messages WHERE group_id = ?""")
                .params(id, userId, name, isAdmin, System.currentTimeMillis(), id).update();
    }

    void removeMember(long id, int userId) {
        jdbc.sql("DELETE FROM group_members WHERE group_id = ? AND user_id = ?").params(id, userId).update();
    }

    void makeAdmin(long id, int userId) {
        jdbc.sql("UPDATE group_members SET is_admin = TRUE WHERE group_id = ? AND user_id = ?").params(id, userId).update();
    }

    void delete(long id) {
        jdbc.sql("DELETE FROM group_messages WHERE group_id = ?").param(id).update();
        jdbc.sql("DELETE FROM group_members WHERE group_id = ?").param(id).update();
        jdbc.sql("DELETE FROM study_groups WHERE id = ?").param(id).update();
    }

    /** The groups that nobody leads, because their only admin is gone. */
    List<Long> findWithoutAdmin() {
        return jdbc.sql("""
                SELECT id FROM study_groups g
                WHERE NOT EXISTS (SELECT 1 FROM group_members WHERE group_id = g.id AND is_admin)""").query(Long.class).list();
    }

    /** The newest messages before a message, or the newest of all when `before` is null. They come in the order in which they were sent. */
    List<GroupMessage> findMessages(long id, Long before, int most) {
        return jdbc.sql("SELECT * FROM (" + MESSAGES + " AND m.id < ? ORDER BY m.id DESC LIMIT ?) page ORDER BY id")
                .params(id, before == null ? Long.MAX_VALUE : before, most).query(GroupMessage.class).list();
    }

    Optional<GroupMessage> findMessage(long id, long messageId) {
        return jdbc.sql(MESSAGES + " AND m.id = ?").params(id, messageId).query(GroupMessage.class).optional();
    }

    long addMessage(long id, int userId, GroupMessage.Request message) {
        GeneratedKeyHolder key = new GeneratedKeyHolder();
        jdbc.sql("INSERT INTO group_messages (group_id, user_id, text, problem_id, sent_at) VALUES (?, ?, ?, ?, ?)")
                .params(id, userId, message.text().strip(), message.problemId(), System.currentTimeMillis()).update(key);
        jdbc.sql("""
                DELETE FROM group_messages WHERE group_id = ? AND id <=
                    (SELECT id FROM (SELECT id FROM group_messages WHERE group_id = ? ORDER BY id DESC LIMIT 1 OFFSET ?) oldest)""")
                .params(id, id, KEPT_MESSAGES).update();
        return key.getKey().longValue();
    }

    void deleteMessage(long id, long messageId) {
        jdbc.sql("DELETE FROM group_messages WHERE group_id = ? AND id = ?").params(id, messageId).update();
    }

    void markRead(long id, int userId, long messageId) {
        jdbc.sql("UPDATE group_members SET last_read = GREATEST(last_read, ?) WHERE group_id = ? AND user_id = ?")
                .params(messageId, id, userId).update();
    }
}
