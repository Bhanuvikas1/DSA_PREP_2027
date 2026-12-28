package prep.dsa.feedback;

import java.time.Duration;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountService;
import prep.dsa.common.RateLimiter;

/** Everyone can send a message. Only the owner of the site can read them. */
@Service
public class FeedbackService {

    static final int MAX_PER_DAY = 30;
    private static final int MAX_LISTED = 1000;

    private final FeedbackRepository repository;
    private final AccountService accounts;
    private final RateLimiter perUser = new RateLimiter(MAX_PER_DAY, Duration.ofDays(1).toMillis());

    FeedbackService(FeedbackRepository repository, AccountService accounts) {
        this.repository = repository;
        this.accounts = accounts;
    }

    /** For other parts of the site that have something to tell the owner. target is as in FeedbackMessage.Request. */
    public void send(int userId, String target, String message) {
        send(userId, new FeedbackMessage.Request(target, message.substring(0, Math.min(message.length(), FeedbackMessage.MAX_LENGTH))));
    }

    void send(int userId, FeedbackMessage.Request request) {
        if (!perUser.allows(String.valueOf(userId))) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "You have sent many messages today. Try again tomorrow.");
        }
        repository.insert(userId, request, System.currentTimeMillis());
    }

    List<FeedbackMessage> list(int userId) {
        accounts.requireOwner(userId);
        return repository.findNewest(MAX_LISTED);
    }

    void setDone(int userId, long id, boolean isDone) {
        accounts.requireOwner(userId);
        repository.setDone(id, isDone);
    }

    void delete(int userId, long id) {
        accounts.requireOwner(userId);
        repository.delete(id);
    }
}
