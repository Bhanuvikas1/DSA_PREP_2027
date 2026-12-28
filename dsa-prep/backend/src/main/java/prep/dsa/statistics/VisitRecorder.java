package prep.dsa.statistics;

import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.stereotype.Component;

/** Remembers on which days each user opened the site. It writes at most once a day for each user. */
@Component
public class VisitRecorder {

    private static final Logger log = LoggerFactory.getLogger(VisitRecorder.class);

    private final StatisticsRepository repository;
    private final Map<Integer, LocalDate> lastDays = new ConcurrentHashMap<>();

    VisitRecorder(StatisticsRepository repository) {
        this.repository = repository;
    }

    /** Counting must never stop someone from using the site, so a failure is only logged. */
    public void record(int userId) {
        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        if (today.equals(lastDays.put(userId, today))) {
            return;
        }
        try {
            repository.insertVisit(userId, today);
        } catch (DataAccessException e) {
            lastDays.remove(userId);
            log.warn("A visit could not be counted: {}", e.toString());
        }
    }
}
