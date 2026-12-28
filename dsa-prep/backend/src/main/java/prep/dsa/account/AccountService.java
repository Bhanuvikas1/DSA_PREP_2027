package prep.dsa.account;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Duration;
import java.time.LocalDate;
import java.util.Locale;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;
import java.util.regex.Pattern;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountRepository.Account;
import prep.dsa.common.RateLimiter;
import prep.dsa.config.SiteProperties;
import prep.dsa.email.EmailSender;

/** The rules for accounts and logins. The messages of its errors are shown to the user. */
@Service
public class AccountService {

    private static final Logger log = LoggerFactory.getLogger(AccountService.class);
    /** Without a login, everything belongs to user 1. Accounts start at 2, see schema.sql, and a number is never used again. */
    private static final int LOCAL_USER = 1;
    private static final int FIRST_ACCOUNT = 2;
    private static final long QUARTER_HOUR = Duration.ofMinutes(15).toMillis();
    private static final long DAY = Duration.ofDays(1).toMillis();
    /** BCrypt reads no more than this. */
    private static final int MAX_PASSWORD_BYTES = 72;
    private static final int MAX_EMAIL_LENGTH = 254;
    private static final Pattern EMAIL = Pattern.compile("[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\\.[a-z0-9-]+)+");

    private final SiteProperties site;
    private final AccountRepository accounts;
    private final EmailCodeRepository codes;
    private final EmailSender emails;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    /** Compared when an account does not exist, so that the answer takes equally long. */
    private final String unknownPassword = encoder.encode(Secrets.token());
    private final RateLimiter perAddress = new RateLimiter(40, QUARTER_HOUR);
    private final RateLimiter perAddressAndAccount = new RateLimiter(10, QUARTER_HOUR);
    private final RateLimiter perAccount = new RateLimiter(100, QUARTER_HOUR);
    private final RateLimiter emailsPerReceiver = new RateLimiter(4, QUARTER_HOUR);
    private final RateLimiter emailsPerAddress = new RateLimiter(20, DAY);
    private final RateLimiter signUps = new RateLimiter(10, DAY);

    AccountService(SiteProperties site, AccountRepository accounts, EmailCodeRepository codes, EmailSender emails) {
        this.site = site;
        this.accounts = accounts;
        this.codes = codes;
        this.emails = emails;
    }

    /** Returns null when the secret is missing, wrong or too old. */
    public Integer findUserId(String token) {
        return accounts.findUserId(token);
    }

    /** The owner is whoever created the first account, or the person at this computer when there are no accounts. */
    public boolean isOwner(int userId) {
        return userId == (site.isPublic() ? FIRST_ACCOUNT : LOCAL_USER);
    }

    public void requireOwner(int userId) {
        if (!isOwner(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only the owner of this site can do this.");
        }
    }

    public String getEmail(int userId) {
        return accounts.get(userId).email();
    }

    /**
     * Sends a code that proves who owns an email address. The answer never tells whether the address has an account:
     * only the email itself does. "address" is where the request comes from.
     */
    void sendCode(String givenEmail, EmailCodePurpose purpose, String invitationCode, String address) {
        requirePublic();
        String email = normalize(givenEmail);
        limit(perAddress.allows(address));
        if (purpose == EmailCodePurpose.SIGN_UP) {
            requireInvitation(invitationCode);
        }
        limit(emailsPerAddress.allows(address) && emailsPerReceiver.allows(email));
        boolean hasAccount = accounts.findByEmail(email).isPresent();
        if (purpose == EmailCodePurpose.SIGN_UP) {
            try {
                sendSignUpEmail(email, hasAccount);
            } catch (IOException e) {
                log.error("An email could not be sent: {}", e.toString());
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "The email could not be sent. Try again later.");
            }
        } else if (hasAccount) {
            // In the background, because waiting for the email would show that the account exists.
            CompletableFuture.runAsync(() -> {
                try {
                    sendCodeEmail(email, EmailCodePurpose.PASSWORD_RESET, "set a new password");
                } catch (IOException | RuntimeException e) {
                    log.error("An email could not be sent: {}", e.toString());
                }
            });
        }
    }

