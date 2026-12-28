package prep.dsa.feedback;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** Feedback and reports of mistakes. All but sending is for the owner of the site. */
@RestController
@RequestMapping("/api/v1/feedback-messages")
class FeedbackController {

    private final FeedbackService service;

    FeedbackController(FeedbackService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    void send(@RequestAttribute int userId, @Valid @RequestBody FeedbackMessage.Request request) {
        service.send(userId, request);
    }

    @GetMapping
    List<FeedbackMessage> list(@RequestAttribute int userId) {
        return service.list(userId);
    }

    @PutMapping("/{id}/status")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void setStatus(@RequestAttribute int userId, @PathVariable long id, @RequestBody FeedbackMessage.StatusUpdate status) {
        service.setDone(userId, id, status.isDone());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@RequestAttribute int userId, @PathVariable long id) {
        service.delete(userId, id);
    }
}
