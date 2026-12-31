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

- **The menu** lists every page on the left. On a narrow screen or a phone, it is grouped into Home, Learn, Practise, Friends, You and Help.
- **Home** shows how far the user is, on about one screen: a greeting (by the name in their profile, if there is one), the plan as a road of five stages, a wheel of the problems solved, the streak, and the problems solved last. Below that, big buttons open the other pages and say what waits there. At the end are the DSA tip and the scientist of the month. New parts get their own page, so that Home stays short
- **Settings** holds the dates, the time a day, the order of topics, the look and the reset. **Patterns** shows the progress in each pattern. The lesson with its to-do list is on **Today**
- **Search** at the top finds any lesson, problem, contest or page. The `/` key opens it.
- **Start here** explains the basics from zero in ten short pages: arrays, loops, functions, and what time and space complexity mean.
- **Today** opens the current day. Its tabs hold the to-do list, the new question, the concept, the problems and your notes. The Concept tab explains the idea in short pages: an everyday picture, a tiny example by hand, the steps and why they always work, an example to click through, the code line by line, time and space in plain words, common mistakes, where to use it, a question, and the details for interviews. The lessons of days 1 to 4 and 18 have a newer, deeper form in four steps, and end with four new problems that are not on LeetCode, with hints, tests and answers in five languages.
- **Contests** has one contest for each of the 24 topics, four that mix topics, and a final one. Each has an easy, a medium and a hard problem and lasts 70 minutes. You can take each contest once. It opens when 80% of its topics are done, counting every concept, problem and new question. A day that you marked done counts as a whole. Topic contests are extra and never affect your streak.
- **Interview practice** has mixed questions, written for this site, with tests, answers in five languages and pattern tags. The tags stay hidden until you ask for them. **Random question** picks one for you. It opens when 80% of every topic is done, and it is always open for the owner of the site.
- **Guess the pattern** gives you five short problems a day. You only name the pattern.
- **Revision** lists the problems that are due today, and shows your weak patterns. Every rated problem is in one of two buckets: **Revisit** for confidence 3 or less, which comes back every 3 days, and **Confident** for 4 or 5, which comes back every 10 days. The last tab is your mistake log.
- **Solved problems** keeps every problem you solved, with your own explanation and all the code you submitted. You can search it and filter it by pattern.
- **System design** has the 14 sessions. Each starts with a simple explanation and links to videos and articles.
- **Feedback** and the **Report a mistake** button under every lesson and problem send a message to the owner of the site. **Messages** lists them, for the owner only.
- **Statistics** shows the owner how many people use the site, a list of the accounts with their progress, and how the server is doing: disk, memory, load, the size of the database and the newest backup.
- **Site guide** explains every feature with a picture. Its texts are in `domain/guide.js`, and its pictures and their sizes in `guide/`. It also starts a tour on the real pages, which opens by itself for someone new.
- **About me** is the owner's page, which the owner edits right there.
- **All days** has a calendar of the whole plan and a search.
- **Study groups** (only with accounts) let friends see each other's results and chat. They can share a problem and see who solved it. People join with a link, and an admin can remove members and messages.
- **Community problems** are written by users. The author describes the question, the function and at least three test cases, and has to send a solution that passes them. The owner of the site sees new ones under **Waiting for you**, can run that solution, and approves the problem or sends it back with a message. Approved problems show "Contributed by" and a name. They give no points, but they come back in Revision.
- **Settings** fit the plan to your time. Choose 30, 60 or 100 days, or the date of your interview, and from 30 minutes to 4 hours a day. The most important lessons that fit are the plan, and the others stay open as extra lessons. Under **Change the order** you can move whole topics or swap single days. Your progress always stays, and you can go back to the recommended order.

Under every problem there is a box to explain your solution in your own words. The approach or solution opens after that, or when you say that you are stuck.

At the end of the menu on the left (on a phone, under **You**) you can choose a light, sepia or dark theme and a colour. The first colour changes every month: each month has its own colour and scientist, with a short story on Home and on **Scientists** (click the name under the colours). The other three always stay the same. The stories are in `frontend/src/domain/scientists.js`, and the photos with their credits in `frontend/src/scientists/`. A scientist without a photo gets a drawn picture with initials.

