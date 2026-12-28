package prep.dsa.config;

import java.util.Map;

import org.springframework.boot.sql.init.dependency.DependsOnDatabaseInitialization;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Component;

import jakarta.annotation.PostConstruct;

/** Adds user_id to tables from the version without accounts. Their rows belong to user 1, so nothing is lost. */
@Component
@DependsOnDatabaseInitialization
class SchemaUpgrade {

    /** Each table with the rest of its key. */
    private static final Map<String, String> KEYS = Map.of(
            "study_days", ", day", "problem_results", ", problem_id", "design_sessions", ", session_no",
            "day_tasks", ", day", "explanations", ", problem_id", "solutions", ", program_id",
            "contest_entries", ", contest_no", "mistakes", ", problem_id", "drill_answers", ", card_id");

    private final JdbcClient jdbc;

    SchemaUpgrade(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    @PostConstruct
    void addUsers() {
        KEYS.forEach((table, key) -> addUser(table, "", key));
        addUser("plan_settings", "DROP COLUMN id, ", "");
        addUser("plan_order", "DROP COLUMN id, ", "");
    }

    /** MySQL does the whole statement or nothing. */
    private void addUser(String table, String first, String key) {
        boolean isNew = jdbc.sql("""
                SELECT COUNT(*) FROM information_schema.columns
                WHERE table_schema = DATABASE() AND table_name = ? AND column_name = 'user_id'""")
                .param(table).query(Integer.class).single() > 0;
        if (!isNew) {
            jdbc.sql("ALTER TABLE " + table + " " + first + "ADD COLUMN user_id INT NOT NULL DEFAULT 1 FIRST, "
                    + "DROP PRIMARY KEY, ADD PRIMARY KEY (user_id" + key + ")").update();
        }
    }
}
