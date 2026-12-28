package prep.dsa.group;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** A message in the chat of a group. author is null when that member has left. sentAt is in milliseconds since 1970. */
record GroupMessage(long id, int memberId, String author, String text, String problemId, long sentAt) {

    static final int MAX_LENGTH = 2000;

    /** The text can be empty when a problem is shared. Contest problems can't be shared, because others may not have seen them. */
    record Request(@NotNull @Size(max = MAX_LENGTH) String text,
                   @Pattern(regexp = "[nu]?\\d{1,5}", message = "can't be shared") String problemId) {}

    record ReadMarker(long messageId) {}
}
