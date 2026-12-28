package prep.dsa.progress;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * What others can see of a user's progress: results only. It must never hold an email address, a note, an explanation or a program.
 * The pages work out points and streaks from it with the same rules as Home. order is null for the recommended order.
 */
public record StudyResults(LocalDate startDate, int planDays, int dailyMinutes, List<Integer> order,
                           List<Integer> finishedDays, List<String> solvedProblems, Map<Integer, List<Integer>> contestPoints) {}
