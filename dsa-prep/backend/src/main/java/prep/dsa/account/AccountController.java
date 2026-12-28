package prep.dsa.account;

import java.time.LocalDate;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import prep.dsa.account.AccountService.LoginWithCode;
import prep.dsa.config.SiteProperties;

/** Accounts for the site on the internet. There is no email address: a recovery code replaces a lost password. */
@RestController
@RequestMapping("/api/v1")
class AccountController {

    /** loginRequired is false on your own computer. name is null when nobody is logged in. */
    record AccountStatus(boolean loginRequired, String name, boolean invitationRequired, boolean ownsSite) {}

    record SignUpRequest(@NotNull @Pattern(regexp = "[A-Za-z0-9_.-]{3,30}") String name, @NotNull String password,
                         String invitationCode, @NotNull LocalDate startDate) {}

    record LoginRequest(@NotNull String name, @NotNull String password) {}

    record PasswordResetRequest(@NotNull String name, @NotNull String recoveryCode, @NotNull String newPassword) {}

    record PasswordChangeRequest(@NotNull String password, @NotNull String newPassword) {}

    record DeletionRequest(@NotNull String password) {}

    /** The only time that the recovery code is shown. */
    record RecoveryCode(String recoveryCode) {}

    private final SiteProperties site;
    private final AccountService service;

    AccountController(SiteProperties site, AccountService service) {
        this.site = site;
        this.service = service;
    }

    @GetMapping("/account")
    AccountStatus getAccount(@RequestAttribute(required = false) Integer userId) {
        String name = site.isPublic() && userId != null ? service.getName(userId) : null;
        return new AccountStatus(site.isPublic(), name, site.isPublic() && !site.signUpCode().isEmpty(),
                userId != null && service.isOwner(userId));
    }

    @PostMapping("/account")
    ResponseEntity<RecoveryCode> signUp(@Valid @RequestBody SignUpRequest body, HttpServletRequest request) {
        return loggedIn(HttpStatus.CREATED,
                service.signUp(body.name(), body.password(), body.invitationCode(), body.startDate(), request.getRemoteAddr()));
    }

    @PutMapping("/account/password")
    ResponseEntity<RecoveryCode> changePassword(@RequestAttribute int userId, @Valid @RequestBody PasswordChangeRequest body) {
        return loggedIn(HttpStatus.OK, service.changePassword(userId, body.password(), body.newPassword()));
    }

    @PostMapping("/account/password-reset")
    ResponseEntity<RecoveryCode> resetPassword(@Valid @RequestBody PasswordResetRequest body, HttpServletRequest request) {
        return loggedIn(HttpStatus.OK,
                service.resetPassword(body.name(), body.recoveryCode(), body.newPassword(), request.getRemoteAddr()));
    }

    /** Not a DELETE request, because it needs the password in a body. */
    @PostMapping("/account/deletion")
    ResponseEntity<Void> deleteAccount(@RequestAttribute int userId, @Valid @RequestBody DeletionRequest body) {
        service.delete(userId, body.password());
        return loggedOut();
    }

    @PostMapping("/session")
    ResponseEntity<Void> logIn(@Valid @RequestBody LoginRequest body, HttpServletRequest request) {
        String token = service.logIn(body.name(), body.password(), request.getRemoteAddr());
        return ResponseEntity.noContent().header(HttpHeaders.SET_COOKIE, LoginCookie.of(token).toString()).build();
    }

    @DeleteMapping("/session")
    ResponseEntity<Void> logOut(HttpServletRequest request) {
        service.logOut(LoginCookie.read(request));
        return loggedOut();
    }

    private static ResponseEntity<RecoveryCode> loggedIn(HttpStatus status, LoginWithCode login) {
        return ResponseEntity.status(status).header(HttpHeaders.SET_COOKIE, LoginCookie.of(login.token()).toString())
                .body(new RecoveryCode(login.recoveryCode()));
    }

    private static ResponseEntity<Void> loggedOut() {
        return ResponseEntity.noContent().header(HttpHeaders.SET_COOKIE, LoginCookie.none().toString()).build();
    }
}
