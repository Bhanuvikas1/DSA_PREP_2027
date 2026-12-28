package prep.dsa;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** Runs the user's code: on your own computer directly, and on the internet in a locked container. See Runner. */
@RestController
@RequestMapping("/api")
class CodeController {

    private final Runner runner;
    private final Set<Integer> running = ConcurrentHashMap.newKeySet();
    private final Limiter perUser = new Limiter(60, 5 * 60 * 1000);

    CodeController(Runner runner) {
        this.runner = runner;
    }

    @GetMapping("/languages")
    List<Toolchain.Language> languages() throws IOException {
        return runner.languages();
    }

    @PostMapping("/run")
    CodeRunner.Report run(@RequestAttribute int user, @RequestBody Runner.Program program) throws IOException {
        Map<String, String> files = program.files();
        if (!Toolchain.IDS.contains(program.language()) || program.input() == null || files == null || files.size() > 8
                || files.values().stream().anyMatch(text -> text == null || text.length() > 200_000)
                || !files.keySet().stream().allMatch(name -> name.matches("[A-Za-z]{1,20}\\.(java|py|cs|c|cpp)"))
                || program.seconds() < 1 || program.seconds() > 20) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "program is not valid");
        }
        if (!running.add(user)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "another program is running");
        }
        try {
            if (!perUser.allows(String.valueOf(user))) {
                throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "too many programs");
            }
            CodeRunner.Report report = runner.run(program);
            if (report == null) {
                throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY, "language is not installed");
            }
            return report;
        } finally {
            running.remove(user);
        }
    }
}
