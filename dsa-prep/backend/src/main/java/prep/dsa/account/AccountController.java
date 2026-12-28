package prep.dsa.account;

import java.time.LocalDate;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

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
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import prep.dsa.config.SiteProperties;

/** Accounts for the site on the internet. A code sent by email proves who owns the address. */
@RestController
@RequestMapping("/api/v1")
class AccountController {

    /** loginRequired is false on your own computer. email is null when nobody is logged in. */
    record AccountStatus(boolean loginRequired, String email, boolean invitationRequired, boolean ownsSite) {}

    /** invitationCode is only needed for SIGN_UP, and only when the site asks for one. */
    record EmailCodeRequest(@NotNull String email, @NotNull EmailCodePurpose purpose, String invitationCode) {}

    record SignUpRequest(@NotNull String email, @NotNull String code, @NotNull String password, String invitationCode,
                         @NotNull LocalDate startDate) {}

    record LoginRequest(@NotNull String email, @NotNull String password) {}

    record PasswordResetRequest(@NotNull String email, @NotNull String code, @NotNull String newPassword) {}

    record PasswordChangeRequest(@NotNull String password, @NotNull String newPassword) {}

    record DeletionRequest(@NotNull String password) {}

    private final SiteProperties site;
    private final AccountService service;

    AccountController(SiteProperties site, AccountService service) {
        this.site = site;
        this.service = service;
    }

    @GetMapping("/account")
    AccountStatus getAccount(@RequestAttribute(required = false) Integer userId) {
        String email = site.isPublic() && userId != null ? service.getEmail(userId) : null;
        return new AccountStatus(site.isPublic(), email, site.isPublic() && !site.signUpCode().isEmpty(),
                userId != null && service.isOwner(userId));
    }

    /** The answer is the same whether or not the address has an account. */
    @PostMapping("/account/email-codes")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void sendEmailCode(@Valid @RequestBody EmailCodeRequest body, HttpServletRequest request) {
        service.sendCode(body.email(), body.purpose(), body.invitationCode(), request.getRemoteAddr());
    }

    @PostMapping("/account")
    ResponseEntity<Void> signUp(@Valid @RequestBody SignUpRequest body, HttpServletRequest request) {
        return loggedIn(HttpStatus.CREATED,
                service.signUp(body.email(), body.code(), body.password(),
                        body.invitationCode(), body.startDate(), request.getRemoteAddr()));
    }

    @PutMapping("/account/password")
    ResponseEntity<Void> changePassword(@RequestAttribute int userId, @Valid @RequestBody PasswordChangeRequest body) {
        return loggedIn(HttpStatus.NO_CONTENT, service.changePassword(userId, body.password(), body.newPassword()));
    }

    @PostMapping("/account/password-reset")
    ResponseEntity<Void> resetPassword(@Valid @RequestBody PasswordResetRequest body, HttpServletRequest request) {
        return loggedIn(HttpStatus.NO_CONTENT,
                service.resetPassword(body.email(), body.code(), body.newPassword(), request.getRemoteAddr()));
    }

    /** Not a DELETE request, because it needs the password in a body. */
    @PostMapping("/account/deletion")
    ResponseEntity<Void> deleteAccount(@RequestAttribute int userId, @Valid @RequestBody DeletionRequest body) {
        service.delete(userId, body.password());
        return loggedOut();
    }

    @PostMapping("/session")
    ResponseEntity<Void> logIn(@Valid @RequestBody LoginRequest body, HttpServletRequest request) {
        return loggedIn(HttpStatus.NO_CONTENT, service.logIn(body.email(), body.password(), request.getRemoteAddr()));
    }

    @DeleteMapping("/session")
    ResponseEntity<Void> logOut(HttpServletRequest request) {
        service.logOut(LoginCookie.read(request));
        return loggedOut();
    }

    private static ResponseEntity<Void> loggedIn(HttpStatus status, String token) {
        return ResponseEntity.status(status).header(HttpHeaders.SET_COOKIE, LoginCookie.of(token).toString()).build();
    }

    private static ResponseEntity<Void> loggedOut() {
        return ResponseEntity.noContent().header(HttpHeaders.SET_COOKIE, LoginCookie.none().toString()).build();
    }
}
