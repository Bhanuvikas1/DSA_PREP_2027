package prep.dsa.group;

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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** Study groups with their members and their chat. */
@RestController
@RequestMapping("/api/v1")
class GroupController {

    private final GroupService service;

    GroupController(GroupService service) {
        this.service = service;
    }

    @GetMapping("/groups")
    List<StudyGroup.Summary> list(@RequestAttribute int userId) {
        return service.list(userId);
    }

    @PostMapping("/groups")
    @ResponseStatus(HttpStatus.CREATED)
    StudyGroup.Created create(@RequestAttribute int userId, @Valid @RequestBody StudyGroup.NewGroup group) {
        return new StudyGroup.Created(service.create(userId, group));
    }

    @GetMapping("/groups/{id}")
    StudyGroup get(@RequestAttribute int userId, @PathVariable long id) {
        return service.get(userId, id);
    }

    @GetMapping("/group-invitations/{code}")
    StudyGroup.Invitation getInvitation(@RequestAttribute int userId, @PathVariable String code) {
        return service.getInvitation(userId, code);
    }

    @PostMapping("/group-memberships")
    @ResponseStatus(HttpStatus.CREATED)
    StudyGroup.Created join(@RequestAttribute int userId, @Valid @RequestBody StudyGroup.NewMembership membership) {
        return new StudyGroup.Created(service.join(userId, membership));
    }

    @PostMapping("/groups/{id}/invite-code")
    StudyGroup.InviteCode renewCode(@RequestAttribute int userId, @PathVariable long id) {
        return new StudyGroup.InviteCode(service.renewCode(userId, id));
    }

    @DeleteMapping("/groups/{id}/members/{memberId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void removeMember(@RequestAttribute int userId, @PathVariable long id, @PathVariable int memberId) {
        service.removeMember(userId, id, memberId);
    }

    /** The newest messages, or the ones before a message. */
    @GetMapping("/groups/{id}/messages")
    List<GroupMessage> listMessages(@RequestAttribute int userId, @PathVariable long id, @RequestParam(required = false) Long before) {
        return service.listMessages(userId, id, before);
    }

    @PostMapping("/groups/{id}/messages")
    @ResponseStatus(HttpStatus.CREATED)
    GroupMessage send(@RequestAttribute int userId, @PathVariable long id, @Valid @RequestBody GroupMessage.Request message) {
        return service.send(userId, id, message);
    }

    @DeleteMapping("/groups/{id}/messages/{messageId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void deleteMessage(@RequestAttribute int userId, @PathVariable long id, @PathVariable long messageId) {
        service.deleteMessage(userId, id, messageId);
    }

    @PostMapping("/groups/{id}/messages/{messageId}/reports")
    @ResponseStatus(HttpStatus.CREATED)
    void report(@RequestAttribute int userId, @PathVariable long id, @PathVariable long messageId) {
        service.report(userId, id, messageId);
    }

    @PutMapping("/groups/{id}/read-marker")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void markRead(@RequestAttribute int userId, @PathVariable long id, @RequestBody GroupMessage.ReadMarker marker) {
        service.markRead(userId, id, marker.messageId());
    }
}
