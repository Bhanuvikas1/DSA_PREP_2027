// The site guide: every feature of the site, in chapters. No React in here.
import { CONTEST_MINUTES, MAX_POINTS, OPEN_AT, POINTS_PER_PROBLEM } from './contests.js';
import { CARDS_A_DAY } from './drill.js';
import { dayLink, todayOf } from './plan.js';
import { BUCKETS } from './revision.js';

const FIRST_LESSON = 1; // the day whose lesson and problems the links open

/**
 * The chapters as { path, title, intro, features }. A feature is { id, title, text, steps, tip, href, link }.
 * Its picture is guide/<id>.webp, and `alt` says what the picture shows.
 */
export function chaptersOf(progress) {
  const today = dayLink(progress, todayOf(progress));
  const lesson = (tab) => dayLink(progress, FIRST_LESSON, tab);
  return [
    {
      path: 'day', title: 'Your day', intro: 'Set up your plan once under Settings. After that, the site tells you what to do each day.',
      features: [
        {
          id: 'home', title: 'Home', alt: 'Home with a greeting, the five stages, the solved problems, and a button for each part of the site',
          text: 'Home shows how far you are: the five stages of your plan, your solved problems, your streak, and the problems you solved last. Below that, a button opens each part of the site.',
          steps: ['Press the button at the top right to start with the lesson of today.', 'Or press one of the buttons to open something else. Coloured words show what waits for you there.', 'Click a problem under Recently solved to see your code and your explanation again.'],
          tip: 'The menu on the left lists the same pages. On a phone, it is at the bottom.', href: '#/', link: 'Open Home',
        },
        {
          id: 'search', title: 'Search', alt: 'The search with the word graph and its results',
          text: 'Find any lesson, problem, contest or page from everywhere on the site.',
          steps: ['Press Search at the top, or the / key.', 'Type a word such as graph, or the number of a LeetCode problem.', 'Click a result, or choose it with the arrow keys and press Enter.'],
          href: '#/', link: 'Open Home',
        },
        {
          id: 'todo', title: 'To-do list', alt: 'A list of four tasks with the minutes for each',
          text: 'Every lesson has a short list with the time each task needs. Together they take about two hours.',
          steps: ['Work from top to bottom. The next task is highlighted.', 'Click a task to open it. Tick the box when you are done.', 'At the end, press Mark today done.'],
          tip: 'Submitting a correct solution ticks its box for you.', href: today, link: 'See today\u2019s list',
        },
        {
          id: 'streak', title: 'Streak', alt: 'Nine days in a row, with the days of this week',
          text: 'Your streak counts the days in a row that you have marked as done. Rest days never break it.',
          steps: ['Mark each day as done.', 'Did you miss a day? Finish it later, and your streak is repaired.'], href: '#/', link: 'See your streak',
        },
        {
          id: 'catchup', title: 'Catching up', alt: 'A note that says that one day is missing',
          text: 'Life happens. When you miss a day, this card appears on Home.',
          steps: ['Follow the link to do the first missed day.', 'Or press Move unfinished days. The plan then continues from today and ends a little later.'], href: '#/', link: 'Open Home',
        },
        {
          id: 'tip', title: 'Tip of the day', alt: 'A tip with the title: say what each region holds',
          text: 'Home has a new tip about data structures and algorithms every day. It takes ten seconds to read.', steps: [], href: '#/', link: 'Read today\u2019s tip',
        },
        {
          id: 'days', title: 'All days', alt: 'The calendar with the weeks of the plan',
          text: 'The whole plan on one page. The squares show all days at once, and below them is the plan week by week. Finished days are filled, and today has a border.',
          steps: ['Click any day to open it. You may look ahead or go back.', 'Search for a topic or a problem, such as graph or 560.'], href: '#/days', link: 'See all days',
        },
      ],
    },
    {
      path: 'learn', title: 'Learn', intro: 'You don\u2019t need to know anything before you start. Every idea is explained from zero.',
      features: [
        {
          id: 'basics', title: 'Start here', alt: 'The page about boxes and lists',
          text: 'Are data structures and algorithms new to you? These ten short pages explain the basics, such as lists, loops and Big-O.',
          steps: ['Read them before day 1. They take about 30 minutes.', 'Answer the small question at the end of a page to check yourself.'], href: '#/start', link: 'Read the basics',
        },
        {
          id: 'concept', title: 'Concepts', alt: 'The first page of a lesson, with an everyday example',
          text: 'Every topic is a lesson of short pages. It starts with an example from everyday life. Then come the clues in a question, one example from a slow to a fast answer, the time and memory it needs, tips, and mistakes. The first lessons end with four new problems.',
          steps: ['Open a day and click Concept.', 'Read page by page. The last page, For the interview, can wait.', 'Then press I understand it, go to the problems.'],
          tip: 'The code is written in plain steps, so it fits every programming language. You can also make the text larger below the lesson.', href: lesson('concept/1'), link: 'Open a lesson',
        },
        {
          id: 'visual', title: 'Examples that move', alt: 'The code of a lesson with two marked lines, and an example with five numbers below it',
          text: 'Each lesson has a page that shows the idea at work, one step at a time.',
          steps: ['Press Next step and watch what changes.', 'Or press Play to let it run.'], href: lesson('concept/8'), link: 'Try one',
        },
        {
          id: 'design', title: 'System design', alt: 'A session with videos and an article',
          text: 'Interviews also ask how to build large systems, such as a chat app. You practise this in 14 sessions, one a week.',
          steps: ['Read the simple explanation.', 'Watch one video and read one article.', 'Answer the question on paper in 45 minutes.', 'Check your answer with the list, and give yourself a score.'], href: '#/design', link: 'See the sessions',
        },
        {
          id: 'notes', title: 'Notes', alt: 'A note about day 1',
          text: 'Every day has a page for your own notes. They are saved while you type.', steps: ['Open a day and click Notes.', 'Write what you learned, or where you got stuck.'], href: `${today}/notes`, link: 'Write a note',
        },
      ],
    },
    {
      path: 'solve', title: 'Solve', intro: 'You learn most when you try first. So the site asks for your idea before it shows ours.',
      features: [
        {
          id: 'explain', title: 'Explain your solution', alt: 'A problem with an explanation in the user\u2019s own words',
          text: 'In an interview you must explain your idea, not only write code. So you practise it with every problem.',
          steps: ['Read the problem on LeetCode.', 'Write your idea in the box, as you would say it to an interviewer.', 'Our approach then opens, and you can compare.'],
          tip: 'Are you stuck? Try for 20 minutes. Then press I\u2019m stuck, show it now.', href: lesson('problems/1'), link: 'Open a problem',
        },
        {
          id: 'editor', title: 'Code editor', alt: 'A Python program that passed all 11 tests',
          text: 'Write and test your code here, in Java, Python, C#, C or C++.',
          steps: ['The editor is next to the problem. Choose your language.', 'Press Run examples to try it on a few examples.', 'Press Submit to run all tests. This also saves your code.', 'When a test fails, open it to see the input and the right answer.'],
          tip: 'Under the results, you can also try your own input.', href: lesson('problems/1'), link: 'Write some code',
        },
        {
          id: 'question', title: 'New questions', alt: 'A question with its limits, next to the editor',
          text: 'After each lesson you get a question that was written for this site. It shows if you understood the idea, because you can\u2019t remember the answer.',
          steps: ['Open New question on the next study day.', 'Read it, and open a hint if you need one.', 'Solve it in the editor beside it.'], href: '#/days', link: 'Find one in the plan',
        },
        {
          id: 'answers', title: 'Solutions in every language', alt: 'A solution with a button for each language',
          text: 'The new questions and the contests have a full solution in Java, Python, C#, C, C++ and pseudocode.',
          steps: ['Explain your own solution first.', 'Open Solution and choose your language.'], href: '#/days', link: 'Choose a day',
        },
        {
          id: 'rate', title: 'Result and confidence', alt: 'The buttons for the result, and for a confidence from 1 to 5',
          text: 'After each problem, say how it went. This decides when you will see it again.',
          steps: ['Choose Solved, With hint or Stuck.', 'Rate your confidence. 1 means you could not start, and 5 means you could teach it.'], href: lesson('problems/1'), link: 'Rate a problem',
        },
        {
          id: 'drill', title: 'Guess the pattern', alt: 'A short problem with four possible patterns',
          text: `A game of five minutes. You read ${CARDS_A_DAY} short problems a day and only name the idea that solves them. You don\u2019t write code.`,
          steps: ['Look for the clue in the text.', 'Choose one of the four answers, and read why it is right.'], href: '#/drill', link: 'Play today\u2019s cards',
        },
      ],
    },
    {
      path: 'remember', title: 'Remember', intro: 'Everybody forgets. The site brings each problem back before you lose it.',
      features: [
        {
          id: 'revision', title: 'Revision', alt: 'The Revisit bucket with problems that are due',
          text: `Every problem that you rate goes into a bucket. Revisit is for confidence ${BUCKETS.revisit.rating}, and its problems return every ${BUCKETS.revisit.days} days. Confident is for ${BUCKETS.confident.rating}, and its problems return every ${BUCKETS.confident.days} days.`,
          steps: ['Open Due today.', 'Solve each problem again from an empty editor.', 'Rate it again. It can move to the other bucket.'], href: '#/revision', link: 'See what is due',
        },
        {
          id: 'strength', title: 'Pattern strength', alt: 'Bars with a percentage for each pattern',
          text: 'You see how strong you are in each pattern. Below 60% counts as weak.', steps: ['Look here to decide what to practise in a free hour.'], href: '#/revision', link: 'See your strength',
        },
        {
          id: 'mistakes', title: 'Mistake log', alt: 'Four mistakes, and the most common reasons',
          text: 'Most people make the same few mistakes again and again. The log shows you yours.',
          steps: ['Choose With hint or Stuck under a problem.', 'Choose a reason, and write one line about what you will do differently.', 'Read the log before a contest.'], href: '#/revision/mistakes', link: 'Open the log',
        },
        {
          id: 'solved', title: 'Solved problems', alt: 'An explanation next to two submitted programs',
          text: 'Everything you have solved, in one place: your explanation, and the code you submitted.',
          steps: ['Search by name or number, or choose a pattern.', 'Open a problem to read your approach and your code.'], href: '#/solved', link: 'See your solutions',
        },
      ],
    },
    {
      path: 'contests', title: 'Contests', intro: 'Contests feel like a real interview: new problems, a clock, and no help.',
      features: [
        {
          id: 'contests', title: 'All contests', alt: 'One contest that was taken, one that is open and several that are locked',
          text: 'There is one contest for each topic, four that mix topics, and a final one about everything.',
          steps: [`Finish at least ${OPEN_AT}% of a topic to open its contest.`, 'The bar shows how much is still missing.'],
          tip: 'Contests are extra. They never change your streak.', href: '#/contests', link: 'See the contests',
        },
        {
          id: 'contest', title: 'During a contest', alt: 'A running contest with 48 minutes left',
          text: `You get an easy, a medium and a hard problem, and ${CONTEST_MINUTES} minutes. You can take each contest only once.`,
          steps: ['Start when you have a quiet hour. The clock can\u2019t be stopped.', 'Submit as often as you like. Your best try counts.', 'The solutions open at the end.'], href: '#/contests', link: 'Choose a contest',
        },
        {
          id: 'interview', title: 'Interview practice', alt: 'A list of mixed questions with their levels, and the button for a random question',
          text: `Mixed questions from all topics, for the time before an interview. Nobody tells you the pattern, as in a real interview. The page opens when ${OPEN_AT}% of every topic is done.`,
          steps: ['Press Random question. You get one that you have not solved yet.', 'Find the pattern yourself, explain your idea, and write the code.', 'Are you stuck? Open a hint, or open Which patterns.'],
          tip: 'The patterns are hidden in the list, because they give away the idea. Tick Show patterns to see them.', href: '#/interview', link: 'Open interview practice',
        },
        {
          id: 'points', title: 'Points and progress', alt: 'A wheel with one slice for each pattern, and bars for easy, medium and hard',
          text: `Each problem of the plan that you solve gives ${POINTS_PER_PROBLEM} points. A contest gives up to ${MAX_POINTS.reduce((a, b) => a + b)}: ${MAX_POINTS.join(', ')} for its three problems.`,
          steps: ['See your points and your progress on Home.', 'Each slice of the wheel is a pattern, and it fills up while you solve its problems. Point at a slice, or tap it, to see its easy, medium and hard problems.'], tip: 'You also get some points for a contest problem when only a part of the tests pass.', href: '#/', link: 'See your points',
        },
      ],
    },
    {
      path: 'together', title: 'Study together', intro: 'It is easier to keep going with friends. A group is only for the people you invite.',
      features: [
        {
          id: 'group', title: 'Study groups', alt: 'Three members with their points, solved problems and streaks',
          text: 'Create a group with your friends, and see how far everyone has come.',
          steps: ['Open Study groups, and create a group.', 'Copy the link and send it to your friends.', 'They open it, choose a name, and are in.'],
          tip: 'The others see your results, but never your notes, code or email address. You can leave at any time.', href: '#/groups', link: 'See my groups',
        },
        {
          id: 'chat', title: 'Group chat', alt: 'A chat about a shared problem, with a few lines of code',
          text: 'Talk about problems and help each other. A shared problem shows who has solved it already.',
          steps: ['Write a message, or click Share a problem and search for one.', 'Click Add code to send a few lines of code.', 'You can also share a problem from its own page, with the link below it.'],
          tip: 'Is a message not okay? Click Report, and the owner of the site gets a copy.', href: '#/groups', link: 'Open a chat',
        },
      ],
    },
    {
      path: 'community', title: 'Community problems', intro: 'Users of this site write these problems, and the owner checks each one before you see it.',
      features: [
        {
          id: 'community', title: 'Solve community problems', alt: 'A list of problems with their level, topic and author',
          text: 'Here you find new questions from other learners. You solve them in the same editor as all the others.',
          steps: ['Open Community problems, and choose one. You can filter by topic and level.', 'Explain your idea, write your code, and submit it.', 'Rate how sure you are. The problem then comes back in your revision.'],
          tip: 'These problems are extra. They don\u2019t give points, and they never count as missed.', href: '#/community', link: 'See the problems',
        },
        {
          id: 'contribute', title: 'Add your own problem', alt: 'The form with the name of the function, its inputs and the test cases',
          text: 'Do you know a good question? Write it in your own words, and everyone can practise with it. Your name stands below it.',
          steps: ['Click Add a problem, and describe the question.', 'Name the function and its inputs, and add at least three test cases.', 'Write a solution that passes your tests, and send it.', 'The owner of the site approves it, or tells you what to change.'],
          tip: 'Under My problems you see if yours is still waiting.', href: '#/community/new', link: 'Add a problem',
        },
      ],
    },
    {
      path: 'yours', title: 'Make it yours', intro: 'Change the plan and the look so that they fit you.',
      features: [
        {
          id: 'time', title: 'A plan for your time', alt: 'The choices for days and hours, and the plan that comes out',
          text: 'Do you have 30 days, or only one hour a day? The site picks the most important lessons that fit into your time.',
          steps: ['Open Settings, and choose your days or the last day.', 'Choose how much time you have a day.', 'Look at the new plan on the side, and save it.'],
          tip: 'You can change it at any time. Finished lessons always stay.', href: '#/plan', link: 'Choose your time',
        },
        {
          id: 'order', title: 'Order of topics', alt: 'The list of topics, with buttons to move them',
          text: 'You can learn the topics in another order. Your results stay with each topic when it moves.',
          steps: ['Under Settings, press Change the order.', 'Drag a topic, or use Up and Down.', 'To swap two days, choose Single days.', 'Press Save this order. The site warns you when a topic needs another one first.'],
          tip: 'Go back to the recommended order at any time.', href: '#/plan/order', link: 'Change the order',
        },
        {
          id: 'scientists', title: 'The scientist of the month', alt: 'Twelve cards, one scientist for each month',
          text: 'The site gets a new colour every month. Each month is about one person whose ideas you use here.',
          steps: ['Read the short story on Home, or click the name below the colours in the menu.', 'At the end of each story, a button takes you to the lesson that uses the idea.'], href: '#/scientists', link: 'See all twelve',
        },
        {
          id: 'look', title: 'Colours and dark mode', alt: 'The site in dark green',
          text: 'Choose how the site looks. Dark is good for the evening, and Sepia is easy on the eyes.',
          steps: ['Choose a theme at the end of the menu on the left. On a phone, open You in the menu.', 'Click one of the four colours below it. The first one changes every month, and the others always stay the same.'], href: '#/', link: 'Open Home',
        },
        {
          id: 'profile', title: 'A profile you can share', alt: 'A public page with solved problems, points, a streak and a link to LeetCode',
          text: 'Show others how far you have come. Your page has your results here and a link to your LeetCode profile.',
          steps: ['Open My profile, and enter a name.', 'Paste the link to your LeetCode profile, if you have one.', 'Switch on Make my page public, save, and copy the link.'],
          tip: 'Nobody can see your page until you switch it on. It never shows your email address, notes or code.', href: '#/profile', link: 'Set up my profile',
        },
        {
          id: 'account', title: 'Your account and data', alt: 'The page with the login and the progress file',
          text: 'Your progress is saved in your account, so you can continue on any computer or phone.',
          steps: ['Download your progress as a file whenever you like.', 'You can also change your password here, or delete your account and all your data.', 'Do you want to start again? Click Reset progress, here or under You in the menu. A warning shows what is deleted before anything happens. You can take every contest again, and your old scores stay visible.'], href: '#/account', link: 'Open the page',
        },
        {
          id: 'report', title: 'Report a mistake or send feedback', alt: 'A form that asks what is wrong or unclear',
          text: 'Is something wrong or hard to understand? Tell us, and we will improve it.',
          steps: ['Under a lesson or a problem, click Report a mistake.', 'For everything else, open Feedback in the menu, under Help.'], href: '#/feedback', link: 'Send feedback',
        },
      ],
    },
  ];
}
