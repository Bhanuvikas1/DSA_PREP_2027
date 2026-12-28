package prep.dsa;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Semaphore;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** Runs the user's code. LocalOnlyFilter makes sure that only this site can ask for it. */
@RestController
@RequestMapping("/api")
class CodeController {

    /** files maps names such as Solution.java to their text. seconds is the limit for one test, or for a whole untested program. */
    record Program(String language, Map<String, String> files, String input, int seconds, boolean tested) {}

    private final CodeRunner runner;
    private final Semaphore oneAtATime = new Semaphore(1);

    CodeController(CodeRunner runner) {
        this.runner = runner;
    }

    /** Looks again on every call, so a language that was just installed shows up. */
    @GetMapping("/languages")
    List<Toolchain.Language> languages() {
        return Toolchain.IDS.parallelStream().map(Toolchain::find).toList();
    }

    @PostMapping("/run")
    CodeRunner.Report run(@RequestBody Program program) throws IOException {
        Map<String, String> files = program.files();
        if (!Toolchain.IDS.contains(program.language()) || program.input() == null || files == null || files.size() > 8
                || files.values().stream().anyMatch(text -> text == null || text.length() > 200_000)
                || !files.keySet().stream().allMatch(name -> name.matches("[A-Za-z]{1,20}\\.(java|py|cs|c|cpp)"))
                || program.seconds() < 1 || program.seconds() > 20) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "program is not valid");
        }
        if (!oneAtATime.tryAcquire()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "another program is running");
        }
        try {
            CodeRunner.Report report = runner.run(program.language(), files, program.input(), program.seconds(),
                    program.tested());
            if (report == null) {
                throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY, "language is not installed");
            }
            return report;
        } finally {
            oneAtATime.release();
        }
    }
}
