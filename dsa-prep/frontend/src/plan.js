// The 100-day plan and the rules for scores, revision and dates. No React in here.
import plan from './content/plan.json';
import lessons from './content/lessons.json';
import tips from './content/tips.json';

export { lessons };
export const DAYS = plan.days;
export const QUESTIONS = plan.questions; // by topic day; `ask` is the day it is asked on
export const LAST_DAY = 100;
export const DAY_NUMBERS = Array.from({ length: LAST_DAY }, (_, i) => i + 1);

export const PATTERNS = {
  hash: 'Hashing and arrays', prefix: 'Prefix sums', twoptr: 'Two pointers', window: 'Sliding window',
  stack: 'Stacks and monotonic stacks', bsearch: 'Binary search', list: 'Linked lists',
  sort: 'Sorting and quickselect', tree: 'Trees and BSTs', trie: 'Tries', heap: 'Heaps',
  interval: 'Intervals', greedy: 'Greedy', backtrack: 'Backtracking', graph: 'Graph search',
  uf: 'Union-find', path: 'Shortest paths and MST', dp1: 'DP on one sequence',
  dp2: 'DP on grids, strings and states', bits: 'Bit manipulation', matrix: 'Matrix and range updates',
  math: 'Maths and number theory', string: 'String matching', design: 'Data structure design',
};

export const WEEKS = [
  'Restart, hashing, prefix sums', 'Two pointers, sliding window', 'Windows, stacks', 'Deques, binary search',
  'Linked lists, sorting', 'Trees', 'Tries, heaps, intervals', 'Intervals, greedy, backtracking', 'Backtracking, graphs',
  'Union-find, shortest paths', 'DP: one sequence, grids, strings', 'DP: knapsack, states, intervals',
  'Matrix, maths, strings, design', 'Fenwick trees, bridges, mocks', 'Final rehearsal',
].map((title, i) => ({ title, days: DAY_NUMBERS.slice(i * 7, i * 7 + 7) }));
export const weekOf = (day) => WEEKS[Math.ceil(day / 7) - 1];

const DIFFICULTY = { E: ['Easy', 12], M: ['Medium', 28], H: ['Hard', 45] };

/** Every problem by id: the LeetCode number, or n<topic day> for a question written for this plan. */
export const PROBLEMS = {};
for (const day of DAY_NUMBERS) {
  const d = DAYS[day];
  [...d.pr, ...d.st].forEach((id, i) => {
    const [title, slug, level] = plan.problems[id];
    PROBLEMS[id] = {
      id: String(id), title: `${id}. ${title}`, url: `https://leetcode.com/problems/${slug}/`, day,
      difficulty: DIFFICULTY[level][0], minutes: DIFFICULTY[level][1], pattern: d.tags ? d.tags[i] : d.p,
      approach: lessons[day]?.ap[id] ?? d.ap?.[id],
    };
  });
}
/** Day a new question is asked on -> the topic day it belongs to. */
export const QUESTION_ON = {};
for (const [topicDay, q] of Object.entries(QUESTIONS)) {
  QUESTION_ON[q.ask] = Number(topicDay);
  PROBLEMS['n' + topicDay] = {
    id: 'n' + topicDay, title: q.t, day: q.ask, difficulty: DIFFICULTY[q.d][0], minutes: q.m,
    pattern: DAYS[topicDay].p,
  };
}
const MAIN_PROBLEMS = Object.keys(PROBLEMS).filter((id) => id[0] === 'n' || DAYS[PROBLEMS[id].day].pr.includes(Number(id)));

// Dates are local calendar days.
export const parseDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const utcDay = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5;
const daysBetween = (a, b) => utcDay(b) - utcDay(a);
export const dateOf = (progress, day) => addDays(parseDate(progress.startDate), day - 1);
export const longDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const shortDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
/** Below 1 before the plan starts, and above 100 after it ends. */
export const rawToday = (progress) => daysBetween(parseDate(progress.startDate), new Date()) + 1;
export const todayOf = (progress) => Math.min(LAST_DAY, Math.max(1, rawToday(progress)));