**Points:** a contest gives up to 100 points: 20, 30 and 50 for its three problems. You get all of them when every test passes, and up to half for some tests. Your best submission in the 70 minutes counts. Every problem solved in the plan adds 10 points.

The streak counts study days in a row that you marked done. Rest days do not break it, and today only counts once it is done.

When you start the site like this, only your own computer can open it, and there is no login. The LeetCode problems and the system design readings are links, so they need internet.

## Write and run code

Every problem has an editor. **Run examples** runs the first three tests. **Submit** runs all of them, including a large one that checks the speed, and saves the program under **Solved problems**. The newest 20 submissions of each problem are kept, and accepted ones stay the longest.

The LeetCode problems use the same function names as LeetCode, so you can copy your solution there. The tests are our own, because LeetCode keeps its tests to itself, so submit there as well for the final check. Four problems have no tests (133, 138, 297 and 528), and one new question (day 89). There you write a whole program with your own examples.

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

Open **You** and then **Backup** in the menu and choose **Download my progress**. The same page loads such a file again, here or in an account on the internet. **Reset progress**, there and in the menu, shows a warning and then deletes everything you have done and makes today your first day. The plan stays, and every contest can be taken again. The old contest scores stay visible, but give no points. To copy the whole database instead:

```
mysqldump -u root -p dsa_prep > dsa_prep_backup.sql
```

## Work on the code

| Folder | What it holds |
| --- | --- |
| `backend/` | Spring Boot. One package for each subject: `account`, `progress`, `submission`, `execution` (runs programs), `feedback`, `about`, `profile` (the page a user can share), `group` (study groups and their chat), `community` (problems that users write), `statistics`, `email`, `security` and `config`. Controllers only handle requests, services hold the rules, and repositories hold the SQL. |
| `frontend/src/pages`, `components` | React. A page for each address, and the parts they share. |
| `frontend/src/domain` | The rules, without React: the calendar, contests, points and revision |
| `frontend/src/state`, `api` | Saved progress in the browser, and the only code that calls the server |
| `frontend/src/judge` | The code editor's languages, test data and checking of answers |
| `frontend/src/content` | All texts and tests as JSON |

Run `mvn test` in `backend`, and `npm ci`, `npm run lint` and `npm test` in `frontend`. None of them needs MySQL. After a change in `frontend`, run `npm run build`, which puts the site into the backend.

**The API** is under `/api/v1`. Errors have the form of RFC 9457, with a message in `detail`.

