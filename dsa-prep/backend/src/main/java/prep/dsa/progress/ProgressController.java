package prep.dsa.progress;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import prep.dsa.common.ProblemId;
import prep.dsa.progress.Progress.CodeDraft;
import prep.dsa.progress.Progress.ContestAttempt;
import prep.dsa.progress.Progress.DayTasks;
import prep.dsa.progress.Progress.DesignSession;
import prep.dsa.progress.Progress.DrillAnswer;
import prep.dsa.progress.Progress.Explanation;
import prep.dsa.progress.Progress.Mistake;
import prep.dsa.progress.Progress.ProblemResult;
import prep.dsa.progress.Progress.StudyDay;
import prep.dsa.progress.Progress.StudyPlan;

/**
 * Everything the user enters while studying. GET returns all of it at once, because every page needs most of it.
 * Each PUT creates or replaces one item, so sending it twice does no harm.
 */
@RestController
@RequestMapping("/api/v1")
class ProgressController {

    /** The id of a draft: the problem, for a contest also its start in seconds, and the language, as in n12.java. */
    private static final String DRAFT_ID = ProblemId.FORMAT + "(\\.\\d{1,10})?\\.(java|python|csharp|c|cpp)";

    private final ProgressService service;

    ProgressController(ProgressService service) {
        this.service = service;
    }

    @GetMapping("/progress")
    Progress getProgress(@RequestAttribute int userId) {
        return service.load(userId);
    }

    /** Starts again from zero. Contests stay, see {@link ProgressService#reset}. */
    @DeleteMapping("/progress")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void deleteProgress(@RequestAttribute int userId) {
        service.reset(userId);
    }

    @PutMapping("/study-plan")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putStudyPlan(@RequestAttribute int userId, @Valid @RequestBody StudyPlan plan) {
        service.saveStudyPlan(userId, plan);
    }

    @PutMapping("/study-days/{day}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putStudyDay(@RequestAttribute int userId, @PathVariable @Min(1) @Max(StudyPlan.DAYS) int day,
                     @Valid @RequestBody StudyDay studyDay) {
        service.saveStudyDay(userId, day, studyDay);
    }

    @PutMapping("/study-days/{day}/tasks")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putDayTasks(@RequestAttribute int userId, @PathVariable @Min(1) @Max(StudyPlan.DAYS) int day,
                     @Valid @RequestBody DayTasks tasks) {
        service.saveDayTasks(userId, day, tasks);
    }

    @PutMapping("/problem-results/{problemId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putProblemResult(@RequestAttribute int userId, @PathVariable @ProblemId String problemId,
                          @Valid @RequestBody ProblemResult result) {
        service.saveProblemResult(userId, problemId, result);
    }

    @DeleteMapping("/problem-results/{problemId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void deleteProblemResult(@RequestAttribute int userId, @PathVariable @ProblemId String problemId) {
        service.deleteProblemResult(userId, problemId);
    }

    @PutMapping("/explanations/{problemId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putExplanation(@RequestAttribute int userId, @PathVariable @ProblemId String problemId,
                        @Valid @RequestBody Explanation explanation) {
        service.saveExplanation(userId, problemId, explanation);
    }

    @PutMapping("/mistakes/{problemId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putMistake(@RequestAttribute int userId, @PathVariable @ProblemId String problemId,
                    @Valid @RequestBody Mistake mistake) {
        service.saveMistake(userId, problemId, mistake);
    }

    @PutMapping("/code-drafts/{draftId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putCodeDraft(@RequestAttribute int userId, @PathVariable @Pattern(regexp = DRAFT_ID) String draftId,
                      @Valid @RequestBody CodeDraft draft) {
        service.saveCodeDraft(userId, draftId, draft);
    }

    @PutMapping("/design-sessions/{session}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putDesignSession(@RequestAttribute int userId, @PathVariable @Min(1) @Max(14) int session,
                          @Valid @RequestBody DesignSession designSession) {
        service.saveDesignSession(userId, session, designSession);
    }

    /** Starts a contest, or updates it until it is finished. A second attempt is refused with status 409. */
    @PutMapping("/contest-attempts/{contest}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putContestAttempt(@RequestAttribute int userId, @PathVariable @Min(1) @Max(29) int contest,
                           @Valid @RequestBody ContestAttempt attempt) {
        service.saveContestAttempt(userId, contest, attempt);
    }

    @PutMapping("/drill-answers/{cardId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putDrillAnswer(@RequestAttribute int userId, @PathVariable @Pattern(regexp = "[a-z0-9]{1,12}-\\d{1,2}") String cardId,
                        @Valid @RequestBody DrillAnswer answer) {
        service.saveDrillAnswer(userId, cardId, answer);
    }
}
