package prep.dsa.feedback;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** A message to the owner of the site. sender is null on a computer without accounts. sentAt is in milliseconds since 1970. */
record FeedbackMessage(long id, String sender, String target, String message, long sentAt, boolean isDone) {

    /** target names a lesson or a problem, such as concept/3/5 or problem/217. It is null for general feedback. */
    record Request(@Pattern(regexp = "[a-z]{1,8}/[a-z0-9/-]{1,15}") String target,
                   @NotBlank @Size(max = 2000) String message) {}

    record StatusUpdate(boolean isDone) {}
}
