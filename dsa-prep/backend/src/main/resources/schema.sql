-- All times are milliseconds since 1970 (UTC). To read one: FROM_UNIXTIME(rated_at / 1000)

CREATE TABLE IF NOT EXISTS plan_settings (
    id         TINYINT PRIMARY KEY,
    start_date DATE NOT NULL
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS study_days (
    day     TINYINT PRIMARY KEY,
    done    BOOLEAN NOT NULL,
    done_at BIGINT NULL,
    note    TEXT NULL
) CHARACTER SET utf8mb4;

-- problem_id is the LeetCode number, or n<day> for the new question written on that day's topic
CREATE TABLE IF NOT EXISTS problem_results (
    problem_id VARCHAR(8) PRIMARY KEY,
    status     VARCHAR(10) NULL,
    confidence TINYINT NULL,
    rated_at   BIGINT NOT NULL,
    reps       INT NOT NULL
) CHARACTER SET utf8mb4;

-- checks is a comma-separated list of ticked checklist lines, counted from 0
CREATE TABLE IF NOT EXISTS design_sessions (
    session_no TINYINT PRIMARY KEY,
    status     VARCHAR(12) NOT NULL,
    score      TINYINT NULL,
    checks     VARCHAR(40) NOT NULL,
    note       TEXT NULL
) CHARACTER SET utf8mb4;

-- done is a comma-separated list of ticked to-do items. Problems are not here, because problem_results has them.
CREATE TABLE IF NOT EXISTS day_tasks (
    day  TINYINT PRIMARY KEY,
    done VARCHAR(200) NOT NULL
) CHARACTER SET utf8mb4;

-- The user's own order: the 100 day ids by date, separated by commas. No row means the recommended order.
CREATE TABLE IF NOT EXISTS plan_order (
    id   TINYINT PRIMARY KEY,
    days VARCHAR(400) NOT NULL
) CHARACTER SET utf8mb4;

-- The user's own explanation of how they solve a problem
CREATE TABLE IF NOT EXISTS explanations (
    problem_id VARCHAR(8) PRIMARY KEY,
    words      TEXT NOT NULL
) CHARACTER SET utf8mb4;

-- The user's programs. program_id is the problem, for a contest also its start in seconds, and the language: n12.java or c7-2.1798407602.python
CREATE TABLE IF NOT EXISTS solutions (
    program_id VARCHAR(24) PRIMARY KEY,
    code       MEDIUMTEXT NOT NULL
) CHARACTER SET utf8mb4;

-- The only attempt at each contest. points holds three numbers separated by commas.
-- An older version allowed several attempts and kept them in contest_results, which is not used any more.
CREATE TABLE IF NOT EXISTS contest_entries (
    contest_no  TINYINT PRIMARY KEY,
    started_at  BIGINT NOT NULL,
    finished_at BIGINT NULL,
    points      VARCHAR(12) NOT NULL
) CHARACTER SET utf8mb4;

-- Why the user got stuck on a problem
CREATE TABLE IF NOT EXISTS mistakes (
    problem_id VARCHAR(8) PRIMARY KEY,
    cause      VARCHAR(12) NULL,
    note       VARCHAR(300) NOT NULL,
    noted_at   BIGINT NOT NULL
) CHARACTER SET utf8mb4;

-- The latest answer to each card of the pattern drill
CREATE TABLE IF NOT EXISTS drill_answers (
    card_id     VARCHAR(16) PRIMARY KEY,
    correct     BOOLEAN NOT NULL,
    answered_at BIGINT NOT NULL
) CHARACTER SET utf8mb4;
