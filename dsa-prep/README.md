# 100-day interview prep

A local website with your whole plan: 100 days of DSA lessons in simple words and pseudocode, 67 new questions with answers in five languages, LeetCode problems with approaches, 29 contests, and 14 system design sessions. It has a code editor for Java, Python, C#, C and C++. Your progress is saved in MySQL on your computer.

## Start it

You need Java 17 or newer and a running MySQL 8. Check with `java -version` and `mysql --version`.

1. Copy `application.properties.example` to `application.properties` in this folder, and enter your MySQL username and password there. Git skips that file, so your password stays on your computer. Do not put it in any other file.
2. Build the site. Open a terminal in `backend` and run `mvnw.cmd package` on Windows, or `./mvnw package` elsewhere. In PowerShell, type `.\mvnw.cmd package`.
3. Copy `backend/target/dsa-prep.jar` into this folder.
4. Open a terminal in this folder and run `java -jar dsa-prep.jar`.
5. Open <http://localhost:8090>.

The first start creates a database named `dsa_prep` and its tables. Later starts keep your data. Press Ctrl+C in the terminal to stop the site.

## Find your way around

- **Home** shows the topics of the week, the current day on the trail to day 100, your problems solved, the to-do list, a DSA tip for the day, your streak and your progress in each pattern. You can also change the start date there, to today or later.
- **Start here** explains the basics from zero in nine short pages: arrays, loops, functions, and what time and space complexity mean.
- **Today** opens the current day. Its tabs hold the to-do list, the new question, the concept, the problems and your notes. The Concept tab explains the idea in ten short pages: an everyday picture, a tiny example by hand, the steps and why they always work, an example to click through, the code line by line, time and space in plain words, common mistakes, where to use it, a question, and the details for interviews.
- **Contests** has one contest for each of the 24 topics, four that mix topics, and a final one. Each has an easy, a medium and a hard problem and lasts 70 minutes. You can take each contest once. It opens when 80% of its topics are done, counting every concept, problem and new question. A day that you marked done counts as a whole. Topic contests are extra and never affect your streak.
- **Guess the pattern** gives you five short problems a day. You only name the pattern.
- **Revision** lists the problems to solve again, and shows your weak patterns. Its second tab is your mistake log, with your most common mistakes.
- **System design** has the 14 sessions. Each starts with a simple explanation and links to videos and articles.
- **All days** has a calendar of the whole plan and a search.
- **My order** lets you move whole topics or swap single days. Your progress stays with each topic, and you can always go back to the recommended order.

Under every problem there is a box to explain your solution in your own words. The approach or solution opens after that, or when you say that you are stuck.

At the bottom of the menu you can choose a light, sepia or dark theme and one of three colours.

**Points:** a contest gives up to 100 points: 20, 30 and 50 for its three problems. You get all of them when every test passes, and up to half for some tests. Your best run in the 70 minutes counts. Every problem solved in the plan adds 10 points.

The streak counts study days in a row that you marked done. Rest days do not break it, and today only counts once it is done.

When you start the site like this, only your own computer can open it, and there is no login. The LeetCode problems and the system design readings are links, so they need internet.

## Write and run code

The new questions and the contest problems have an editor with tests. LeetCode's own tests are not included, so for a LeetCode problem you write a whole program with your own examples. Your code is saved for each problem and language.

The code runs on your own computer, with the compilers you have. The language list shows which ones are missing. On Windows you can add them in a terminal:

| Language | Command |
| --- | --- |
| Java | Needs a JDK, which you already have if you built the site |
| Python | `winget install Python.Python.3.14` |
| C and C++ | `winget install BrechtSanders.WinLibs.POSIX.UCRT` |
| C# | `winget install Microsoft.DotNet.SDK.10`. Without it, the site uses the older C# 5 compiler that is part of Windows. |

Then close the terminal or VS Code, open it again, and start the site again, because a running program does not notice new installations.

A program is stopped when one test takes longer than 4 seconds, or 12 in Python. It runs with your own rights, like any program you start yourself, so only run code that you understand. Other websites can't use the editor.

## Use a separate MySQL user

On Linux, MySQL often refuses a password login for `root`. Run `sudo mysql` and paste this with a password of your own:

```sql
CREATE USER 'prep'@'localhost' IDENTIFIED BY 'choose-a-password';
GRANT ALL ON dsa_prep.* TO 'prep'@'localhost';
```

Then use `prep` and that password in `application.properties`.

## If it does not start

| Message | What to do |
| --- | --- |
| `Access denied for user` | Correct the username and password in `application.properties`, and start the site from this folder so that it finds the file |
| `Communications link failure` | Start MySQL |
| `Port 8090 was already in use` | Add `server.port=8091` to `application.properties` and open that port instead |
| `UnsupportedClassVersionError` | Install Java 17 or newer |

## Back up your progress

Open **Backup** in the menu and choose **Download my progress**. The same page loads such a file again, here or in an account on the internet. To copy the whole database instead:

```
mysqldump -u root -p dsa_prep > dsa_prep_backup.sql
```

## Put it on the internet

There, everyone has an account with their own progress, and each program that a user runs gets its own locked container: no network, no access to the server, and limits on time and memory. Accounts have no email address. A recovery code replaces a forgotten password.

You need a new server with Ubuntu 24.04 and at least 2 GB of memory. Never install this next to something else, because the runner controls Docker on the whole server.

When you create the server, paste this into the field for startup scripts (at DigitalOcean: **Additional Options**, then **Startup scripts**). Choose your own code instead of `choose-a-code`. Only people who know it can create an account.

```bash
#!/bin/bash
curl -fsSL https://raw.githubusercontent.com/Bhanuvikas1/DSA_PREP_2027/main/dsa-prep/deploy/setup.sh | SIGN_UP_CODE=choose-a-code bash
```

After about 15 minutes the site answers at `https://1-2-3-4.sslip.io`, with your server's IP address in place of `1-2-3-4`. To use your own domain, point it at the IP address first, and write `SITE_ADDRESS=prep.example.com` in front of `SIGN_UP_CODE`.

These commands are for the server, in `/opt/dsa-prep/dsa-prep/deploy`:

| Task | Command |
| --- | --- |
| Update the site to the newest version on GitHub | `bash setup.sh` |
| See whether everything runs | `docker compose ps` |
| Read the messages of the site | `docker compose logs --tail 50 site` |
| Change the address or the sign-up code | Edit `.env`, then `docker compose up -d` |

**Backups:** every night the server saves the database in `deploy/backups` and keeps the last 14 copies. They are on the same server, so also turn on the backups of your hosting company, or download a copy now and then. To load one:

```bash
gunzip -c backups/FILE.sql.gz | docker compose exec -T mysql sh -c 'mysql -u prep -p"$MYSQL_PASSWORD" dsa_prep'
```
