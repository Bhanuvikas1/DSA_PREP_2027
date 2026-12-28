package prep.dsa.submission;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** The programs that the user submitted. */
@RestController
@RequestMapping("/api/v1/submissions")
class SubmissionController {

    private final SubmissionService service;

    SubmissionController(SubmissionService service) {
        this.service = service;
    }

    /** All submissions of a problem, or of every problem without problemId. The newest come first. */
    @GetMapping
    List<Submission> list(@RequestAttribute int userId, @RequestParam(required = false) String problemId) {
        return service.list(userId, problemId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Submission submit(@RequestAttribute int userId, @Valid @RequestBody Submission.Request request) {
        return service.submit(userId, request);
    }
}
