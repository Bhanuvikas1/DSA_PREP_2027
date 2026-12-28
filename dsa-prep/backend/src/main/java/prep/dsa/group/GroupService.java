package prep.dsa.group;

import java.security.SecureRandom;
import java.time.Duration;
import java.util.HexFormat;
import java.util.List;

import org.springframework.context.event.EventListener;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountDeleted;
import prep.dsa.account.AccountService;
import prep.dsa.common.RateLimiter;
import prep.dsa.feedback.FeedbackService;
import prep.dsa.group.GroupRepository.Group;
import prep.dsa.group.GroupRepository.Membership;
import prep.dsa.progress.StudyResultsRepository;

/**
 * The rules for study groups. Only members can see a group: for everyone else, the answer is the same as for one that does not exist.
 * An admin can remove members and messages. The person who creates a group is its admin, and the longest member follows them.
 */
@Service
class GroupService {

    static final int MAX_MEMBERS = 30;
    static final int MAX_GROUPS = 10;
    static final int MESSAGES_PER_MINUTE = 20;
    private static final int PAGE = 50;

    private final SecureRandom random = new SecureRandom();
    private final GroupRepository groups;
    private final StudyResultsRepository results;
    private final AccountService accounts;
    private final FeedbackService feedback;
    private final RateLimiter messagesPerUser = new RateLimiter(MESSAGES_PER_MINUTE, Duration.ofMinutes(1).toMillis());
    private final RateLimiter newGroupsPerUser = new RateLimiter(20, Duration.ofDays(1).toMillis());
    private final RateLimiter codesPerUser = new RateLimiter(60, Duration.ofHours(1).toMillis());

    GroupService(GroupRepository groups, StudyResultsRepository results, AccountService accounts, FeedbackService feedback) {
        this.groups = groups;
        this.results = results;
        this.accounts = accounts;
        this.feedback = feedback;
    }

    List<StudyGroup.Summary> list(int userId) {
        return groups.findOfUser(userId);
    }

    StudyGroup get(int userId, long id) {
        requireMember(userId, id);
        Group group = groups.find(id).orElseThrow(GroupService::notFound);
        List<StudyGroup.Member> members = groups.findMembers(id).stream()
                .map(m -> new StudyGroup.Member(m.userId(), m.name(), m.isAdmin(), m.userId() == userId, results.find(m.userId())))
                .toList();
        return new StudyGroup(group.id(), group.name(), group.inviteCode(), members);
    }

    @Transactional
    long create(int userId, StudyGroup.NewGroup request) {
        limit(newGroupsPerUser.allows(key(userId)), "You have created many groups today. Try again tomorrow.");
        requireRoomForGroup(userId);
        long id = groups.create(request.name().strip(), newCode());
        groups.addMember(id, userId, request.memberName().strip(), true);
        return id;
    }

    StudyGroup.Invitation getInvitation(int userId, String inviteCode) {
        Group group = findInvited(userId, inviteCode);
        List<Membership> members = groups.findMembers(group.id());
        return new StudyGroup.Invitation(group.id(), group.name(), members.size(), members.stream().anyMatch(m -> m.userId() == userId));
    }

