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