    /** Returns the secret for the cookie of this browser, like the other methods that log in. */
    String signUp(String givenEmail, String code, String password, String invitationCode, LocalDate startDate, String address) {
        requirePublic();
        String email = normalize(givenEmail);
        limit(perAddress.allows(address));
        requireInvitation(invitationCode);
        requireGoodPassword(password);
        LocalDate today = LocalDate.now();
        if (startDate.isBefore(today.minusDays(1)) || startDate.isAfter(today.plusYears(1))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The start date is not valid.");
        }
        useCode(email, EmailCodePurpose.SIGN_UP, code);
        limit(signUps.allows(address));
        try {
            return accounts.createLogin(accounts.create(email, encoder.encode(password), startDate));
        } catch (DuplicateKeyException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This email address already has an account. Log in instead.");
        }
    }

    String logIn(String givenEmail, String password, String address) {
        requirePublic();
        String email = normalize(givenEmail);
        String guessKey = address + " " + email;
        limit(perAddress.allows(address) && perAddressAndAccount.allows(guessKey) && perAccount.allows(email));
        Optional<Account> account = accounts.findByEmail(email);
        boolean isRight = matches(password, account.map(Account::password).orElse(unknownPassword));
        if (account.isEmpty() || !isRight) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "The email address or the password is wrong.");
        }
        perAddressAndAccount.forget(guessKey);
        return accounts.createLogin(account.get().id());
    }

    void logOut(String token) {
        requirePublic();
        accounts.deleteLogin(token);
    }

    /** Sets a new password with a code from an email. */
    String resetPassword(String givenEmail, String code, String newPassword, String address) {
        requirePublic();
        String email = normalize(givenEmail);
        requireGoodPassword(newPassword);
        limit(perAddress.allows(address));
        useCode(email, EmailCodePurpose.PASSWORD_RESET, code);
        Account account = accounts.findByEmail(email).orElseThrow(AccountService::wrongCode);
        return savePassword(account.id(), newPassword);
    }

    String changePassword(int userId, String password, String newPassword) {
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

    private void sendSignUpEmail(String email, boolean hasAccount) throws IOException {
        if (hasAccount) {
            emails.send(email, "You already have an account", """
                    Someone, probably you, tried to create an account at https://%s with this email address.

                    You already have one, so just log in. If you forgot your password, choose "I forgot my password" there.
                    """.formatted(site.address()));
        } else {
            sendCodeEmail(email, EmailCodePurpose.SIGN_UP, "create your account");
        }
    }

    private void sendCodeEmail(String email, EmailCodePurpose purpose, String action) throws IOException {
        String code = codes.create(email, purpose);
        emails.send(email, code + " is your code", """
                Your code is %s

                Enter it at https://%s to %s. It works for %d minutes. Never give it to anyone.

                If you did not ask for this, you can ignore this email.
                """.formatted(code, site.address(), action, EmailCodeRepository.LIFE.toMinutes()));
    }

    private void useCode(String email, EmailCodePurpose purpose, String code) {
        if (!codes.use(email, purpose, code.strip())) {
            throw wrongCode();
        }
    }

    private static ResponseStatusException wrongCode() {
        return new ResponseStatusException(HttpStatus.FORBIDDEN, "The code is wrong or too old. After 5 wrong tries you need a new one.");
    }

    private void requireInvitation(String invitationCode) {
        if (!site.signUpCode().isEmpty() && (invitationCode == null || !isSame(site.signUpCode(), invitationCode.strip()))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "The invitation code is wrong.");
        }
    }

    /** One spelling for each address. Only plain letters are allowed, so that two addresses can't look the same. */
    private static String normalize(String email) {
        String normalized = email.strip().toLowerCase(Locale.ROOT);
        if (normalized.length() > MAX_EMAIL_LENGTH || !EMAIL.matcher(normalized).matches()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "This is not a valid email address.");
        }
        return normalized;
    }

    private String savePassword(int userId, String password) {
        accounts.changePassword(userId, encoder.encode(password));
        return accounts.createLogin(userId);
    }

    private void confirm(int userId, String password) {
        limit(perAccount.allows("#" + userId));
        if (!matches(password, accounts.get(userId).password())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "The password is wrong.");
        }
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
