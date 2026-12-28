package prep.dsa.statistics;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;

import org.junit.jupiter.api.Test;
import org.springframework.dao.QueryTimeoutException;

class VisitRecorderTest {

    private final StatisticsRepository repository = mock();
    private final VisitRecorder visits = new VisitRecorder(repository);

    @Test
    void writesOnceADayForEachUser() {
        visits.record(7);
        visits.record(7);
        visits.record(8);
        verify(repository, times(1)).insertVisit(eq(7), any());
        verify(repository, times(1)).insertVisit(eq(8), any());
    }

    @Test
    void aFailureDoesNotStopTheUserAndIsTriedAgain() {
        doThrow(new QueryTimeoutException("slow")).doNothing().when(repository).insertVisit(eq(7), any());
        visits.record(7);
        visits.record(7);
        verify(repository, times(2)).insertVisit(eq(7), any());
    }
}
