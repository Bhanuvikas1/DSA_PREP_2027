package prep.dsa.progress;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.common.StorageQuota;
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

@Service
class ProgressService {

    private final ProgressRepository repository;
    private final StorageQuota quota;

    ProgressService(ProgressRepository repository, StorageQuota quota) {
        this.repository = repository;
        this.quota = quota;
    }

    @Transactional(readOnly = true)
    Progress load(int userId) {
        return repository.load(userId);
    }

    /**
     * Deletes what the user has done and written. The plan stays. Each contest can be taken once more, and its old score
     * stays visible without counting as points.
     */
    @Transactional
    void reset(int userId) {
        repository.keepContestScores(userId);
        repository.deleteAllExceptPlan(userId);
    }

    /** Saves the settings and the order together, because one without the other would show a wrong calendar. */
    @Transactional
    void saveStudyPlan(int userId, StudyPlan plan) {
        repository.savePlanSettings(userId, plan);
        if (plan.order() == null) {
            repository.deleteOrder(userId);
        } else {
            repository.saveOrder(userId, plan.order());
        }
    }

    void saveStudyDay(int userId, int day, StudyDay studyDay) {
        repository.saveStudyDay(userId, day, studyDay);
    }

    void saveDayTasks(int userId, int day, DayTasks tasks) {
        repository.saveDayTasks(userId, day, tasks);
    }

    void saveProblemResult(int userId, String problemId, ProblemResult result) {
        quota.requireRoom(userId);
        repository.saveProblemResult(userId, problemId, result);
    }

    void deleteProblemResult(int userId, String problemId) {
        repository.deleteProblemResult(userId, problemId);
    }

    void saveExplanation(int userId, String problemId, Explanation explanation) {
        quota.requireRoom(userId);
        repository.saveExplanation(userId, problemId, explanation);
    }

    void saveMistake(int userId, String problemId, Mistake mistake) {
        quota.requireRoom(userId);
        repository.saveMistake(userId, problemId, mistake);
    }

    void saveCodeDraft(int userId, String draftId, CodeDraft draft) {
        quota.requireRoom(userId);
        repository.saveCodeDraft(userId, draftId, draft);
    }

    void saveDesignSession(int userId, int session, DesignSession designSession) {
        repository.saveDesignSession(userId, session, designSession);
    }

    /** A contest can be taken only once, so a finished attempt or one with another start can't be changed. */
    @Transactional
    void saveContestAttempt(int userId, int contest, ContestAttempt attempt) {
        repository.startContest(userId, contest, attempt.startedAt());
        if (!repository.updateContestAttempt(userId, contest, attempt)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "A contest can be taken only once.");
        }
    }

    void saveDrillAnswer(int userId, String cardId, DrillAnswer answer) {
        quota.requireRoom(userId);
        repository.saveDrillAnswer(userId, cardId, answer);
    }
}
