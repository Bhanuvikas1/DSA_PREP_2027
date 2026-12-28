package prep.dsa.group;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.contains;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;
import java.util.stream.IntStream;

import org.assertj.core.api.ThrowableAssert.ThrowingCallable;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountDeleted;
import prep.dsa.account.AccountService;
import prep.dsa.feedback.FeedbackService;
import prep.dsa.group.GroupRepository.Group;
import prep.dsa.group.GroupRepository.Membership;
import prep.dsa.progress.StudyResultsRepository;

class GroupServiceTest {

    private static final long GROUP = 4;
    private static final int ADMIN = 7;
    private static final int MEMBER = 8;
    private static final int STRANGER = 9;
    private static final int OWNER = 2;
    private static final String CODE = "0123456789abcdef0123456789abcdef";
    private static final GroupMessage.Request HELLO = new GroupMessage.Request("Hello", null);

    private final GroupRepository groups = mock();
    private final AccountService accounts = mock();
    private final FeedbackService feedback = mock();
    private final StudyResultsRepository results = mock();
    private final GroupService service = new GroupService(groups, results, accounts, feedback);

    @BeforeEach
    void setUp() {
        Group group = new Group(GROUP, "Friends", CODE);
        when(groups.find(GROUP)).thenReturn(Optional.of(group));
        when(groups.findByCode(CODE)).thenReturn(Optional.of(group));
        when(groups.lock(GROUP)).thenReturn(true);
        setMembers(new Membership(ADMIN, "Ann", true), new Membership(MEMBER, "Ben", false));
        when(groups.findMessage(GROUP, 81)).thenReturn(Optional.of(new GroupMessage(81, ADMIN, "Ann", "Hi", null, 1)));
        when(groups.findMessage(GROUP, 82)).thenReturn(Optional.of(new GroupMessage(82, MEMBER, "Ben", "Hey", null, 2)));
        when(accounts.isOwner(OWNER)).thenReturn(true);
    }

    @Test
    void hidesTheGroupFromStrangers() {
        List<ThrowingCallable> calls = List.of(() -> service.get(STRANGER, GROUP), () -> service.listMessages(STRANGER, GROUP, null),
                () -> service.send(STRANGER, GROUP, HELLO), () -> service.report(STRANGER, GROUP, 81), () -> service.markRead(STRANGER, GROUP, 81),
                () -> service.renewCode(STRANGER, GROUP), () -> service.removeMember(STRANGER, GROUP, MEMBER),
                () -> service.deleteMessage(STRANGER, GROUP, 81), () -> service.get(OWNER, GROUP), () -> service.listMessages(OWNER, GROUP, null));
        calls.forEach(call -> assertFails(HttpStatus.NOT_FOUND, call));
        verify(groups, never()).addMessage(anyLong(), anyInt(), any());
        verify(groups, never()).removeMember(anyLong(), anyInt());
    }

    @Test
    void onlyTheAdminCanRemoveOthersOrRenewTheLink() {
        assertFails(HttpStatus.FORBIDDEN, () -> service.removeMember(MEMBER, GROUP, ADMIN));
        assertFails(HttpStatus.FORBIDDEN, () -> service.renewCode(MEMBER, GROUP));
        service.removeMember(ADMIN, GROUP, MEMBER);
        verify(groups).removeMember(GROUP, MEMBER);
        verify(groups).setInviteCode(eq(GROUP), anyString());
        assertThat(service.renewCode(ADMIN, GROUP)).matches("[0-9a-f]{32}").isNotEqualTo(CODE);
    }

    @Test
    void theLongestMemberFollowsAnAdminWhoLeaves() {
        when(groups.findMembers(GROUP)).thenReturn(List.of(new Membership(MEMBER, "Ben", false), new Membership(STRANGER, "Cy", false)));
        service.removeMember(ADMIN, GROUP, ADMIN);
        verify(groups).makeAdmin(GROUP, MEMBER);
        verify(groups, never()).delete(anyLong());
    }

    @Test
    void deletesAGroupThatIsEmptyAfterAnAccountIsDeleted() {
        when(groups.findWithoutAdmin()).thenReturn(List.of(GROUP));
        when(groups.findMembers(GROUP)).thenReturn(List.of());
        service.leaveGroups(new AccountDeleted(ADMIN));
        verify(groups).delete(GROUP);
    }

    @Test
    void joiningAgainChangesNothing() {
        assertThat(service.join(MEMBER, new StudyGroup.NewMembership(CODE, "Benny"))).isEqualTo(GROUP);
        verify(groups, never()).addMember(anyLong(), anyInt(), anyString(), anyBoolean());
    }

    @Test
    void refusesATakenNameAFullGroupAndTooManyGroups() {
        StudyGroup.NewMembership wish = new StudyGroup.NewMembership(CODE, "Ann");
        doThrow(new DuplicateKeyException("name")).when(groups).addMember(GROUP, STRANGER, "Ann", false);
        assertFails(HttpStatus.CONFLICT, () -> service.join(STRANGER, wish));
        when(groups.countOfUser(STRANGER)).thenReturn(GroupService.MAX_GROUPS);
        assertFails(HttpStatus.CONFLICT, () -> service.join(STRANGER, wish));
        when(groups.countOfUser(STRANGER)).thenReturn(0);
        setMembers(IntStream.range(100, 100 + GroupService.MAX_MEMBERS).mapToObj(i -> new Membership(i, "M" + i, i == 100)).toArray(Membership[]::new));
        assertFails(HttpStatus.CONFLICT, () -> service.join(STRANGER, wish));
    }

    @Test
    void theAuthorTheAdminAndTheOwnerOfTheSiteCanDeleteAMessage() {
        assertFails(HttpStatus.FORBIDDEN, () -> service.deleteMessage(MEMBER, GROUP, 81));
        verify(groups, never()).deleteMessage(anyLong(), anyLong());
        service.deleteMessage(MEMBER, GROUP, 82);
        service.deleteMessage(ADMIN, GROUP, 82);
        service.deleteMessage(OWNER, GROUP, 81);
        verify(groups).deleteMessage(GROUP, 81);
    }

    @Test
    void refusesEmptyAndTooManyMessages() {
        assertFails(HttpStatus.BAD_REQUEST, () -> service.send(MEMBER, GROUP, new GroupMessage.Request("  ", null)));
        when(groups.findMessage(eq(GROUP), anyLong())).thenReturn(Optional.of(new GroupMessage(83, MEMBER, "Ben", "Hello", null, 3)));
        for (int i = 0; i < GroupService.MESSAGES_PER_MINUTE; i++) {
            service.send(MEMBER, GROUP, HELLO);
        }
        assertFails(HttpStatus.TOO_MANY_REQUESTS, () -> service.send(MEMBER, GROUP, HELLO));
    }

    @Test
    void sendsAReportToTheOwner() {
        when(accounts.getEmail(ADMIN)).thenReturn("ann@example.com");
        service.report(MEMBER, GROUP, 81);
        verify(feedback).send(eq(MEMBER), eq("group/4/81"), contains("Hi"));
    }

    private void setMembers(Membership... members) {
        when(groups.findMembers(GROUP)).thenReturn(List.of(members));
        for (Membership m : members) {
            when(groups.findMember(GROUP, m.userId())).thenReturn(Optional.of(m));
        }
    }

    private static void assertFails(HttpStatus status, ThrowingCallable call) {
        assertThatThrownBy(call).isInstanceOfSatisfying(ResponseStatusException.class, e -> assertThat(e.getStatusCode()).isEqualTo(status));
    }
}
