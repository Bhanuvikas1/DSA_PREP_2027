package prep.dsa.progress;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

import prep.dsa.progress.Progress.CodeDraft;
import prep.dsa.progress.Progress.ContestAttempt;
import prep.dsa.progress.Progress.DayTasks;
import prep.dsa.progress.Progress.DesignSession;
import prep.dsa.progress.Progress.DrillAnswer;
import prep.dsa.progress.Progress.Explanation;
import prep.dsa.progress.Progress.Mistake;
import prep.dsa.progress.Progress.ProblemResult;
import prep.dsa.progress.Progress.StudyDay;
import prep.dsa.progress.Progress.StudyPlan;
import prep.dsa.progress.Progress.SubmissionSummary;

@Repository
class ProgressRepository {

    private static final LocalDate DEFAULT_START = LocalDate.of(2026, 12, 28);

    private final JdbcClient jdbc;

    ProgressRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    Progress load(int userId) {
        List<Integer> order = jdbc.sql("SELECT days FROM plan_order WHERE user_id = ?").param(userId)
                .query(String.class).optional().map(ProgressRepository::split).orElse(null);
        StudyPlan plan = jdbc.sql("SELECT start_date, plan_days, daily_minutes FROM plan_settings WHERE user_id = ?").param(userId)
                .query((rs, row) -> new StudyPlan(rs.getObject("start_date", LocalDate.class), rs.getInt("plan_days"),
                        rs.getInt("daily_minutes"), order))
                .optional().orElse(new StudyPlan(DEFAULT_START, null, null, order));

        Map<Integer, StudyDay> days = new HashMap<>();
        jdbc.sql("SELECT day, done, done_at, note FROM study_days WHERE user_id = ?").param(userId).query(rs -> {
            days.put(rs.getInt("day"),
                    new StudyDay(rs.getBoolean("done"), rs.getObject("done_at", Long.class), rs.getString("note")));
        });

        Map<String, ProblemResult> problems = new HashMap<>();
        jdbc.sql("SELECT problem_id, status, confidence, rated_at, reps FROM problem_results WHERE user_id = ?").param(userId).query(rs -> {
            problems.put(rs.getString("problem_id"),
                    new ProblemResult(rs.getString("status"), rs.getObject("confidence", Integer.class),
                            rs.getLong("rated_at"), rs.getInt("reps")));
        });

        Map<Integer, DesignSession> design = new HashMap<>();
        jdbc.sql("SELECT session_no, status, score, checks, note FROM design_sessions WHERE user_id = ?").param(userId).query(rs -> {
            design.put(rs.getInt("session_no"),
                    new DesignSession(rs.getString("status"), rs.getObject("score", Integer.class),
                            split(rs.getString("checks")), rs.getString("note")));
        });

        Map<Integer, DayTasks> tasks = new HashMap<>();
        jdbc.sql("SELECT day, done FROM day_tasks WHERE user_id = ?").param(userId).query(rs -> {
            String done = rs.getString("done");
            tasks.put(rs.getInt("day"), new DayTasks(done.isEmpty() ? List.of() : List.of(done.split(","))));
        });

        Map<String, Explanation> explanations = new HashMap<>();
        jdbc.sql("SELECT problem_id, words FROM explanations WHERE user_id = ?").param(userId).query(rs -> {
            explanations.put(rs.getString("problem_id"), new Explanation(rs.getString("words")));
        });

        Map<String, CodeDraft> drafts = new HashMap<>();
        jdbc.sql("SELECT program_id, code FROM solutions WHERE user_id = ?").param(userId).query(rs -> {
            drafts.put(rs.getString("program_id"), new CodeDraft(rs.getString("code")));
        });

        Map<Integer, ContestAttempt> contests = new HashMap<>();
        jdbc.sql("SELECT contest_no, started_at, finished_at, points FROM contest_entries WHERE user_id = ?").param(userId).query(rs -> {
            contests.put(rs.getInt("contest_no"),
                    new ContestAttempt(rs.getLong("started_at"), rs.getObject("finished_at", Long.class),
                            split(rs.getString("points"))));
        });

        Map<Integer, List<Integer>> earlierScores = new HashMap<>();
        jdbc.sql("SELECT contest_no, points FROM earlier_contest_entries WHERE user_id = ? ORDER BY started_at").param(userId).query(rs -> {
            earlierScores.computeIfAbsent(rs.getInt("contest_no"), contest -> new ArrayList<>())
                    .add(split(rs.getString("points")).stream().mapToInt(Integer::intValue).sum());
        });

        Map<String, Mistake> mistakes = new HashMap<>();
        jdbc.sql("SELECT problem_id, cause, note, noted_at FROM mistakes WHERE user_id = ?").param(userId).query(rs -> {
            mistakes.put(rs.getString("problem_id"),
                    new Mistake(rs.getString("cause"), rs.getString("note"), rs.getLong("noted_at")));
        });

        Map<String, DrillAnswer> drill = new HashMap<>();
        jdbc.sql("SELECT card_id, correct, answered_at FROM drill_answers WHERE user_id = ?").param(userId).query(rs -> {
            drill.put(rs.getString("card_id"), new DrillAnswer(rs.getBoolean("correct"), rs.getLong("answered_at")));
        });

        Map<String, SubmissionSummary> submissions = new HashMap<>();
        jdbc.sql("""
                SELECT problem_id, COUNT(*) AS total, SUM(submissions.passed = submissions.total) AS accepted, MAX(submitted_at) AS last_at
                FROM submissions WHERE user_id = ? GROUP BY problem_id""").param(userId).query(rs -> {
            submissions.put(rs.getString("problem_id"),
                    new SubmissionSummary(rs.getInt("total"), rs.getInt("accepted"), rs.getLong("last_at")));
        });

        return new Progress(plan, days, tasks, problems, explanations, mistakes, drafts, submissions, design,
                contests, earlierScores, drill);
    }

