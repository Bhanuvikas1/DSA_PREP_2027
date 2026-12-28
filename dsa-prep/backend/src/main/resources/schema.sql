-- Everything belongs to a user. On your own computer there is no login, and all rows belong to user 1.
-- An older version had no user_id. SchemaUpgrade.java adds it to tables that already exist.
-- All times are milliseconds since 1970 (UTC). To read one: FROM_UNIXTIME(rated_at / 1000)

-- The time that the user has: this many days with this many minutes
CREATE TABLE IF NOT EXISTS plan_settings (
    user_id INT NOT NULL DEFAULT 1,
    start_date DATE NOT NULL,
    plan_days SMALLINT NOT NULL DEFAULT 100,
    daily_minutes SMALLINT NOT NULL DEFAULT 120,
    PRIMARY KEY (user_id)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS study_days (
    user_id INT NOT NULL DEFAULT 1,
    day TINYINT NOT NULL,
    done    BOOLEAN NOT NULL,
    done_at BIGINT NULL,
    note    TEXT NULL,
    PRIMARY KEY (user_id, day)
) CHARACTER SET utf8mb4;

-- problem_id is the LeetCode number, or n<day> for the new question written on that day's topic
CREATE TABLE IF NOT EXISTS problem_results (
    user_id INT NOT NULL DEFAULT 1,
    problem_id VARCHAR(8) NOT NULL,
    status     VARCHAR(10) NULL,
    confidence TINYINT NULL,
    rated_at   BIGINT NOT NULL,
    reps       INT NOT NULL,
    PRIMARY KEY (user_id, problem_id)
) CHARACTER SET utf8mb4;

-- checks is a comma-separated list of ticked checklist lines, counted from 0
CREATE TABLE IF NOT EXISTS design_sessions (
    user_id INT NOT NULL DEFAULT 1,
    session_no TINYINT NOT NULL,
    status     VARCHAR(12) NOT NULL,
    score      TINYINT NULL,
    checks     VARCHAR(40) NOT NULL,
    note       TEXT NULL,
    PRIMARY KEY (user_id, session_no)
) CHARACTER SET utf8mb4;

-- done is a comma-separated list of ticked to-do items. Problems are not here, because problem_results has them.
CREATE TABLE IF NOT EXISTS day_tasks (
    user_id INT NOT NULL DEFAULT 1,
    day TINYINT NOT NULL,
    done VARCHAR(200) NOT NULL,
    PRIMARY KEY (user_id, day)
) CHARACTER SET utf8mb4;

-- The user's own order: the 100 day ids by date, separated by commas. No row means the recommended order.
CREATE TABLE IF NOT EXISTS plan_order (
    user_id INT NOT NULL DEFAULT 1,
    days VARCHAR(400) NOT NULL,
    PRIMARY KEY (user_id)
) CHARACTER SET utf8mb4;

-- The user's own explanation of how they solve a problem
CREATE TABLE IF NOT EXISTS explanations (
    user_id INT NOT NULL DEFAULT 1,
    problem_id VARCHAR(8) NOT NULL,
    words      TEXT NOT NULL,
    PRIMARY KEY (user_id, problem_id)
) CHARACTER SET utf8mb4;

-- The user's programs. program_id is the problem, for a contest also its start in seconds, and the language: n12.java or c7-2.1798407602.python
CREATE TABLE IF NOT EXISTS solutions (
    user_id INT NOT NULL DEFAULT 1,
    program_id VARCHAR(24) NOT NULL,
    code       MEDIUMTEXT NOT NULL,
    PRIMARY KEY (user_id, program_id)
) CHARACTER SET utf8mb4;

-- The only attempt at each contest since the last reset. points holds three numbers separated by commas.
-- An older version allowed several attempts and kept them in contest_results, which is not used any more.
CREATE TABLE IF NOT EXISTS contest_entries (
    user_id INT NOT NULL DEFAULT 1,
    contest_no TINYINT NOT NULL,
    started_at  BIGINT NOT NULL,
    finished_at BIGINT NULL,
    points      VARCHAR(12) NOT NULL,
    PRIMARY KEY (user_id, contest_no)
) CHARACTER SET utf8mb4;

-- The attempts from before the user reset their progress. Only their scores are shown.
CREATE TABLE IF NOT EXISTS earlier_contest_entries (
    user_id INT NOT NULL,
    contest_no TINYINT NOT NULL,
    started_at BIGINT NOT NULL,
    points     VARCHAR(12) NOT NULL,
    PRIMARY KEY (user_id, contest_no, started_at)
) CHARACTER SET utf8mb4;

-- Why the user got stuck on a problem
CREATE TABLE IF NOT EXISTS mistakes (
    user_id INT NOT NULL DEFAULT 1,
    problem_id VARCHAR(8) NOT NULL,
    cause      VARCHAR(12) NULL,
    note       VARCHAR(300) NOT NULL,
    noted_at   BIGINT NOT NULL,
    PRIMARY KEY (user_id, problem_id)
) CHARACTER SET utf8mb4;

-- The latest answer to each card of the pattern drill
CREATE TABLE IF NOT EXISTS drill_answers (
    user_id INT NOT NULL DEFAULT 1,
    card_id VARCHAR(16) NOT NULL,
    correct     BOOLEAN NOT NULL,
    answered_at BIGINT NOT NULL,
    PRIMARY KEY (user_id, card_id)
) CHARACTER SET utf8mb4;

-- Accounts are only used when the site is on the internet. Number 1 stays free for the site without login.
CREATE TABLE IF NOT EXISTS users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    email      VARCHAR(254) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
    password   CHAR(60) NOT NULL,
    created_at BIGINT NOT NULL
) CHARACTER SET utf8mb4 AUTO_INCREMENT = 2;

