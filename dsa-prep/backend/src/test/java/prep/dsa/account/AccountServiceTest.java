package prep.dsa.account;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.contains;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.timeout;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import java.io.IOException;
import java.time.LocalDate;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountRepository.Account;
import prep.dsa.config.SiteProperties;
import prep.dsa.email.EmailSender;

class AccountServiceTest {

    private static final String EMAIL = "ada@example.com";
    private static final String PASSWORD = "a long password";
    private static final String INVITATION = "letmein";
    private static final String ADDRESS = "192.0.2.1";

    private final AccountRepository accounts = mock();
    private final EmailCodeRepository codes = mock();
    private final EmailSender emails = mock();
    private final AccountService service =
            new AccountService(new SiteProperties("prep.example", INVITATION, "runner", ""), accounts, codes, emails);

    @BeforeEach
    void nobodyHasAnAccount() {
        when(accounts.findByEmail(any())).thenReturn(Optional.empty());
        when(codes.create(any(), any())).thenReturn("123456");
    }

    @Test
    void sendsACodeToANewAddress() throws Exception {
        service.sendCode(" Ada@Example.com ", EmailCodePurpose.SIGN_UP, INVITATION, ADDRESS);
        verify(emails).send(eq(EMAIL), anyString(), contains("123456"));
    }

    @Test
    void tellsOnlyTheOwnerOfAnAddressThatItHasAnAccount() throws Exception {
        when(accounts.findByEmail(EMAIL)).thenReturn(Optional.of(new Account(2, EMAIL, "hash")));
        service.sendCode(EMAIL, EmailCodePurpose.SIGN_UP, INVITATION, ADDRESS);
        verify(emails).send(eq(EMAIL), contains("already have an account"), anyString());
        verify(codes, never()).create(any(), any());
    }

    @Test
    void resetsOnlyExistingAccountsAndGivesTheSameAnswer() throws Exception {
        service.sendCode("nobody@example.com", EmailCodePurpose.PASSWORD_RESET, null, ADDRESS);
        when(accounts.findByEmail(EMAIL)).thenReturn(Optional.of(new Account(2, EMAIL, "hash")));
        doThrow(new IOException("down")).when(emails).send(any(), any(), any());
        service.sendCode(EMAIL, EmailCodePurpose.PASSWORD_RESET, null, ADDRESS);
        verify(emails, timeout(2000)).send(eq(EMAIL), anyString(), contains("123456"));
        verify(emails, never()).send(eq("nobody@example.com"), any(), any());
    }

    @Test
    void sendsNothingWithoutTheInvitationCode() {
        assertStatus(HttpStatus.FORBIDDEN, () -> service.sendCode(EMAIL, EmailCodePurpose.SIGN_UP, "guess", ADDRESS));
        verifyNoInteractions(emails);
    }

    @Test
    void limitsTheEmailsToOneAddress() {
        for (int i = 0; i < 4; i++) {
            service.sendCode(EMAIL, EmailCodePurpose.SIGN_UP, INVITATION, "192.0.2." + i);
        }
        assertStatus(HttpStatus.TOO_MANY_REQUESTS,
                () -> service.sendCode(EMAIL, EmailCodePurpose.SIGN_UP, INVITATION, "192.0.2.9"));
    }

    @ParameterizedTest
    @ValueSource(strings = {"ada", "ada@", "ada@example", "a da@example.com", "ada@example.com\nx", "adä@example.com", "Ada <ada@example.com>"})
    void refusesWhatIsNoEmailAddress(String email) {
        assertStatus(HttpStatus.BAD_REQUEST, () -> service.sendCode(email, EmailCodePurpose.SIGN_UP, INVITATION, ADDRESS));
    }

    @Test
    void createsAnAccountOnlyWithTheRightCode() {
        LocalDate today = LocalDate.now();
        assertStatus(HttpStatus.FORBIDDEN, () -> service.signUp(EMAIL, "000000", PASSWORD, INVITATION, today, ADDRESS));
        verify(accounts, never()).create(any(), any(), any());

        when(codes.use(EMAIL, EmailCodePurpose.SIGN_UP, "123456")).thenReturn(true);
        when(accounts.create(eq(EMAIL), any(), eq(today))).thenReturn(2);
        when(accounts.createLogin(2)).thenReturn("token");
        assertThat(service.signUp(EMAIL, " 123456 ", PASSWORD, INVITATION, today, ADDRESS)).isEqualTo("token");
    }

    @Test
    void aSignUpCodeDoesNotResetAPassword() {
        when(accounts.findByEmail(EMAIL)).thenReturn(Optional.of(new Account(2, EMAIL, "hash")));
        when(codes.use(EMAIL, EmailCodePurpose.SIGN_UP, "123456")).thenReturn(true);
        assertStatus(HttpStatus.FORBIDDEN, () -> service.resetPassword(EMAIL, "123456", PASSWORD, ADDRESS));
        verify(accounts, never()).changePassword(anyInt(), any());
    }

    private static void assertStatus(HttpStatus status, Runnable action) {
        assertThatThrownBy(action::run).isInstanceOfSatisfying(ResponseStatusException.class,
                e -> assertThat(e.getStatusCode()).isEqualTo(status));
    }
}
