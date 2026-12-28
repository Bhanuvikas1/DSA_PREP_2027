package prep.dsa.statistics;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountService;

class StatisticsServiceTest {

    private static final int OWNER = 2;
    private static final int READER = 7;

    private final StatisticsRepository repository = mock();
    private final AccountService accounts = mock();
    private final StatisticsService service = new StatisticsService(repository, mock(), accounts);

    @Test
    void onlyTheOwnerSeesTheNumbers() {
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(accounts).requireOwner(READER);
        assertThatThrownBy(() -> service.get(READER)).isInstanceOf(ResponseStatusException.class);
        assertThatThrownBy(() -> service.listUsers(READER)).isInstanceOf(ResponseStatusException.class);
        verifyNoInteractions(repository);
    }

    @Test
    void listsEveryDayAlsoTheQuietOnes() {
        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        when(repository.activeByDay(any())).thenReturn(Map.of(today, 3));
        List<Statistics.Day> days = service.get(OWNER).days();
        assertThat(days).hasSize(StatisticsService.DAYS);
        assertThat(days.get(days.size() - 1)).isEqualTo(new Statistics.Day(today, 3, 0, 0));
        assertThat(days.get(0).active()).isZero();
    }
}