-- The codes that were sent by email, as hashes. purpose is SIGN_UP or PASSWORD_RESET.
CREATE TABLE IF NOT EXISTS email_codes (
    email      VARCHAR(254) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    purpose    VARCHAR(20) NOT NULL,
    code       CHAR(64) NOT NULL,
    tries      INT NOT NULL,
    expires_at BIGINT NOT NULL,
    PRIMARY KEY (email, purpose)
) CHARACTER SET utf8mb4;

-- One row for each browser that is logged in. Only a hash of its secret is kept.
CREATE TABLE IF NOT EXISTS logins (
    token      CHAR(64) PRIMARY KEY,
    user_id    INT NOT NULL,
    expires_at BIGINT NOT NULL,
    KEY (user_id)
) CHARACTER SET utf8mb4;

-- Every submission: a program that ran against all tests of a problem. The newest ones of each problem are kept.
CREATE TABLE IF NOT EXISTS submissions (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id      INT NOT NULL,
    problem_id   VARCHAR(8) NOT NULL,
    language     VARCHAR(8) NOT NULL,
    code         MEDIUMTEXT NOT NULL,
    passed       SMALLINT NOT NULL,
    total        SMALLINT NOT NULL,
    submitted_at BIGINT NOT NULL,
    KEY (user_id, problem_id, submitted_at)
) CHARACTER SET utf8mb4;

-- What users tell the owner of the site. target names what it is about, such as problem/217 or concept/3/5. Without one, it is general feedback.
CREATE TABLE IF NOT EXISTS feedback_messages (
    id      BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    target  VARCHAR(24) NULL,
    message VARCHAR(2000) NOT NULL,
    sent_at BIGINT NOT NULL,
    is_done BOOLEAN NOT NULL DEFAULT FALSE,
    KEY (user_id)
) CHARACTER SET utf8mb4;

-- The page about the owner of the site. It has one row, or none before the owner writes it.
CREATE TABLE IF NOT EXISTS about_page (
    id       TINYINT PRIMARY KEY,
    name     VARCHAR(80) NOT NULL,
    headline VARCHAR(160) NOT NULL,
    story    TEXT NOT NULL,
    linkedin VARCHAR(200) NOT NULL,
    github   VARCHAR(200) NOT NULL,
    website  VARCHAR(200) NOT NULL
) CHARACTER SET utf8mb4;

-- One row for each day on which a user opened the site, in UTC. It holds nothing about what they did.
CREATE TABLE IF NOT EXISTS visits (
    user_id INT NOT NULL,
    day     DATE NOT NULL,
    PRIMARY KEY (user_id, day),
    KEY (day)
) CHARACTER SET utf8mb4;

-- The page that a user can share. Others see it only while is_public is true.
CREATE TABLE IF NOT EXISTS profiles (
    user_id   INT PRIMARY KEY,
    handle    VARCHAR(20) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
    name      VARCHAR(60) NOT NULL,
    leetcode  VARCHAR(40) NOT NULL,
    is_public BOOLEAN NOT NULL
) CHARACTER SET utf8mb4;

-- Groups of friends who study together. Whoever has the invite code can join.
CREATE TABLE IF NOT EXISTS study_groups (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(60) NOT NULL,
    invite_code VARCHAR(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
    created_at  BIGINT NOT NULL
) CHARACTER SET utf8mb4;

-- name is what the others in the group see instead of the email address. last_read is the id of the newest message the member has seen.
CREATE TABLE IF NOT EXISTS group_members (
    group_id  BIGINT NOT NULL,
    user_id   INT NOT NULL,
    name      VARCHAR(40) NOT NULL,
    is_admin  BOOLEAN NOT NULL,
    joined_at BIGINT NOT NULL,
    last_read BIGINT NOT NULL DEFAULT 0,
    PRIMARY KEY (group_id, user_id),
    UNIQUE KEY (group_id, name),
    KEY (user_id)
) CHARACTER SET utf8mb4;

-- The chat of a group. problem_id is a problem that was shared with the message.
CREATE TABLE IF NOT EXISTS group_messages (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    group_id   BIGINT NOT NULL,
    user_id    INT NOT NULL,
    text       VARCHAR(2000) NOT NULL,
    problem_id VARCHAR(8) NULL,
    sent_at    BIGINT NOT NULL,
    KEY (group_id, id),
    KEY (user_id)
) CHARACTER SET utf8mb4;

-- Problems that users wrote. Others see one only while its status is APPROVED. user_id is NULL when the author has deleted their account.
-- tests is a JSON list of { input, answer }. The other tables call a problem u and its id, such as u12.
CREATE TABLE IF NOT EXISTS community_problems (
    id                BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id           INT NULL,
    status            VARCHAR(10) NOT NULL,
    note              VARCHAR(1000) NOT NULL,
    title             VARCHAR(80) NOT NULL,
    difficulty        VARCHAR(6) NOT NULL,
    pattern           VARCHAR(12) NOT NULL,
    contributor       VARCHAR(40) NOT NULL,
    statement         TEXT NOT NULL,
    limits            VARCHAR(1000) NOT NULL,
    signature         VARCHAR(300) NOT NULL,
    is_any_order      BOOLEAN NOT NULL,
    tests             MEDIUMTEXT NOT NULL,
    approach          TEXT NOT NULL,
    solution_language VARCHAR(8) NOT NULL,
    solution_code     MEDIUMTEXT NOT NULL,
    updated_at        BIGINT NOT NULL,
    KEY (status),
    KEY (user_id)
) CHARACTER SET utf8mb4;
