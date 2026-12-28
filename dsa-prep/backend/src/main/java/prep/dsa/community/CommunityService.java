package prep.dsa.community;

import java.time.Duration;
import java.util.List;

import org.springframework.context.event.EventListener;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountDeleted;
import prep.dsa.account.AccountService;
import prep.dsa.common.RateLimiter;
import prep.dsa.community.CommunityProblem.Status;
import prep.dsa.community.CommunityRepository.Stored;

/**
 * The rules for problems that users write. The author can change a problem until it is approved. After that, only the owner of the site can.
 * A problem that is not approved is visible to its author and the owner. For everyone else, it does not exist.
 */
@Service
class CommunityService {

    static final int MAX_WAITING = 10;
    static final int CHANGES_PER_DAY = 50;

    private final CommunityRepository repository;
    private final AccountService accounts;
    private final RateLimiter changesPerUser = new RateLimiter(CHANGES_PER_DAY, Duration.ofDays(1).toMillis());

    CommunityService(CommunityRepository repository, AccountService accounts) {
        this.repository = repository;
        this.accounts = accounts;
    }

    List<CommunityProblem.Summary> listApproved() {
        return repository.findByStatus(Status.APPROVED);
    }

    List<CommunityProblem.Summary> listMine(int userId) {
        return repository.findByAuthor(userId);
    }

    List<CommunityProblem.Summary> listWaiting(int userId) {
        accounts.requireOwner(userId);
        return repository.findByStatus(Status.WAITING);
    }

    CommunityProblem get(int userId, long id) {
        Stored stored = findVisible(userId, id);
        boolean isMine = isAuthor(userId, stored);
        String note = isMine || accounts.isOwner(userId) ? stored.note() : "";
        return new CommunityProblem(id, stored.status(), note, isMine, stored.updatedAt(), stored.content());
    }

    long contribute(int userId, CommunityProblem.Draft draft) {
        requireName(draft);
        limitChanges(userId);
        if (repository.countUndecided(userId) >= MAX_WAITING) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "You already have " + MAX_WAITING + " problems that are not approved yet. Wait for an answer, or delete one.");
        }
        return repository.insert(userId, draft, System.currentTimeMillis());
    }

    /** A change by the author sends the problem to the owner again. A change by the owner keeps its state. */
    void change(int userId, long id, CommunityProblem.Draft draft) {
        Stored stored = findVisible(userId, id);
        if (stored.authorId() != null) {
            requireName(draft);
        }
        boolean isOwner = accounts.isOwner(userId);
        if (!isOwner) {
            requireOpen(userId, stored);
            limitChanges(userId);
        }
        Status next = isOwner && !isAuthor(userId, stored) || stored.status() == Status.APPROVED ? stored.status() : Status.WAITING;
        if (!repository.update(id, draft, next, stored.updatedAt(), nextTime(stored))) {
            throw changedMeanwhile();
        }
    }

    void decide(int userId, long id, CommunityProblem.Decision decision) {
        accounts.requireOwner(userId);
        Stored stored = findVisible(userId, id);
        if (decision.status() == Status.WAITING) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Approve the problem or send it back.");
        }
        if (decision.status() == Status.RETURNED && decision.note().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Write what should be changed.");
        }
        if (!repository.decide(id, decision.status(), decision.note().strip(), decision.updatedAt(), nextTime(stored))) {
            throw changedMeanwhile();
        }
    }

    void delete(int userId, long id) {
        Stored stored = findVisible(userId, id);
        if (!accounts.isOwner(userId)) {
            requireOpen(userId, stored);
        }
        repository.delete(id);
    }

    /** Approved problems stay, because others have solved them, but nothing in them names the author any more. Runs in the transaction that deletes the account. */
    @EventListener
    void forgetAuthor(AccountDeleted event) {
        repository.forgetAuthor(event.userId());
    }

    private Stored findVisible(int userId, long id) {
        return repository.find(id)
                .filter(p -> p.status() == Status.APPROVED || isAuthor(userId, p) || accounts.isOwner(userId))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "There is no such problem."));
    }

    private static boolean isAuthor(int userId, Stored stored) {
        return stored.authorId() != null && stored.authorId() == userId;
    }

    private static void requireOpen(int userId, Stored stored) {
        if (!isAuthor(userId, stored) || stored.status() == Status.APPROVED) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "An approved problem can only be changed by the owner of the site.");
        }
    }

    private static void requireName(CommunityProblem.Draft draft) {
        if (draft.contributor().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Enter the name that others will see.");
        }
    }

    private void limitChanges(int userId) {
        if (!changesPerUser.allows(String.valueOf(userId))) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "You have sent many changes today. Try again tomorrow.");
        }
    }

    /** Always later than the last change, so that two versions never look the same. */
    private static long nextTime(Stored stored) {
        return Math.max(System.currentTimeMillis(), stored.updatedAt() + 1);
    }

    private static ResponseStatusException changedMeanwhile() {
        return new ResponseStatusException(HttpStatus.CONFLICT, "This problem was changed in the meantime. Open it again and read the new version.");
    }
}
