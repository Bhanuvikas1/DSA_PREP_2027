package prep.dsa.submission;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import prep.dsa.common.ProblemId;

/** A program that ran against all tests of a problem. submittedAt is in milliseconds since 1970. */
record Submission(long id, String problemId, String language, String code, int passed, int total, long submittedAt) {

    /** What the site sends. submittedAt is only set when a backup is loaded. */
    record Request(@ProblemId String problemId,
                   @NotNull @Pattern(regexp = "java|python|csharp|c|cpp") String language,
                   @NotBlank @Size(max = 100_000) String code,
                   @Min(0) int passed,
                   @Min(1) int total,
                   @Positive Long submittedAt) {}
}
