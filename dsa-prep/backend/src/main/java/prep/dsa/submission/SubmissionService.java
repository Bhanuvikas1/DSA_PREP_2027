package prep.dsa.submission;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.common.StorageQuota;

@Service
class SubmissionService {

    /** For each problem. When there are more, the oldest that failed goes first. */
    static final int MAX_PER_PROBLEM = 20;

    private final SubmissionRepository repository;
    private final StorageQuota quota;

    SubmissionService(SubmissionRepository repository, StorageQuota quota) {
        this.repository = repository;
        this.quota = quota;
    }

    List<Submission> list(int userId, String problemId) {
        return problemId == null ? repository.findAll(userId) : repository.findByProblem(userId, problemId);
    }

    @Transactional
    Submission submit(int userId, Submission.Request request) {
        if (request.passed() > request.total()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "passed can't be more than total");
        }
        quota.requireRoom(userId);
        long now = System.currentTimeMillis();
        long submittedAt = request.submittedAt() == null ? now : Math.min(now, request.submittedAt());
        Submission submission = repository.insert(userId, request, submittedAt);
        repository.deleteBeyond(userId, request.problemId(), MAX_PER_PROBLEM);
        return submission;
    }
}
