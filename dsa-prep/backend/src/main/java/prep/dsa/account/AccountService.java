package prep.dsa.account;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Duration;
import java.time.LocalDate;
import java.util.Optional;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountRepository.Account;
import prep.dsa.common.RateLimiter;
import prep.dsa.config.SiteProperties;

/** The rules for accounts and logins. The messages of its errors are shown to the user. */
@Service
public class AccountService {

    /** The secret for the cookie of a new login, after which the old recovery code no longer works. */
    record LoginWithCode(String token, String recoveryCode) {}

    /** Without a login, everything belongs to user 1. Accounts start at 2, see schema.sql, and a number is never used again. */
    private static final int LOCAL_USER = 1;
    private static final int FIRST_ACCOUNT = 2;
    private static final long QUARTER_HOUR = Duration.ofMinutes(15).toMillis();
    private static final long DAY = Duration.ofDays(1).toMillis();
    /** BCrypt reads no more than this. */
    private static final int MAX_PASSWORD_BYTES = 72;

    private final SiteProperties site;
    private final AccountRepository accounts;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    /** Compared when a name does not exist, so that the answer takes equally long. */
    private final String unknownPassword = encoder.encode(Secrets.token());
    private final RateLimiter perAddress = new RateLimiter(40, QUARTER_HOUR);
    private final RateLimiter perAddressAndName = new RateLimiter(10, QUARTER_HOUR);
    private final RateLimiter perName = new RateLimiter(100, QUARTER_HOUR);
    private final RateLimiter signUps = new RateLimiter(10, DAY);

    AccountService(SiteProperties site, AccountRepository accounts) {
        this.site = site;
        this.accounts = accounts;
    }

    /** Returns null when the secret is missing, wrong or too old. */
    public Integer findUserId(String token) {
        return accounts.findUserId(token);
    }

    /** The owner is whoever created the first account, or the person at this computer when there are no accounts. */
    boolean isOwner(int userId) {
        return userId == (site.isPublic() ? FIRST_ACCOUNT : LOCAL_USER);
    }

    public void requireOwner(int userId) {
        if (!isOwner(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only the owner of this site can do this.");
        }
    }

    String getName(int userId) {
        return accounts.get(userId).name();
    }

    LoginWithCode signUp(String name, String password, String invitationCode, LocalDate startDate, String address) {
        requirePublic();
        limit(perAddress.allows(address));
        if (!site.signUpCode().isEmpty() && (invitationCode == null || !isSame(site.signUpCode(), invitationCode.strip()))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "The invitation code is wrong.");
        }
        requireGoodPassword(password);
        LocalDate today = LocalDate.now();
        if (startDate.isBefore(today.minusDays(1)) || startDate.isAfter(today.plusYears(1))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The start date is not valid.");
        }
        limit(signUps.allows(address));
        String recoveryCode = Secrets.recoveryCode();
        try {
            int id = accounts.create(name, encoder.encode(password), Secrets.hash(recoveryCode), startDate);
            return new LoginWithCode(accounts.createLogin(id), recoveryCode);
        } catch (DuplicateKeyException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This name is taken. Choose another one.");
        }
    }

    /** Returns the secret for the cookie of this browser. */
    String logIn(String name, String password, String address) {
        requirePublic();
        limitGuesses(name, address);
        Optional<Account> account = accounts.findByName(name);
        boolean isRight = matches(password, account.map(Account::password).orElse(unknownPassword));
        if (account.isEmpty() || !isRight) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "The name or the password is wrong.");
        }
        perAddressAndName.forget(guessKey(name, address));
        return accounts.createLogin(account.get().id());
    }

    void logOut(String token) {
        requirePublic();
        accounts.deleteLogin(token);
    }

    /** Sets a new password with the recovery code, and gives a new code. */
    LoginWithCode resetPassword(String name, String recoveryCode, String newPassword, String address) {
        requirePublic();
        requireGoodPassword(newPassword);
        limitGuesses(name, address);
        String given = Secrets.hash(recoveryCode.strip().toUpperCase());
        Account account = accounts.findByName(name).filter(a -> isSame(a.recovery(), given))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.FORBIDDEN, "The name or the recovery code is wrong."));
        return savePassword(account.id(), newPassword);
    }

    LoginWithCode changePassword(int userId, String password, String newPassword) {
        requirePublic();
        requireGoodPassword(newPassword);
        confirm(userId, password);
        return savePassword(userId, newPassword);
    }

    void delete(int userId, String password) {
        requirePublic();
        confirm(userId, password);
        accounts.delete(userId);
    }

    private LoginWithCode savePassword(int userId, String password) {
        String recoveryCode = Secrets.recoveryCode();
        accounts.changePassword(userId, encoder.encode(password), Secrets.hash(recoveryCode));
        return new LoginWithCode(accounts.createLogin(userId), recoveryCode);
    }

    private void confirm(int userId, String password) {
        limit(perName.allows("#" + userId));
        if (!matches(password, accounts.get(userId).password())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "The password is wrong.");
        }
    }

    private void limitGuesses(String name, String address) {
        limit(perAddress.allows(address) && perAddressAndName.allows(guessKey(name, address))
                && perName.allows(name.toLowerCase()));
    }

    private static String guessKey(String name, String address) {
        return address + " " + name.toLowerCase();
    }

    private void requirePublic() {
        if (!site.isPublic()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
    }

    private boolean matches(String password, String stored) {
        return isShortEnough(password) && encoder.matches(password, stored);
    }

    private static void requireGoodPassword(String password) {
        if (password.length() < 10) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Choose a password with at least 10 characters.");
        }
        if (!isShortEnough(password)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "This password is too long.");
        }
    }

    private static boolean isShortEnough(String password) {
        return password.getBytes(StandardCharsets.UTF_8).length <= MAX_PASSWORD_BYTES;
    }

    /** Takes equally long for every wrong value. */
    private static boolean isSame(String a, String b) {
        return MessageDigest.isEqual(a.getBytes(StandardCharsets.UTF_8), b.getBytes(StandardCharsets.UTF_8));
    }

    private static void limit(boolean isAllowed) {
        if (!isAllowed) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Too many tries. Wait 15 minutes and try again.");
        }
    }
}