// Scores and revision
const isRated = (r) => Boolean(r && (r.status || r.confidence));
const GUESS = { solved: 3, hint: 2, stuck: 1 };
const FACTOR = { solved: 1, hint: 0.8, stuck: 0.5 };
/** 0 to 100, or null when the problem has no rating. */
export function scoreOf(r) {
  if (!isRated(r)) return null;
  return Math.round(((r.confidence ?? GUESS[r.status]) / 5) * (FACTOR[r.status] ?? 1) * 100);
}

export function patternStrength(progress) {
  return Object.entries(PATTERNS).map(([key, name]) => {
    const ids = Object.keys(PROBLEMS).filter((id) => PROBLEMS[id].pattern === key);
    const scores = ids.map((id) => scoreOf(progress.problems[id])).filter((s) => s !== null);
    const score = scores.length ? Math.round(scores.reduce((a, b) => a + b) / scores.length) : null;
    return { key, name, ids, score, rated: scores.length };
  }).sort((a, b) => (a.score === null) - (b.score === null) || a.score - b.score);
}

/** The two weakest patterns, each with the two problems that need the most work. */
export function weakest(progress) {
  const score = (id) => scoreOf(progress.problems[id]) ?? 55;
  return patternStrength(progress).filter((p) => p.score !== null).slice(0, 2)
    .map((p) => ({ ...p, ids: [...p.ids].sort((a, b) => score(a) - score(b)).slice(0, 2) }));
}

const WAIT_DAYS = [0, 2, 3, 7, 16, 30]; // by confidence
function dueDate(r) {
  const wait = WAIT_DAYS[r.confidence ?? GUESS[r.status]] * 1.5 ** Math.min(r.reps, 6);
  return addDays(new Date(r.ratedAt), Math.round(Math.min(45, wait)));
}
export function dueProblems(progress) {
  const now = new Date();
  return Object.entries(progress.problems)
    .filter(([id, r]) => PROBLEMS[id] && isRated(r) && daysBetween(dueDate(r), now) >= 0)
    .sort(([, a], [, b]) => dueDate(a) - dueDate(b))
    .map(([id]) => id);
}

/** The change to save when a result or confidence button is pressed. A new day counts as another revision. */
export function rate(current, change) {
  const again = isRated(current) && daysBetween(new Date(current.ratedAt), new Date()) > 0;
  return { ...change, ratedAt: Date.now(), reps: current.reps + (again ? 1 : 0) };
}

const isSolved = (progress, id) => ['solved', 'hint'].includes(progress.problems[id]?.status);

export function totals(progress) {
  const work = DAY_NUMBERS.filter((d) => DAYS[d].k !== 'rest');
  const isDone = (d) => Boolean(progress.days[d]?.done);
  return {
    studyDays: work.length,
    daysDone: work.filter(isDone).length,
    problems: MAIN_PROBLEMS.length,
    solved: MAIN_PROBLEMS.filter((id) => isSolved(progress, id)).length,
    behind: work.filter((d) => d < rawToday(progress) && !isDone(d)).length,
  };
}

/** The tip for a day, as { title, text }. */
export const tipOf = (day) => tips[day - 1];

/** Problems solved in each pattern, in the order the plan teaches them. */
export const byPattern = (progress) => Object.entries(PATTERNS).map(([key, name]) => {
  const ids = MAIN_PROBLEMS.filter((id) => PROBLEMS[id].pattern === key);
  const day = DAY_NUMBERS.find((d) => DAYS[d].p === key);
  return { key, name, day, total: ids.length, solved: ids.filter((id) => isSolved(progress, id)).length };
}).sort((a, b) => a.day - b.day);

/** Problems solved at each difficulty. */
export const byDifficulty = (progress) => Object.values(DIFFICULTY).map(([name]) => {
  const ids = MAIN_PROBLEMS.filter((id) => PROBLEMS[id].difficulty === name);
  return { name, total: ids.length, solved: ids.filter((id) => isSolved(progress, id)).length };
});

