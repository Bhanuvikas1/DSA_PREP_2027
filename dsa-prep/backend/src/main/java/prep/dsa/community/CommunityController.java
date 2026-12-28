package prep.dsa.community;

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

/** Problems that users wrote. They are public once the owner of the site has approved them. */
@RestController
@RequestMapping("/api/v1/community-problems")
class CommunityController {

    private final CommunityService service;

    CommunityController(CommunityService service) {
        this.service = service;
    }

    /** The approved problems. */
    @GetMapping
    List<CommunityProblem.Summary> listApproved() {
        return service.listApproved();
    }

    /** The problems of the user, in every state. */
    @GetMapping("/mine")
    List<CommunityProblem.Summary> listMine(@RequestAttribute int userId) {
        return service.listMine(userId);
    }

    /** The problems that wait for the owner of the site. */
    @GetMapping("/waiting")
    List<CommunityProblem.Summary> listWaiting(@RequestAttribute int userId) {
        return service.listWaiting(userId);
    }

    @GetMapping("/{id}")
    CommunityProblem get(@RequestAttribute int userId, @PathVariable long id) {
        return service.get(userId, id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    CommunityProblem.Created contribute(@RequestAttribute int userId, @Valid @RequestBody CommunityProblem.Draft draft) {
        return new CommunityProblem.Created(service.contribute(userId, draft));
    }

    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void change(@RequestAttribute int userId, @PathVariable long id, @Valid @RequestBody CommunityProblem.Draft draft) {
        service.change(userId, id, draft);
    }

    @PutMapping("/{id}/decision")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void decide(@RequestAttribute int userId, @PathVariable long id, @Valid @RequestBody CommunityProblem.Decision decision) {
        service.decide(userId, id, decision);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@RequestAttribute int userId, @PathVariable long id) {
        service.delete(userId, id);
    }
}
