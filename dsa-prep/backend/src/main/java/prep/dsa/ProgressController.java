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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.Progress.Day;
import prep.dsa.Progress.Design;
import prep.dsa.Progress.Problem;
import prep.dsa.Progress.Tasks;
import prep.dsa.Progress.Words;

/** Loads all progress at once and saves one item at a time. Each PUT replaces the whole item. */
@RestController
@RequestMapping("/api")
class ProgressController {

    private static final Logger log = LoggerFactory.getLogger(ProgressController.class);
    private static final Set<String> RESULTS = Set.of("solved", "hint", "stuck");
    private static final Set<String> SESSION_STATES = Set.of("not_started", "done", "redo");
    private static final int MAX_NOTE = 10_000;

    record Plan(LocalDate startDate, List<Integer> order) {}

    private final ProgressRepository repository;

    ProgressController(ProgressRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/progress")
    Progress progress() {
        return repository.load();
    }

    @PutMapping("/plan")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void savePlan(@RequestBody Plan plan) {
        require(plan.startDate() != null, "startDate is missing");
        List<Integer> order = plan.order();
        require(order == null || (!order.contains(null)
                && order.stream().sorted().toList().equals(IntStream.rangeClosed(1, 100).boxed().toList())),
                "order must hold each day from 1 to 100 once");
        repository.savePlan(plan.startDate(), order);
    }

    @PutMapping("/days/{day}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveDay(@PathVariable int day, @RequestBody Day body) {
        require(day >= 1 && day <= 100, "day must be 1 to 100");
        requireNote(body.note());
        repository.saveDay(day, body);
    }

    @PutMapping("/tasks/{day}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveTasks(@PathVariable int day, @RequestBody Tasks body) {
        require(day >= 1 && day <= 100, "day must be 1 to 100");
        List<String> done = body.done();
        require(done != null && done.size() <= 10
                && done.stream().allMatch(name -> name != null && name.matches("[a-z]{1,12}")), "tasks are not valid");
        repository.saveTasks(day, body);
    }

    @PutMapping("/problems/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveProblem(@PathVariable String id, @RequestBody Problem body) {
        requireProblemId(id);
        require(body.status() == null || RESULTS.contains(body.status()), "unknown status");
        require(body.confidence() == null || (body.confidence() >= 1 && body.confidence() <= 5),
                "confidence must be 1 to 5");
        repository.saveProblem(id, body);
    }

    @DeleteMapping("/problems/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void deleteProblem(@PathVariable String id) {
        repository.deleteProblem(id);
    }

    @PutMapping("/design/{session}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveDesign(@PathVariable int session, @RequestBody Design body) {
        require(session >= 1 && session <= 14, "session must be 1 to 14");
        require(body.status() != null && SESSION_STATES.contains(body.status()), "unknown status");
        require(body.score() == null || (body.score() >= 0 && body.score() <= 10), "score must be 0 to 10");
        List<Integer> checks = body.checks();
        require(checks != null && checks.size() <= 10 && checks.stream().allMatch(c -> c != null && c >= 0 && c < 10),
                "checks are not valid");
        requireNote(body.note());
        repository.saveDesign(session, body);
    }

    @PutMapping("/words/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void saveWords(@PathVariable String id, @RequestBody Words body) {
        requireProblemId(id);
        require(body.text() != null, "text is missing");
        requireNote(body.text());
        repository.saveWords(id, body);
    }

    @ExceptionHandler(DataAccessException.class)
    @ResponseStatus(HttpStatus.SERVICE_UNAVAILABLE)
    Map<String, String> databaseFailed(DataAccessException e) {
        log.error("MySQL request failed: {}", e.getMostSpecificCause().getMessage());
        return Map.of("message", "MySQL did not answer. Check that it is running.");
    }

    private static void requireProblemId(String id) {
        require(id.matches("n?\\d{1,5}"), "unknown problem id");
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
