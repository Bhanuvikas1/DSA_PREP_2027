package prep.dsa.feedback;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountService;

class FeedbackServiceTest {

    private static final int READER = 7;

    private final FeedbackRepository repository = mock();
    private final AccountService accounts = mock();
    private final FeedbackService service = new FeedbackService(repository, accounts);

    @Test
    void onlyTheOwnerCanReadChangeOrDelete() {
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(accounts).requireOwner(READER);
        assertThatThrownBy(() -> service.list(READER)).isInstanceOf(ResponseStatusException.class);
        assertThatThrownBy(() -> service.setDone(READER, 1, true)).isInstanceOf(ResponseStatusException.class);
        assertThatThrownBy(() -> service.delete(READER, 1)).isInstanceOf(ResponseStatusException.class);
        verifyNoInteractions(repository);
    }

    @Test
    void limitsTheMessagesOfADay() {
        FeedbackMessage.Request request = new FeedbackMessage.Request("problem/217", "The example is wrong.");
        for (int i = 0; i < FeedbackService.MAX_PER_DAY; i++) {
            service.send(READER, request);
        }
        assertThatThrownBy(() -> service.send(READER, request)).isInstanceOf(ResponseStatusException.class);
        verify(repository, times(FeedbackService.MAX_PER_DAY)).insert(eq(READER), any(), anyLong());
        service.send(READER + 1, request);
        verify(repository, times(FeedbackService.MAX_PER_DAY + 1)).insert(anyInt(), any(), anyLong());
    }
}
