package prep.dsa.community;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;

import jakarta.validation.Validation;
import jakarta.validation.Validator;

import org.assertj.core.api.ThrowableAssert.ThrowingCallable;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountDeleted;
import prep.dsa.account.AccountService;
import prep.dsa.community.CommunityProblem.Decision;
import prep.dsa.community.CommunityProblem.Draft;
import prep.dsa.community.CommunityProblem.Status;
import prep.dsa.community.CommunityProblem.TestCase;
import prep.dsa.community.CommunityRepository.Stored;

class CommunityServiceTest {

    private static final long WAITING = 1;
    private static final long APPROVED = 2;
    private static final int OWNER = 2;
    private static final int AUTHOR = 7;
    private static final int STRANGER = 9;
    private static final long READ_AT = 100;
    private static final Draft DRAFT = draft("int add(int a, int b)");

    private final CommunityRepository repository = mock();
    private final AccountService accounts = mock();
    private final CommunityService service = new CommunityService(repository, accounts);

    private static Draft draft(String signature) {
        TestCase test = new TestCase(List.of("1", "2"), "3");
        return new Draft("Add two numbers", "Easy", "math", "Ann", "Add them.", "", signature, false, List.of(test, test, test),
                "Use plus.", "python", "class Solution: pass");
    }

    @BeforeEach
    void setUp() {
        when(repository.find(WAITING)).thenReturn(Optional.of(new Stored(AUTHOR, Status.WAITING, "a note", READ_AT, DRAFT)));
        when(repository.find(APPROVED)).thenReturn(Optional.of(new Stored(AUTHOR, Status.APPROVED, "a note", READ_AT, DRAFT)));
        when(repository.update(anyLong(), any(), any(), anyLong(), anyLong())).thenReturn(true);
        when(repository.decide(anyLong(), any(), anyString(), eq(READ_AT), anyLong())).thenReturn(true);
        when(accounts.isOwner(OWNER)).thenReturn(true);
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(accounts).requireOwner(AUTHOR);
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(accounts).requireOwner(STRANGER);
    }

    @Test
    void hidesAProblemUntilItIsApproved() {
        List<ThrowingCallable> calls = List.of(() -> service.get(STRANGER, WAITING), () -> service.change(STRANGER, WAITING, DRAFT),
                () -> service.delete(STRANGER, WAITING), () -> service.get(STRANGER, 99));
        calls.forEach(call -> assertFails(HttpStatus.NOT_FOUND, call));
        assertThat(service.get(AUTHOR, WAITING).isMine()).isTrue();
        assertThat(service.get(OWNER, WAITING).isMine()).isFalse();
    }

    @Test
    void showsTheNoteOnlyToTheAuthorAndTheOwner() {
        assertThat(service.get(STRANGER, APPROVED).note()).isEmpty();
        assertThat(service.get(AUTHOR, APPROVED).note()).isEqualTo("a note");
        assertThat(service.get(OWNER, APPROVED).note()).isEqualTo("a note");
    }

    @Test
    void letsOnlyTheOwnerChangeAnApprovedProblem() {
        assertFails(HttpStatus.FORBIDDEN, () -> service.change(AUTHOR, APPROVED, DRAFT));
        assertFails(HttpStatus.FORBIDDEN, () -> service.delete(AUTHOR, APPROVED));
        assertFails(HttpStatus.FORBIDDEN, () -> service.change(STRANGER, APPROVED, DRAFT));
        assertFails(HttpStatus.FORBIDDEN, () -> service.delete(STRANGER, APPROVED));
        verify(repository, never()).delete(anyLong());
        service.change(OWNER, APPROVED, DRAFT);
        verify(repository).update(eq(APPROVED), any(), eq(Status.APPROVED), eq(READ_AT), anyLong());
        service.delete(OWNER, APPROVED);
        verify(repository).delete(APPROVED);
    }

    @Test
    void sendsAReturnedProblemToTheOwnerAgainWhenItsAuthorChangesIt() {
        when(repository.find(WAITING)).thenReturn(Optional.of(new Stored(AUTHOR, Status.RETURNED, "Add tests", READ_AT, DRAFT)));
        service.change(AUTHOR, WAITING, DRAFT);
        verify(repository).update(eq(WAITING), any(), eq(Status.WAITING), eq(READ_AT), anyLong());
    }

    @Test
    void letsOnlyTheOwnerDecide() {
        Decision yes = new Decision(Status.APPROVED, "", READ_AT);
        assertFails(HttpStatus.FORBIDDEN, () -> service.decide(AUTHOR, WAITING, yes));
        assertFails(HttpStatus.FORBIDDEN, () -> service.listWaiting(AUTHOR));
        verify(repository, never()).decide(anyLong(), any(), anyString(), anyLong(), anyLong());
        service.decide(OWNER, WAITING, yes);
        verify(repository).decide(eq(WAITING), eq(Status.APPROVED), eq(""), eq(READ_AT), anyLong());
    }

    @Test
    void refusesADecisionAboutAnOldVersion() {
        assertFails(HttpStatus.CONFLICT, () -> service.decide(OWNER, WAITING, new Decision(Status.APPROVED, "", READ_AT - 1)));
    }

    @Test
    void asksForAReasonWhenAProblemIsSentBack() {
        assertFails(HttpStatus.BAD_REQUEST, () -> service.decide(OWNER, WAITING, new Decision(Status.RETURNED, " ", READ_AT)));
        assertFails(HttpStatus.BAD_REQUEST, () -> service.decide(OWNER, WAITING, new Decision(Status.WAITING, "", READ_AT)));
    }

    @Test
    void limitsHowManyProblemsCanWait() {
        when(repository.countUndecided(AUTHOR)).thenReturn(CommunityService.MAX_WAITING);
        assertFails(HttpStatus.CONFLICT, () -> service.contribute(AUTHOR, DRAFT));
        verify(repository, never()).insert(anyInt(), any(), anyLong());
    }

    @Test
    void forgetsTheAuthorOfADeletedAccount() {
        service.forgetAuthor(new AccountDeleted(AUTHOR));
        verify(repository).forgetAuthor(AUTHOR);
    }

    @ParameterizedTest
    @ValueSource(strings = {"int add(int a, int b)", "int[][] turn(int[][] grid)", "TreeNode cut(TreeNode root, String text, long k)"})
    void acceptsASignature(String signature) {
        assertThat(problemsOf(signature)).isZero();
    }

    /** The signature is written into programs, so it must not be able to carry code. */
    @ParameterizedTest
    @ValueSource(strings = {"int add()", "void add(int a)", "int add(int a) { evil(); }", "int add(int a){}//", "Object add(int a)",
            "int add(int a,int b)", "int add(int a\n)", "int Add(int a)", "int add(int a, int b, int c, int d, int e, int f)"})
    void refusesAnythingElseAsASignature(String signature) {
        assertThat(problemsOf(signature)).isEqualTo(1);
    }

    private static int problemsOf(String signature) {
        Validator validator = Validation.buildDefaultValidatorFactory().getValidator();
        return validator.validate(draft(signature)).size();
    }

    private static void assertFails(HttpStatus status, ThrowingCallable call) {
        assertThatThrownBy(call).isInstanceOfSatisfying(ResponseStatusException.class, e -> assertThat(e.getStatusCode()).isEqualTo(status));
    }
}
