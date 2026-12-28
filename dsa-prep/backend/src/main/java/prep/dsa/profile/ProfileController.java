package prep.dsa.profile;

import java.time.Duration;

import jakarta.validation.Valid;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** The page with their results that a user can share. It is off until they switch it on. */
@RestController
@RequestMapping("/api/v1")
class ProfileController {

    private static final Duration CONTEST = Duration.ofMinutes(70);

    private final ProfileRepository repository;

    ProfileController(ProfileRepository repository) {
        this.repository = repository;
    }

    /** The settings of the user, or status 204 before they are saved for the first time. */
    @GetMapping("/profile")
    ResponseEntity<ProfileSettings> getSettings(@RequestAttribute int userId) {
        return repository.findSettings(userId).map(ResponseEntity::ok).orElse(ResponseEntity.noContent().build());
    }

    @PutMapping("/profile")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putSettings(@RequestAttribute int userId, @Valid @RequestBody ProfileSettings settings) {
        try {
            repository.saveSettings(userId, settings);
        } catch (DuplicateKeyException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Someone else already has this address. Choose another one.");
        }
    }

    /** Open to everyone. The answer for a page that is switched off is the same as for one that does not exist. */
    @GetMapping("/profiles/{handle}")
    PublicProfile getPublicProfile(@PathVariable String handle) {
        return repository.findPublic(handle, System.currentTimeMillis() - CONTEST.toMillis())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "There is no public profile at this address."));
    }
}
