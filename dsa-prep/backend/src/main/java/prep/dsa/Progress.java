package prep.dsa;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/** Everything the site has saved. order lists the 100 plan days by date, or is null for the recommended order. */
public record Progress(LocalDate startDate,
                       List<Integer> order,
                       Map<Integer, Day> days,
                       Map<String, Problem> problems,
                       Map<Integer, Design> design,
                       Map<Integer, Tasks> tasks,
                       Map<String, Words> words) {

    public record Day(boolean done, Long doneAt, String note) {}

    /** status is solved, hint or stuck, or null when only the confidence was set. */
    public record Problem(String status, Integer confidence, long ratedAt, int reps) {}

    /** checks holds the positions of the ticked checklist lines, counted from 0. */
    public record Design(String status, Integer score, List<Integer> checks, String note) {}

    /** done holds the names of the ticked to-do items of one day, such as concept or log. */
    public record Tasks(List<String> done) {}

    /** The user's own explanation of a solution. */
    public record Words(String text) {}
}
