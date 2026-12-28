# 100-day interview prep

A local website with your whole plan: 100 days of DSA lessons in Java, 67 new questions, LeetCode problems with approaches, 29 contests, and 14 system design sessions. It has a code editor for Java, Python, C#, C and C++. Your progress is saved in MySQL on your computer.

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

Only your own computer can open the site, because it has no login. The LeetCode problems and the system design readings are links, so they need internet.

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

```
mysqldump -u root -p dsa_prep > dsa_prep_backup.sql
```

## Change the code

- `backend/` is the Java server (Spring Boot). `schema.sql` in `src/main/resources` has the tables, and `application.yaml` there has the default settings.
- `frontend/` is the React site (Vite). The lessons, plan, contests, tests and system design sessions are JSON files in `src/content`. `src/judge` prepares code and tests for each language, and `CodeRunner.java` in the backend runs them. `src/schedule.js` decides which day falls on which date.

To work on the React code, keep the Java server running and start Vite in a second terminal. It needs Node 20.19 or newer (22.12 or newer on Node 22).

```
cd frontend
npm install
npm run dev
```

Vite prints the address to open, and passes API calls on to the Java server.

To build a new jar, build React first, because the jar contains the built site:

```
cd frontend
npm run build
cd ../backend
./mvnw package
```

On Windows, run `mvnw.cmd package` instead of `./mvnw package`. The new jar is `backend/target/dsa-prep.jar`. Copy it over `dsa-prep.jar` in this folder.
