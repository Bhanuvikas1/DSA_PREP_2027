package prep.dsa.community;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import com.fasterxml.jackson.annotation.JsonUnwrapped;

/**
 * A problem that a user wrote, with everything needed to solve it. Its problem id is u and this id, such as u12.
 * note is what the owner of the site wrote when they sent it back. updatedAt is in milliseconds since 1970.
 */
record CommunityProblem(long id, Status status, String note, boolean isMine, long updatedAt, @JsonUnwrapped Draft content) {

    /** A problem is public only while it is APPROVED. RETURNED means that its author should change something. */
    enum Status { WAITING, APPROVED, RETURNED }

    /** What a list shows. */
    record Summary(long id, String title, String difficulty, String pattern, String contributor, Status status, long updatedAt) {}

    /** What the author writes. contributor is the name that others see, and it is empty once the author has deleted their account. */
    record Draft(@NotBlank @Size(max = 80) String title,
                 @NotNull @Pattern(regexp = "Easy|Medium|Hard") String difficulty,
                 @NotNull @Pattern(regexp = "[a-z0-9]{2,12}") String pattern,
                 @NotNull @Size(max = 40) String contributor,
                 @NotBlank @Size(max = 5000) String statement,
                 @NotNull @Size(max = 1000) String limits,
                 @NotNull @Size(max = 300) @Pattern(regexp = SIGNATURE, message = "is not a valid function") String signature,
                 boolean isAnyOrder,
                 @NotNull @Size(min = 3, max = 30) List<@NotNull @Valid TestCase> tests,
                 @NotBlank @Size(max = 3000) String approach,
                 @NotNull @Pattern(regexp = "java|python|csharp|c|cpp") String solutionLanguage,
                 @NotBlank @Size(max = 20_000) String solutionCode) {}

    /** The arguments of one test, each as JSON, and the right answer as JSON. */
    record TestCase(@NotNull @Size(min = 1, max = 5) List<@NotBlank @Size(max = 4000) String> input,
                    @NotBlank @Size(max = 4000) String answer) {}

    /** The owner decides about the text they have read. When it has changed since updatedAt, the decision is refused. */
    record Decision(@NotNull Status status, @NotNull @Size(max = 1000) String note, long updatedAt) {}

    record Created(long id) {}

    // The signature becomes part of a program, so nothing but known types and plain names may be in it. The pages know the same types.
    private static final String TYPE = "(int|long|double|boolean|String|int\\[]|String\\[]|int\\[]\\[]|char\\[]\\[]|ListNode|TreeNode)";
    private static final String NAME = "[a-z][A-Za-z0-9]{0,29}";
    private static final String SIGNATURE = TYPE + " " + NAME + "\\(" + TYPE + " " + NAME + "(, " + TYPE + " " + NAME + "){0,4}\\)";
}