    /** Joining twice changes nothing. */
    @Transactional
    long join(int userId, StudyGroup.NewMembership request) {
        long id = findInvited(userId, request.inviteCode()).id();
        if (!groups.lock(id)) {
            throw notFound();
        }
        if (groups.findMember(id, userId).isPresent()) {
            return id;
        }
        requireRoomForGroup(userId);
        if (groups.findMembers(id).size() >= MAX_MEMBERS) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This group is full. A group can have " + MAX_MEMBERS + " members.");
        }
        try {
            groups.addMember(id, userId, request.memberName().strip(), false);
        } catch (DuplicateKeyException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Someone in this group already has this name. Choose another one.");
        }
        return id;
    }

    /** The old link stops working. */
    String renewCode(int userId, long id) {
        requireAdmin(userId, id);
        String code = newCode();
        groups.setInviteCode(id, code);
        return code;
    }

    /** Members can remove themselves, and an admin can remove anyone. */
    @Transactional
    void removeMember(int userId, long id, int memberId) {
        groups.lock(id);
        if (memberId == userId) {
            requireMember(userId, id);
        } else {
            requireAdmin(userId, id);
        }
        groups.removeMember(id, memberId);
        if (memberId != userId) {
            groups.setInviteCode(id, newCode()); // or they could come back with the old link
        }
        findNewAdmin(id);
    }

    /** Runs in the transaction that deletes the account. */
    @EventListener
    void leaveGroups(AccountDeleted event) {
        groups.findWithoutAdmin().forEach(id -> {
            groups.lock(id);
            findNewAdmin(id);
        });
    }

    List<GroupMessage> listMessages(int userId, long id, Long before) {
        requireMember(userId, id);
        return groups.findMessages(id, before, PAGE);
    }

    GroupMessage send(int userId, long id, GroupMessage.Request request) {
        requireMember(userId, id);
        if (request.text().isBlank() && request.problemId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Write something first.");
        }
        limit(messagesPerUser.allows(key(userId)), "You are sending messages very fast. Wait a minute.");
        return groups.findMessage(id, groups.addMessage(id, userId, request)).orElseThrow(GroupService::notFound);
    }

    /** The author and an admin can delete a message. So can the owner of the site, for messages that were reported. */
    void deleteMessage(int userId, long id, long messageId) {
        if (!accounts.isOwner(userId)) {
            Membership member = requireMember(userId, id);
            GroupMessage message = groups.findMessage(id, messageId).orElseThrow(GroupService::notFound);
            if (!member.isAdmin() && message.memberId() != userId) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only delete your own messages.");
            }
        }
        groups.deleteMessage(id, messageId);
    }

    /** Sends a copy of the message to the owner of the site. */
    void report(int userId, long id, long messageId) {
        requireMember(userId, id);
        GroupMessage message = groups.findMessage(id, messageId).orElseThrow(GroupService::notFound);
        feedback.send(userId, "group/%d/%d".formatted(id, messageId), "Reported message from %s (%s):\n\n%s".formatted(
                message.author() == null ? "a former member" : message.author(), accounts.getEmail(message.memberId()), message.text()));
    }

    void markRead(int userId, long id, long messageId) {
        requireMember(userId, id);
        groups.markRead(id, userId, messageId);
    }

    private void findNewAdmin(long id) {
        List<Membership> members = groups.findMembers(id);
        if (members.isEmpty()) {
            groups.delete(id);
        } else if (members.stream().noneMatch(Membership::isAdmin)) {
            groups.makeAdmin(id, members.get(0).userId());
        }
    }

    private Group findInvited(int userId, String inviteCode) {
        limit(codesPerUser.allows(key(userId)), "Too many tries. Wait an hour and try again.");
        return groups.findByCode(inviteCode).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "This invitation no longer works. Ask your friend for a new link."));
    }

    private Membership requireMember(int userId, long id) {
        return groups.findMember(id, userId).orElseThrow(GroupService::notFound);
    }

    private void requireAdmin(int userId, long id) {
        if (!requireMember(userId, id).isAdmin()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only the admin of the group can do this.");
        }
    }

    private void requireRoomForGroup(int userId) {
        if (groups.countOfUser(userId) >= MAX_GROUPS) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "You can be in " + MAX_GROUPS + " groups at the same time. Leave one first.");
        }
    }

    private static void limit(boolean isAllowed, String message) {
        if (!isAllowed) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, message);
        }
    }

    private static ResponseStatusException notFound() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "There is no such group, or you are not a member.");
    }

    /** Too long to guess. */
    private String newCode() {
        byte[] bytes = new byte[16];
        random.nextBytes(bytes);
        return HexFormat.of().formatHex(bytes);
    }

    private static String key(int userId) {
        return String.valueOf(userId);
    }
}