    void keepContestScores(int userId) {
        jdbc.sql("""
                INSERT IGNORE INTO earlier_contest_entries (user_id, contest_no, started_at, points)
                SELECT user_id, contest_no, started_at, points FROM contest_entries WHERE user_id = ?""").param(userId).update();
    }

    void deleteAllExceptPlan(int userId) {
        for (String table : List.of("study_days", "day_tasks", "problem_results", "explanations", "solutions", "submissions",
                "mistakes", "design_sessions", "drill_answers", "contest_entries")) {
            jdbc.sql("DELETE FROM " + table + " WHERE user_id = ?").param(userId).update();
        }
    }

    void savePlanSettings(int userId, StudyPlan plan) {
        jdbc.sql("REPLACE INTO plan_settings (user_id, start_date, plan_days, daily_minutes) VALUES (?, ?, ?, ?)")
                .params(userId, plan.startDate(), plan.planDays(), plan.dailyMinutes()).update();
    }

    void saveOrder(int userId, List<Integer> order) {
        jdbc.sql("REPLACE INTO plan_order (user_id, days) VALUES (?, ?)").params(userId, join(order)).update();
    }

    void deleteOrder(int userId) {
        jdbc.sql("DELETE FROM plan_order WHERE user_id = ?").param(userId).update();
    }

    void saveStudyDay(int userId, int day, StudyDay d) {
        jdbc.sql("REPLACE INTO study_days (user_id, day, done, done_at, note) VALUES (:user, :day, :done, :doneAt, :note)")
                .param("user", userId).param("day", day).param("done", d.done()).param("doneAt", d.doneAt()).param("note", d.note())
                .update();
    }

    void saveDayTasks(int userId, int day, DayTasks t) {
        jdbc.sql("REPLACE INTO day_tasks (user_id, day, done) VALUES (:user, :day, :done)")
                .param("user", userId).param("day", day).param("done", String.join(",", t.done()))
                .update();
    }

    void saveProblemResult(int userId, String id, ProblemResult p) {
        jdbc.sql("""
                REPLACE INTO problem_results (user_id, problem_id, status, confidence, rated_at, reps)
                VALUES (:user, :id, :status, :confidence, :ratedAt, :reps)""")
                .param("user", userId).param("id", id).param("status", p.status()).param("confidence", p.confidence())
                .param("ratedAt", p.ratedAt()).param("reps", p.reps())
                .update();
    }

    void deleteProblemResult(int userId, String id) {
        jdbc.sql("DELETE FROM problem_results WHERE user_id = ? AND problem_id = ?").params(userId, id).update();
    }

    void saveDesignSession(int userId, int session, DesignSession d) {
        jdbc.sql("""
                REPLACE INTO design_sessions (user_id, session_no, status, score, checks, note)
                VALUES (:user, :session, :status, :score, :checks, :note)""")
                .param("user", userId).param("session", session).param("status", d.status()).param("score", d.score())
                .param("checks", join(d.checks())).param("note", d.note())
                .update();
    }

    void saveExplanation(int userId, String id, Explanation w) {
        jdbc.sql("REPLACE INTO explanations (user_id, problem_id, words) VALUES (?, ?, ?)").params(userId, id, w.text()).update();
    }

    void saveCodeDraft(int userId, String id, CodeDraft c) {
        jdbc.sql("REPLACE INTO solutions (user_id, program_id, code) VALUES (?, ?, ?)").params(userId, id, c.text()).update();
    }

    /** Does nothing when the contest was started before. */
    void startContest(int userId, int contest, long startedAt) {
        jdbc.sql("INSERT IGNORE INTO contest_entries (user_id, contest_no, started_at, points) VALUES (?, ?, ?, '0,0,0')")
                .params(userId, contest, startedAt).update();
    }

    /** Returns false when the contest was already finished, or was started at another time. */
    boolean updateContestAttempt(int userId, int contest, ContestAttempt c) {
        return jdbc.sql("""
                UPDATE contest_entries SET finished_at = :finishedAt, points = :points
                WHERE user_id = :user AND contest_no = :contest AND started_at = :startedAt AND finished_at IS NULL""")
                .param("user", userId).param("contest", contest).param("startedAt", c.startedAt())
                .param("finishedAt", c.finishedAt()).param("points", join(c.points()))
                .update() == 1;
    }

    void saveMistake(int userId, String id, Mistake m) {
        jdbc.sql("REPLACE INTO mistakes (user_id, problem_id, cause, note, noted_at) VALUES (:user, :id, :cause, :note, :at)")
                .param("user", userId).param("id", id).param("cause", m.cause()).param("note", m.text()).param("at", m.at())
                .update();
    }

    void saveDrillAnswer(int userId, String id, DrillAnswer c) {
        jdbc.sql("REPLACE INTO drill_answers (user_id, card_id, correct, answered_at) VALUES (?, ?, ?, ?)")
                .params(userId, id, c.correct(), c.at()).update();
    }

    private static String join(List<Integer> numbers) {
        return numbers.stream().map(String::valueOf).collect(Collectors.joining(","));
    }

    private static List<Integer> split(String numbers) {
        return numbers.isEmpty() ? List.of() : Arrays.stream(numbers.split(",")).map(Integer::valueOf).toList();
    }
}
