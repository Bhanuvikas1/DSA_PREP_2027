package prep.dsa.config;

import java.util.Map;

import org.springframework.boot.sql.init.dependency.DependsOnDatabaseInitialization;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Component;

import jakarta.annotation.PostConstruct;

/**
 * Brings tables from earlier versions up to date. Rows from the version without accounts belong to user 1, so nothing is lost.
 * Accounts once had a name and a recovery code instead of an email address.
 */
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
    void upgrade() {
        KEYS.forEach((table, key) -> addUser(table, "", key));
        addUser("plan_settings", "DROP COLUMN id, ", "");
        addUser("plan_order", "DROP COLUMN id, ", "");
        if (!hasColumn("plan_settings", "plan_days")) {
            jdbc.sql("ALTER TABLE plan_settings ADD COLUMN plan_days SMALLINT NOT NULL DEFAULT 100, "
                    + "ADD COLUMN daily_minutes SMALLINT NOT NULL DEFAULT 120").update();
        }
        if (hasColumn("users", "recovery")) {
            jdbc.sql("ALTER TABLE users DROP COLUMN recovery, "
                    + "CHANGE COLUMN name email VARCHAR(254) CHARACTER SET ascii COLLATE ascii_bin NOT NULL").update();
        }
    }

    /** MySQL does the whole statement or nothing. */
    private void addUser(String table, String first, String key) {
        if (!hasColumn(table, "user_id")) {
            jdbc.sql("ALTER TABLE " + table + " " + first + "ADD COLUMN user_id INT NOT NULL DEFAULT 1 FIRST, "
                    + "DROP PRIMARY KEY, ADD PRIMARY KEY (user_id" + key + ")").update();
        }
    }

    private boolean hasColumn(String table, String column) {
        return jdbc.sql("""
                SELECT COUNT(*) FROM information_schema.columns
                WHERE table_schema = DATABASE() AND table_name = ? AND column_name = ?""")
                .params(table, column).query(Integer.class).single() > 0;
    }
}
