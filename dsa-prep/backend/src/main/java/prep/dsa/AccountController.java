package prep.dsa;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.LocalDate;
import java.util.Map;
import java.util.Optional;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.AccountRepository.Account;

/** Accounts for the site on the internet. There is no email address: a recovery code replaces a lost password. */
@RestController
@RequestMapping("/api/account")
class AccountController {

    private static final long QUARTER_HOUR = 15 * 60 * 1000;

    /** login is false on your own computer. name is null when nobody is logged in. */
    record Status(boolean login, String name, boolean codeNeeded) {}

    record SignUp(String name, String password, String code, LocalDate startDate) {}

    record LogIn(String name, String password) {}

    record Recover(String name, String recovery, String password) {}

    record NewPassword(String password, String newPassword) {}

    record Confirm(String password) {}

    /** The only time that the recovery code is shown. */
    record Created(String recovery) {}

    private final Site site;
    private final AccountRepository accounts;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    /** Compared when a name does not exist, so that the answer takes equally long. */
    private final String nobody = encoder.encode(Secrets.token());
    private final Limiter perAddress = new Limiter(40, QUARTER_HOUR);
    private final Limiter perAddressAndName = new Limiter(10, QUARTER_HOUR);
    private final Limiter perName = new Limiter(100, QUARTER_HOUR);
    private final Limiter signUps = new Limiter(10, 24 * 4 * QUARTER_HOUR);

    AccountController(Site site, AccountRepository accounts) {
        this.site = site;
        this.accounts = accounts;
    }

    @GetMapping
    Status status(@RequestAttribute(required = false) Integer user) {
        String name = site.isPublic() && user != null ? accounts.get(user).name() : null;
        return new Status(site.isPublic(), name, site.isPublic() && !site.signUpCode().isEmpty());
    }

    @PostMapping
    ResponseEntity<Created> signUp(@RequestBody SignUp body, HttpServletRequest request) {
        requirePublic();
        limit(perAddress.allows(request.getRemoteAddr()));
        requireCode(body.code());
        require(body.name() != null && body.name().matches("[A-Za-z0-9_.-]{3,30}"),
                "Choose a name with 3 to 30 letters or digits.");
        requirePassword(body.password());
        LocalDate today = LocalDate.now();
        LocalDate start = body.startDate();
        require(start != null && !start.isBefore(today.minusDays(1)) && !start.isAfter(today.plusYears(1)),
                "The start date is not valid.");
        limit(signUps.allows(request.getRemoteAddr()));
        String recovery = Secrets.recoveryCode();
        try {
            int id = accounts.create(body.name(), encoder.encode(body.password()), Secrets.hash(recovery), start);
            return loggedIn(id, new Created(recovery));
        } catch (DuplicateKeyException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This name is taken. Choose another one.");
        }
    }

    @PostMapping("/login")
    ResponseEntity<Void> logIn(@RequestBody LogIn body, HttpServletRequest request) {
        requirePublic();
        require(body.name() != null && body.password() != null, "Write your name and your password.");
        String key = limitGuesses(body.name(), request);
        Optional<Account> account = accounts.find(body.name());
        boolean right = matches(body.password(), account.map(Account::password).orElse(nobody));
        if (account.isEmpty() || !right) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "The name or the password is wrong.");
        }
        perAddressAndName.forget(key);
        return loggedIn(account.get().id(), null);
    }

    /** Sets a new password with the recovery code, and gives a new code. */
    @PostMapping("/recover")
    ResponseEntity<Created> recover(@RequestBody Recover body, HttpServletRequest request) {
        requirePublic();
        require(body.name() != null && body.recovery() != null, "Write your name and your recovery code.");
        requirePassword(body.password());
        limitGuesses(body.name(), request);
        String given = Secrets.hash(body.recovery().strip().toUpperCase());
        Account account = accounts.find(body.name()).filter(a -> same(a.recovery(), given))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.FORBIDDEN, "The name or the recovery code is wrong."));
        return newPassword(account.id(), body.password());
    }

    @PostMapping("/password")
    ResponseEntity<Created> changePassword(@RequestAttribute int user, @RequestBody NewPassword body) {
        requirePublic();
        requirePassword(body.newPassword());
        confirm(user, body.password());
        return newPassword(user, body.newPassword());
    }

    @PostMapping("/logout")
    ResponseEntity<Void> logOut(HttpServletRequest request) {
        requirePublic();
        accounts.logOut(LoginCookie.read(request));
        return answer(LoginCookie.none(), null);
    }

    @PostMapping("/delete")
    ResponseEntity<Void> delete(@RequestAttribute int user, @RequestBody Confirm body) {
        requirePublic();
        confirm(user, body.password());
        accounts.delete(user);
        return answer(LoginCookie.none(), null);
    }

    /** The page shows these messages to the user. */
    @ExceptionHandler(ResponseStatusException.class)
    ResponseEntity<Map<String, String>> refused(ResponseStatusException e) {
        return ResponseEntity.status(e.getStatusCode()).body(Map.of("message", String.valueOf(e.getReason())));
    }

    private ResponseEntity<Created> newPassword(int user, String password) {
        String recovery = Secrets.recoveryCode();
        accounts.changePassword(user, encoder.encode(password), Secrets.hash(recovery));
        return loggedIn(user, new Created(recovery));
    }

    private <T> ResponseEntity<T> loggedIn(int user, T body) {
        return answer(LoginCookie.of(accounts.logIn(user)), body);
    }

    private static <T> ResponseEntity<T> answer(ResponseCookie cookie, T body) {
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, cookie.toString()).body(body);
    }

    private String limitGuesses(String name, HttpServletRequest request) {
        String key = request.getRemoteAddr() + " " + name.toLowerCase();
        limit(perAddress.allows(request.getRemoteAddr()) && perAddressAndName.allows(key)
                && perName.allows(name.toLowerCase()));
        return key;
    }

    private void confirm(int user, String password) {
        limit(perName.allows("#" + user));
        if (password == null || !matches(password, accounts.get(user).password())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "The password is wrong.");
        }
    }

    private boolean matches(String password, String stored) {
        return isShortEnough(password) && encoder.matches(password, stored);
    }

    private void requireCode(String code) {
        if (!site.signUpCode().isEmpty() && (code == null || !same(site.signUpCode(), code.strip()))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "The invitation code is wrong.");
        }
    }

    private void requirePublic() {
        if (!site.isPublic()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
    }

    private static void requirePassword(String password) {
        require(password != null && password.length() >= 10, "Choose a password with at least 10 characters.");
        require(isShortEnough(password), "This password is too long.");
    }

    /** BCrypt reads no more than 72 bytes. */
    private static boolean isShortEnough(String password) {
        return password.getBytes(StandardCharsets.UTF_8).length <= 72;
    }

    /** Takes equally long for every wrong value. */
    private static boolean same(String a, String b) {
        return MessageDigest.isEqual(a.getBytes(StandardCharsets.UTF_8), b.getBytes(StandardCharsets.UTF_8));
    }

    private static void limit(boolean ok) {
        if (!ok) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Too many tries. Wait 15 minutes and try again.");
        }
    }

    private static void require(boolean ok, String message) {
        if (!ok) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
        }
    }
}
