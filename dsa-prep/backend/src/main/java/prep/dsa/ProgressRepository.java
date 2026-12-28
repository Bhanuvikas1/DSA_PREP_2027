package prep.dsa;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import prep.dsa.Progress.Card;
import prep.dsa.Progress.Code;
import prep.dsa.Progress.Contest;
import prep.dsa.Progress.Day;
import prep.dsa.Progress.Design;
import prep.dsa.Progress.Mistake;
import prep.dsa.Progress.Problem;
import prep.dsa.Progress.Tasks;
import prep.dsa.Progress.Words;

@Repository
class ProgressRepository {

    private static final LocalDate DEFAULT_START = LocalDate.of(2026, 12, 28);

    private final JdbcClient jdbc;

    ProgressRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    Progress load() {
        LocalDate start = jdbc.sql("SELECT start_date FROM plan_settings WHERE id = 1")
                .query(LocalDate.class).optional().orElse(DEFAULT_START);

        List<Integer> order = jdbc.sql("SELECT days FROM plan_order WHERE id = 1")
                .query(String.class).optional().map(ProgressRepository::split).orElse(null);

        Map<Integer, Day> days = new HashMap<>();
        jdbc.sql("SELECT day, done, done_at, note FROM study_days").query(rs -> {
            days.put(rs.getInt("day"),
                    new Day(rs.getBoolean("done"), rs.getObject("done_at", Long.class), rs.getString("note")));
        });

        Map<String, Problem> problems = new HashMap<>();
        jdbc.sql("SELECT problem_id, status, confidence, rated_at, reps FROM problem_results").query(rs -> {
            problems.put(rs.getString("problem_id"),
                    new Problem(rs.getString("status"), rs.getObject("confidence", Integer.class),
                            rs.getLong("rated_at"), rs.getInt("reps")));
        });

        Map<Integer, Design> design = new HashMap<>();
        jdbc.sql("SELECT session_no, status, score, checks, note FROM design_sessions").query(rs -> {
            design.put(rs.getInt("session_no"),
                    new Design(rs.getString("status"), rs.getObject("score", Integer.class),
                            split(rs.getString("checks")), rs.getString("note")));
        });

        Map<Integer, Tasks> tasks = new HashMap<>();
        jdbc.sql("SELECT day, done FROM day_tasks").query(rs -> {
            String done = rs.getString("done");
            tasks.put(rs.getInt("day"), new Tasks(done.isEmpty() ? List.of() : List.of(done.split(","))));
        });

        Map<String, Words> words = new HashMap<>();
        jdbc.sql("SELECT problem_id, words FROM explanations").query(rs -> {
            words.put(rs.getString("problem_id"), new Words(rs.getString("words")));
        });

        Map<String, Code> code = new HashMap<>();
        jdbc.sql("SELECT program_id, code FROM solutions").query(rs -> {
            code.put(rs.getString("program_id"), new Code(rs.getString("code")));
        });

        Map<Integer, Contest> contests = new HashMap<>();
        jdbc.sql("SELECT contest_no, started_at, finished_at, points FROM contest_entries").query(rs -> {
            contests.put(rs.getInt("contest_no"),
                    new Contest(rs.getLong("started_at"), rs.getObject("finished_at", Long.class),
                            split(rs.getString("points"))));
        });

        Map<String, Mistake> mistakes = new HashMap<>();
        jdbc.sql("SELECT problem_id, cause, note, noted_at FROM mistakes").query(rs -> {
            mistakes.put(rs.getString("problem_id"),
                    new Mistake(rs.getString("cause"), rs.getString("note"), rs.getLong("noted_at")));
        });

        Map<String, Card> cards = new HashMap<>();
        jdbc.sql("SELECT card_id, correct, answered_at FROM drill_answers").query(rs -> {
            cards.put(rs.getString("card_id"), new Card(rs.getBoolean("correct"), rs.getLong("answered_at")));
        });

        return new Progress(start, order, days, problems, design, tasks, words, code, contests, mistakes, cards);
    }

