package prep.dsa.submission;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.common.StorageQuota;

class SubmissionServiceTest {

    private static final int USER = 7;

    private final SubmissionRepository repository = mock();
    private final StorageQuota quota = mock();
    private final SubmissionService service = new SubmissionService(repository, quota);

    @Test
    void keepsALimitedNumberForEachProblem() {
        Submission.Request request = request(3, 5, 1_000L);
        service.submit(USER, request);
        verify(repository).insert(USER, request, 1_000L);
        verify(repository).deleteBeyond(USER, "1", SubmissionService.MAX_PER_PROBLEM);
    }

    @Test
    void refusesMorePassedTestsThanThereAre() {
        assertThatThrownBy(() -> service.submit(USER, request(6, 5, null)))
                .isInstanceOfSatisfying(ResponseStatusException.class,
                        e -> assertThat(e.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST));
        verify(repository, never()).insert(anyInt(), any(), anyLong());
    }

    @Test
    void storesNothingWhenTheStorageIsFull() {
        doThrow(new ResponseStatusException(HttpStatus.INSUFFICIENT_STORAGE)).when(quota).requireRoom(USER);
        assertThatThrownBy(() -> service.submit(USER, request(5, 5, null))).isInstanceOf(ResponseStatusException.class);
        verify(repository, never()).insert(eq(USER), any(), anyLong());
    }

    private static Submission.Request request(int passed, int total, Long submittedAt) {
        return new Submission.Request("1", "java", "class Solution {}", passed, total, submittedAt);
    }
}
