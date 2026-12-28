package prep.dsa.statistics;

import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import prep.dsa.account.AccountService;

/** Only the owner of the site may see these numbers. */
@Service
class StatisticsService {

    static final int DAYS = 30;
    private static final int MAX_LISTED = 1000;

    private final StatisticsRepository repository;
    private final ServerHealth health;
    private final AccountService accounts;

    StatisticsService(StatisticsRepository repository, ServerHealth health, AccountService accounts) {
        this.repository = repository;
        this.health = health;
        this.accounts = accounts;
    }

    Statistics get(int userId) {
        accounts.requireOwner(userId);
        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        LocalDate weekStart = today.minusDays(6);
        LocalDate first = today.minusDays(DAYS - 1);
        var usage = new Statistics.Usage(repository.countUsers(), repository.countUsersSince(weekStart),
                repository.countActiveSince(today), repository.countActiveSince(weekStart), repository.countActiveSince(first),
                repository.countSolvedProblems(), repository.countFinishedDays());
        return new Statistics(usage, listDays(first, today), health.read(repository.getDatabaseSize()));
    }

    List<Statistics.User> listUsers(int userId) {
        accounts.requireOwner(userId);
        return repository.findNewestUsers(MAX_LISTED);
    }

    /** Every day is in the list, also those on which nothing happened. */
    private List<Statistics.Day> listDays(LocalDate first, LocalDate last) {
        Map<LocalDate, Integer> active = repository.activeByDay(first);
        Map<LocalDate, Integer> signUps = repository.signUpsByDay(first);
        Map<LocalDate, Integer> submissions = repository.submissionsByDay(first);
        return first.datesUntil(last.plusDays(1))
                .map(day -> new Statistics.Day(day, active.getOrDefault(day, 0), signUps.getOrDefault(day, 0),
                        submissions.getOrDefault(day, 0)))
                .toList();
    }
}