    /** Saves the start date and the order together, because one without the other would show a wrong calendar. */
    @Transactional
    void savePlan(LocalDate start, List<Integer> order) {
        jdbc.sql("REPLACE INTO plan_settings (id, start_date) VALUES (1, ?)").param(start).update();
        if (order == null) {
            jdbc.sql("DELETE FROM plan_order").update();
        } else {
            jdbc.sql("REPLACE INTO plan_order (id, days) VALUES (1, ?)").param(join(order)).update();
        }
    }

    void saveDay(int day, Day d) {
        jdbc.sql("REPLACE INTO study_days (day, done, done_at, note) VALUES (:day, :done, :doneAt, :note)")
                .param("day", day).param("done", d.done()).param("doneAt", d.doneAt()).param("note", d.note())
                .update();
    }

    void saveTasks(int day, Tasks t) {
        jdbc.sql("REPLACE INTO day_tasks (day, done) VALUES (:day, :done)")
                .param("day", day).param("done", String.join(",", t.done()))
                .update();
    }

    void saveProblem(String id, Problem p) {
        jdbc.sql("""
                REPLACE INTO problem_results (problem_id, status, confidence, rated_at, reps)
                VALUES (:id, :status, :confidence, :ratedAt, :reps)""")
                .param("id", id).param("status", p.status()).param("confidence", p.confidence())
                .param("ratedAt", p.ratedAt()).param("reps", p.reps())
                .update();
    }

    void deleteProblem(String id) {
        jdbc.sql("DELETE FROM problem_results WHERE problem_id = ?").param(id).update();
    }

    void saveDesign(int session, Design d) {
        jdbc.sql("""
                REPLACE INTO design_sessions (session_no, status, score, checks, note)
                VALUES (:session, :status, :score, :checks, :note)""")
                .param("session", session).param("status", d.status()).param("score", d.score())
                .param("checks", join(d.checks())).param("note", d.note())
                .update();
    }

    void saveWords(String id, Words w) {
        jdbc.sql("REPLACE INTO explanations (problem_id, words) VALUES (?, ?)").params(id, w.text()).update();
    }

    void saveCode(String id, Code c) {
        jdbc.sql("REPLACE INTO solutions (program_id, code) VALUES (?, ?)").params(id, c.text()).update();
    }

    /** Returns false when the contest was already finished, or was started at another time. */
    @Transactional
    boolean saveContest(int contest, Contest c) {
        jdbc.sql("INSERT IGNORE INTO contest_entries (contest_no, started_at, points) VALUES (?, ?, '0,0,0')")
                .params(contest, c.startedAt()).update();
        return jdbc.sql("""
                UPDATE contest_entries SET finished_at = :finishedAt, points = :points
                WHERE contest_no = :contest AND started_at = :startedAt AND finished_at IS NULL""")
                .param("contest", contest).param("startedAt", c.startedAt())
                .param("finishedAt", c.finishedAt()).param("points", join(c.points()))
                .update() == 1;
    }

    void saveMistake(String id, Mistake m) {
        jdbc.sql("REPLACE INTO mistakes (problem_id, cause, note, noted_at) VALUES (:id, :cause, :note, :at)")
                .param("id", id).param("cause", m.cause()).param("note", m.text()).param("at", m.at())
                .update();
    }

    void saveCard(String id, Card c) {
        jdbc.sql("REPLACE INTO drill_answers (card_id, correct, answered_at) VALUES (?, ?, ?)")
                .params(id, c.correct(), c.at()).update();
    }

    private static String join(List<Integer> numbers) {
        return numbers.stream().map(String::valueOf).collect(Collectors.joining(","));
    }

    private static List<Integer> split(String numbers) {
        return numbers.isEmpty() ? List.of() : Arrays.stream(numbers.split(",")).map(Integer::valueOf).toList();
    }
}
