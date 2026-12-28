package prep.dsa;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.IntStream;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.Progress.Card;
import prep.dsa.Progress.Code;
import prep.dsa.Progress.Contest;
import prep.dsa.Progress.Day;
import prep.dsa.Progress.Design;
import prep.dsa.Progress.Mistake;
import prep.dsa.Progress.Problem;
import prep.dsa.Progress.Tasks;
import prep.dsa.Progress.Words;

/** AccessFilter names the user of each request. Loads all progress at once and saves one item at a time. Each PUT replaces the whole item. */
@RestController
@RequestMapping("/api")
class ProgressController {

    private static final Logger log = LoggerFactory.getLogger(ProgressController.class);
    private static final Set<String> RESULTS = Set.of("solved", "hint", "stuck");
    private static final Set<String> SESSION_STATES = Set.of("not_started", "done", "redo");
    private static final int MAX_NOTE = 10_000;
    private static final int MAX_CODE = 100_000;
    /** A LeetCode number, n and a day for a new question, or c, a contest and a place for a contest problem. */
    private static final String PROBLEM = "(n?\\d{1,5}|c\\d{1,2}-[123])";

    record Plan(LocalDate startDate, List<Integer> order) {}

    private final ProgressRepository repository;

    ProgressController(ProgressRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/progress")
    Progress progress(@RequestAttribute int user) {
        return repository.load(user);
    }

    @PutMapping("/plan")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void savePlan(@RequestAttribute int user, @RequestBody Plan plan) {
        require(plan.startDate() != null, "startDate is missing");
        List<Integer> order = plan.order();
        require(order == null || (!order.contains(null)
                && order.stream().sorted().toList().equals(IntStream.rangeClosed(1, 100).boxed().toList())),
                "order must hold each day from 1 to 100 once");
        repository.savePlan(user, plan.startDate(), order);
    }

    @PutMapping("/days/{day}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveDay(@RequestAttribute int user, @PathVariable int day, @RequestBody Day body) {
        require(day >= 1 && day <= 100, "day must be 1 to 100");
        requireNote(body.note());
        repository.saveDay(user, day, body);
    }

    @PutMapping("/tasks/{day}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveTasks(@RequestAttribute int user, @PathVariable int day, @RequestBody Tasks body) {
        require(day >= 1 && day <= 100, "day must be 1 to 100");
        List<String> done = body.done();
        require(done != null && done.size() <= 10
                && done.stream().allMatch(name -> name != null && name.matches("[a-z]{1,12}")), "tasks are not valid");
        repository.saveTasks(user, day, body);
    }

    @PutMapping("/problems/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveProblem(@RequestAttribute int user, @PathVariable String id, @RequestBody Problem body) {
        requireProblemId(id);
        require(body.status() == null || RESULTS.contains(body.status()), "unknown status");
        require(body.confidence() == null || (body.confidence() >= 1 && body.confidence() <= 5),
                "confidence must be 1 to 5");
        requireRoom(user);
        repository.saveProblem(user, id, body);
    }

    @DeleteMapping("/problems/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void deleteProblem(@RequestAttribute int user, @PathVariable String id) {
        repository.deleteProblem(user, id);
    }

    @PutMapping("/design/{session}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveDesign(@RequestAttribute int user, @PathVariable int session, @RequestBody Design body) {
        require(session >= 1 && session <= 14, "session must be 1 to 14");
        require(body.status() != null && SESSION_STATES.contains(body.status()), "unknown status");
        require(body.score() == null || (body.score() >= 0 && body.score() <= 10), "score must be 0 to 10");
        List<Integer> checks = body.checks();
        require(checks != null && checks.size() <= 10 && checks.stream().allMatch(c -> c != null && c >= 0 && c < 10),
                "checks are not valid");
        requireNote(body.note());
        repository.saveDesign(user, session, body);
    }

    @PutMapping("/words/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveWords(@RequestAttribute int user, @PathVariable String id, @RequestBody Words body) {
        requireProblemId(id);
        require(body.text() != null, "text is missing");
        requireNote(body.text());
        requireRoom(user);
        repository.saveWords(user, id, body);
    }

    /** The id names the problem, for a contest also its start in seconds, and the language: n12.java or c7-2.1798407602.python */
    @PutMapping("/code/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveCode(@RequestAttribute int user, @PathVariable String id, @RequestBody Code body) {
        require(id.matches(PROBLEM + "(\\.\\d{1,10})?\\.(java|python|csharp|c|cpp)"), "unknown program id");
        require(body.text() != null && body.text().length() <= MAX_CODE, "code is missing or too long");
        requireRoom(user);
        repository.saveCode(user, id, body);
    }

    /** Starts a contest, or updates it until it is finished. A second start is refused. */
    @PutMapping("/contests/{contest}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveContest(@RequestAttribute int user, @PathVariable int contest, @RequestBody Contest body) {
        require(contest >= 1 && contest <= 29, "contest must be 1 to 29");
        require(body.startedAt() > 0 && body.points() != null && body.points().size() == 3
                && body.points().stream().allMatch(p -> p != null && p >= 0 && p <= 100), "contest is not valid");
        if (!repository.saveContest(user, contest, body)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "a contest can be taken only once");
        }
    }

    @PutMapping("/mistakes/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveMistake(@RequestAttribute int user, @PathVariable String id, @RequestBody Mistake body) {
        requireProblemId(id);
        require(body.cause() == null || body.cause().matches("[a-z]{1,12}"), "unknown cause");
        require(body.text() != null && body.text().length() <= 300, "text is missing or too long");
        requireRoom(user);
        repository.saveMistake(user, id, body);
    }

    @PutMapping("/cards/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveCard(@RequestAttribute int user, @PathVariable String id, @RequestBody Card body) {
        require(id.matches("[a-z0-9]{1,12}-\\d{1,2}"), "unknown card id");
        requireRoom(user);
        repository.saveCard(user, id, body);
    }

    @ExceptionHandler(DataAccessException.class)
    @ResponseStatus(HttpStatus.SERVICE_UNAVAILABLE)
    Map<String, String> databaseFailed(DataAccessException e) {
        log.error("MySQL request failed: {}", e.getMostSpecificCause().getMessage());
        return Map.of("message", "MySQL did not answer. Check that it is running.");
    }

    private void requireRoom(int user) {
        require(repository.hasRoom(user), "your storage is full");
    }

    private static void requireProblemId(String id) {
        require(id.matches(PROBLEM), "unknown problem id");
    }

    private static void requireNote(String note) {
        require(note == null || note.length() <= MAX_NOTE, "note is too long");
    }

    private static void require(boolean ok, String message) {
        if (!ok) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
        }
    }
}