/** Study days done in a row. Rest days are skipped, and today cannot break the current streak until it is over. */
export function streak(progress) {
  const today = rawToday(progress);
  let current = 0, best = 0, run = 0;
  for (const day of DAY_NUMBERS) {
    if (DAYS[day].k === 'rest') continue;
    const done = Boolean(progress.days[day]?.done);
    run = done ? run + 1 : 0;
    best = Math.max(best, run);
    if (day < today || (day === today && done)) current = run;
  }
  return { current, best };
}

/** The first days before today that are not done yet. */
export const missedDays = (progress) => DAY_NUMBERS
  .filter((d) => d < rawToday(progress) && DAYS[d].k !== 'rest' && !progress.days[d]?.done);

/** How the two hours split up, as [minutes, label]. */
export function timeSplit(day) {
  const d = DAYS[day];
  const topicDay = QUESTION_ON[day];
  const q = topicDay ? QUESTIONS[topicDay].m : 0;
  const first = q ? [[q, 'New question']] : [];
  const solve = d.pr.reduce((sum, id) => sum + PROBLEMS[id].minutes, 0);
  switch (d.k) {
    case 'study':
      return [...first, [115 - q - solve, day === 1 ? 'Java refresh and concept' : 'Learn the concept'], [solve, 'Solve'], [5, 'Log']];
    case 'mock': {
      const review = q ? 20 : 25;
      return [...first, [d.min, 'Timed set'], [review, 'Review it'], [115 - review - d.min - q, 'Redo weak ones'], [5, 'Log']];
    }
    case 'weak': return [[20, 'Reread concepts'], [95, 'Solve'], [5, 'Log']];
    case 'light': return [[25, 'Templates'], [15, 'Warm-up'], [75, 'Stories'], [5, 'Log']];
    default: return [];
  }
}

/**
 * The to-do list of a day, in working order. `tab` is where the work happens.
 * An item with `problem` or `session` is done when that has a result. The others are ticked by name.
 */
export function todoOf(progress, day) {
  const d = DAYS[day];
  const minutes = Object.fromEntries(timeSplit(day).map(([m, label]) => [label, m]));
  const ticked = progress.tasks[day]?.done ?? [];
  const task = (name, title, tab, min) => ({ name, title, tab, minutes: min, done: ticked.includes(name) });
  const problem = (id, title, tab) => ({
    name: `p${id}`, title, tab, problem: String(id), minutes: PROBLEMS[id].minutes, done: Boolean(progress.problems[id]?.status),
  });
  const topicDay = QUESTION_ON[day];
  const question = topicDay ? [problem(`n${topicDay}`, `New question: ${QUESTIONS[topicDay].t}`, 'question')] : [];
  const solve = d.pr.map((id) => problem(id, `Solve ${PROBLEMS[id].title}`, 'problems'));
  const log = task('log', 'Write down what you learned', 'notes', 5);
  switch (d.k) {
    case 'study':
      return [...question, task('concept', `Read the concept: ${d.t}`, 'concept', minutes['Learn the concept'] ?? minutes['Java refresh and concept']), ...solve, log];
    case 'mock':
      return [
        ...question,
        ...d.pr.map((id, i) => ({
          ...problem(id, progress.problems[id]?.status ? `Timed set: ${PROBLEMS[id].title}` : `Timed set: unseen problem ${i + 1}`, 'problems'),
          minutes: d.min / d.pr.length,
        })),
        task('review', 'Compare with a strong solution', 'problems', minutes['Review it']),
        task('redo', 'Redo your weakest problems', 'problems', minutes['Redo weak ones']), log,
      ];
    case 'weak':
      return [task('reread', 'Reread your two weakest concepts', 'problems', 20), task('weak', 'Solve their problems again', 'problems', 95), log];
    case 'light':
      return [task('templates', 'Write the templates from memory', 'problems', 25), ...solve, task('stories', 'Prepare your six stories', 'problems', 75), log];
    case 'sd': {
      const session = sessionOf(day);
      return [{
        name: 'session', title: `System design session ${session}`, tab: 'session', session, minutes: 120,
        done: (progress.design[session]?.status ?? 'not_started') !== 'not_started',
      }];
    }
    default: return [];
  }
}

export const sessionOf = (day) => Math.ceil(day / 7);
export const dayOfSession = (session) => session * 7 - 1;
