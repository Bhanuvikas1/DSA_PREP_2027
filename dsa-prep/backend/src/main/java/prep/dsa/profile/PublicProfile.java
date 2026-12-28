package prep.dsa.profile;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * Everything that others see of a user: results only. It must never hold an email address, a note, an explanation or a program.
 * The page works out points and streaks from it with the same rules as Home. order is null for the recommended order.
 */
record PublicProfile(String name, String leetcode, LocalDate startDate, int planDays, int dailyMinutes, List<Integer> order,
                     List<Integer> finishedDays, List<String> solvedProblems, Map<Integer, List<Integer>> contestPoints) {}