| Request | What it does |
| --- | --- |
| `GET /progress` | Everything the user has saved |
| `DELETE /progress` | Starts again from zero, but keeps the plan and the old contest scores |
| `PUT /study-plan` | Saves the start date, the number of days, the minutes a day and the order |
| `PUT /study-days/{day}`, `PUT /study-days/{day}/tasks` | Saves a day and its to-do list |
| `PUT` or `DELETE /problem-results/{problemId}` | Saves or clears a result and the confidence |
| `PUT /explanations/{problemId}`, `PUT /mistakes/{problemId}` | Saves what the user wrote about a problem |
| `PUT /code-drafts/{draftId}` | Saves the text of an editor |
| `GET /submissions?problemId=`, `POST /submissions` | Lists submitted programs, or adds one |
| `PUT /design-sessions/{session}`, `PUT /contest-attempts/{contest}`, `PUT /drill-answers/{cardId}` | Saves these three |
| `GET /languages`, `POST /code-runs` | Lists the installed languages, or runs a program |
| `POST /feedback-messages` | Sends feedback or a reported mistake |
| `GET /feedback-messages`, `PUT /feedback-messages/{id}/status`, `DELETE /feedback-messages/{id}` | Reads and sorts the messages, for the owner only |
| `GET /statistics`, `GET /statistics/users` | Counts users and activity, reads the health of the server, and lists the accounts, for the owner only |
| `GET` or `PUT /about` | Reads the About me page, or changes it (owner only) |
| `GET /groups`, `POST /groups`, `GET /groups/{id}` | Lists the study groups of the user, creates one, or reads one with its members and their results |
| `GET /group-invitations/{code}`, `POST /group-memberships` | Shows the group behind an invitation, or joins it |
| `POST /groups/{id}/invite-code`, `DELETE /groups/{id}/members/{memberId}` | Makes a new invitation, or leaves the group (an admin can remove others) |
| `GET` or `POST /groups/{id}/messages`, `DELETE /groups/{id}/messages/{messageId}` | Reads, sends or deletes messages of the chat |
| `POST /groups/{id}/messages/{messageId}/reports`, `PUT /groups/{id}/read-marker` | Reports a message to the owner of the site, or remembers what was read |
| `GET` or `POST /community-problems`, `GET /community-problems/mine`, `GET /community-problems/waiting` | Lists the approved problems or adds one, lists the user's own, or lists those that wait for the owner |
| `GET`, `PUT` or `DELETE /community-problems/{id}`, `PUT /community-problems/{id}/decision` | Reads, changes or deletes a problem, or approves it or sends it back (owner only) |
| `GET` or `PUT /profile`, `GET /profiles/{handle}` | Reads or changes the user's own profile, or reads a public one (also without a login) |
| `GET` or `POST /account`, `PUT /account/password`, `POST /account/email-codes`, `POST /account/password-reset`, `POST /account/deletion` | Accounts, on the internet only |
| `POST` or `DELETE /session` | Logs in or out |

## Put it on the internet

There, everyone has an account with their own progress, and each program that a user runs gets its own locked container: no network, no access to the server, and limits on time and memory. People sign up with their email address and prove that it is theirs with a code from an email. A forgotten password is replaced the same way.

You need three things:

1. **A domain**, such as `example.com`.
2. **An account at [resend.com](https://resend.com)**, which sends the emails. Add your domain there, copy the DNS records it shows to the company where you bought the domain, and create an API key that may only send. The free plan sends 100 emails a day.
3. **A new server** with Ubuntu 24.04 and at least 2 GB of memory. Never install this next to something else, because the runner controls Docker on the whole server.

When you create the server, paste this into the field for startup scripts (at DigitalOcean: **Additional Options**, then **Startup scripts**), with your own values. Only people who know the `SIGN_UP_CODE` can create an account. Leave it out to let everybody in.

```bash
#!/bin/bash
curl -fsSL https://raw.githubusercontent.com/Bhanuvikas1/DSA_PREP_2027/main/dsa-prep/deploy/setup.sh | SITE_ADDRESS=example.com RESEND_KEY=re_your_key SIGN_UP_CODE=choose-a-code bash
```

Then add a DNS record of type A for your domain with the IP address of the server. After about 15 minutes the site answers at `https://example.com`. The emails come from `hello@example.com`. Set `EMAIL_FROM` to use another address of the domain.

**Create your own account first.** The first account owns the site: it reads the messages and edits the About me page.

To try the site without a domain, leave out `SITE_ADDRESS` and `RESEND_KEY`. It then answers at `https://1-2-3-4.sslip.io`, with your server's IP address in place of `1-2-3-4`, and the emails with the codes are only written to the messages of the site (see below).

These commands are for the server, in `/opt/dsa-prep/dsa-prep/deploy`:

| Task | Command |
| --- | --- |
| Update the site to the newest version on GitHub | `bash setup.sh` |
| See whether everything runs | `docker compose ps` |
| Read the messages of the site | `docker compose logs --tail 50 site` |
| Change the address, the sign-up code or the email key | Edit `.env`, then `docker compose up -d` |

**Backups:** every night the server saves the database in `deploy/backups` and keeps the last 14 copies. They are on the same server, so also turn on the backups of your hosting company, or download a copy now and then. To load one:

```bash
gunzip -c backups/FILE.sql.gz | docker compose exec -T mysql sh -c 'mysql -u prep -p"$MYSQL_PASSWORD" dsa_prep'
```
