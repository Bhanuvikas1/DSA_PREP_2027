package prep.dsa.statistics;

import java.time.LocalDate;
import java.util.List;

/** What the owner sees about the site. Days are in UTC, sizes in bytes and times in milliseconds since 1970. */
record Statistics(Usage usage, List<Day> days, Server server) {

    /** activeToday, activeWeek and activeMonth count the different users of the last 1, 7 and 30 days. */
    record Usage(int users, int newThisWeek, int activeToday, int activeWeek, int activeMonth,
                 int problemsSolved, int daysFinished) {}

    record Day(LocalDate day, int active, int signUps, int submissions) {}

    /**
     * hasBackups tells whether this computer makes copies of the database at all. What it does not tell is null.
     * load is the average number of busy processors in 5 minutes.
     */
    record Server(long diskTotal, long diskFree, Long memoryTotal, Long memoryFree, Double load, int processors,
                  Long startedAt, long siteStartedAt, long databaseSize, boolean hasBackups, Backup lastBackup) {}

    /** One account. lastVisit is null for someone who has not come back since visits are counted. */
    record User(int id, String email, long joinedAt, LocalDate lastVisit, int problemsSolved, int daysFinished) {}

    record Backup(long madeAt, long size) {}
}
