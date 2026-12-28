package prep.dsa.execution;

import java.io.IOException;
import java.time.Duration;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.common.RateLimiter;

/** Runs the user's code: on your own computer directly, and on the internet in a locked container. See ProgramRunner. */
@RestController
@RequestMapping("/api/v1")
class CodeRunController {

    private static final int MAX_RUNS = 60;
    private static final long PERIOD = Duration.ofMinutes(5).toMillis();

    private final ProgramRunner runner;
    private final Set<Integer> busyUsers = ConcurrentHashMap.newKeySet();
    private final RateLimiter perUser = new RateLimiter(MAX_RUNS, PERIOD);

    CodeRunController(ProgramRunner runner) {
        this.runner = runner;
    }

    @GetMapping("/languages")
    List<Toolchain.Language> getLanguages() throws IOException {
        return runner.languages();
    }

    /** Runs a program and answers with what it did. One program at a time for each user. */
    @PostMapping("/code-runs")
    CodeRunner.Report runCode(@RequestAttribute int userId, @Valid @RequestBody ProgramRunner.Program program) throws IOException {
        if (!busyUsers.add(userId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Another program is still running.");
        }
        try {
            if (!perUser.allows(String.valueOf(userId))) {
                throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Too many programs in a short time.");
            }
            CodeRunner.Report report = runner.run(program);
            if (report == null) {
                throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY, "This language is not installed.");
            }
            return report;
        } finally {
            busyUsers.remove(userId);
        }
    }
}
