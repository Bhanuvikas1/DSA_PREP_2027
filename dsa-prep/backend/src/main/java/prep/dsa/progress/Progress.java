package prep.dsa.progress;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.IntStream;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

/**
 * Everything a user has saved. The keys are plan days, problem ids and so on. Times are milliseconds since 1970.
 * The earlier contest scores are from before a reset, the oldest first.
 */
record Progress(StudyPlan studyPlan,
                Map<Integer, StudyDay> studyDays,
                Map<Integer, DayTasks> dayTasks,
                Map<String, ProblemResult> problemResults,
                Map<String, Explanation> explanations,
                Map<String, Mistake> mistakes,
                Map<String, CodeDraft> codeDrafts,
                Map<String, SubmissionSummary> submissionSummaries,
                Map<Integer, DesignSession> designSessions,
                Map<Integer, ContestAttempt> contestAttempts,
                Map<Integer, List<Integer>> earlierContestScores,
                Map<String, DrillAnswer> drillAnswers) {

    private static final int MAX_NOTE = 10_000;

    /**
     * The time that the user has, and the order of all lessons, or null for the recommended one. The page works out how many lessons fit.
     * The two numbers are missing in progress files from before users could choose them.
     */
    record StudyPlan(@NotNull LocalDate startDate, @Min(1) @Max(1000) Integer planDays, @Min(30) @Max(480) Integer dailyMinutes,
                     List<Integer> order) {

        static final int DAYS = 100;
        private static final int DEFAULT_MINUTES = 120;

        StudyPlan {
            planDays = planDays == null ? DAYS : planDays;
            dailyMinutes = dailyMinutes == null ? DEFAULT_MINUTES : dailyMinutes;
        }

        @JsonIgnore
        @AssertTrue(message = "must hold each day of the plan once")
        boolean isOrderComplete() {
            return order == null || (!order.contains(null)
                    && order.stream().sorted().toList().equals(IntStream.rangeClosed(1, DAYS).boxed().toList()));
        }
    }

    record StudyDay(boolean done, Long doneAt, @Size(max = MAX_NOTE) String note) {}

    /** done holds the names of the ticked to-do items of one day, such as concept or log. */
    record DayTasks(@NotNull @Size(max = 10) List<@NotNull @Pattern(regexp = "[a-z]{1,12}") String> done) {}

    /** status is null when only the confidence was set. reps counts the days on which it was rated again. */
    record ProblemResult(@Pattern(regexp = "solved|hint|stuck") String status, @Min(1) @Max(5) Integer confidence,
                         long ratedAt, @Min(0) int reps) {}

    /** How the user explains a solution. */
    record Explanation(@NotNull @Size(max = MAX_NOTE) String text) {}

    /** Why the user got stuck on a problem: a cause such as edge, which can be null, and one line of their own. */
    record Mistake(@Pattern(regexp = "[a-z]{1,12}") String cause, @NotNull @Size(max = 300) String text, long at) {}

    /** The program that is in the editor for one problem in one language. */
    record CodeDraft(@NotNull @Size(max = 100_000) String text) {}

    /** accepted counts the submissions that passed every test. */
    record SubmissionSummary(int total, int accepted, long lastAt) {}

    /** checks holds the positions of the ticked checklist lines, counted from 0. */
    record DesignSession(@NotNull @Pattern(regexp = "not_started|done|redo") String status, @Min(0) @Max(10) Integer score,
                         @NotNull @Size(max = 10) List<@NotNull @Min(0) @Max(9) Integer> checks,
                         @Size(max = MAX_NOTE) String note) {}

    /** The only attempt at a contest, with the points of its three problems. */
    record ContestAttempt(@Positive long startedAt, Long finishedAt,
                          @NotNull @Size(min = 3, max = 3) List<@NotNull @Min(0) @Max(100) Integer> points) {}

    /** The latest answer to one card of the pattern drill. */
    record DrillAnswer(boolean correct, long at) {}
}
