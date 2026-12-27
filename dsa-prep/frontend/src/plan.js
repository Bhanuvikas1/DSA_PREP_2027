// The 90-day plan and the rules for scores, revision and dates. No React in here.
import plan from './content/plan.json';
import lessons from './content/lessons.json';

export { lessons };
export const DAYS = plan.days;
export const QUESTIONS = plan.questions; // by topic day; `ask` is the day it is asked on
export const LAST_DAY = 90;
export const DAY_NUMBERS = Array.from({ length: LAST_DAY }, (_, i) => i + 1);

export const PATTERNS = {
  hash: 'Hashing and arrays', prefix: 'Prefix sums', twoptr: 'Two pointers', window: 'Sliding window',
  stack: 'Stacks and monotonic stacks', bsearch: 'Binary search', list: 'Linked lists',
  sort: 'Sorting and quickselect', tree: 'Trees and BSTs', trie: 'Tries', heap: 'Heaps',
  interval: 'Intervals', greedy: 'Greedy', backtrack: 'Backtracking', graph: 'Graph search',
  uf: 'Union-find', path: 'Shortest paths and MST', dp1: 'DP on one sequence',
  dp2: 'DP on grids, strings and states', bits: 'Bit manipulation', matrix: 'Matrix and range updates',
};

const RED = ['#e6261f', '#fff'], BLUE = ['#0a5cff', '#fff'], GREEN = ['#00a05a', '#111'],
  YELLOW = ['#ffb400', '#111'], PURPLE = ['#9a4fd0', '#fff'];
export const WEEKS = [
  ['Restart, hashing, prefix sums', RED], ['Two pointers, sliding window', RED], ['Windows, stacks', RED],
  ['Deques, binary search', BLUE], ['Linked lists, sorting', BLUE], ['Trees', GREEN],
  ['Tries, heaps, intervals', GREEN], ['Intervals, greedy, backtracking', YELLOW], ['Backtracking, graphs', YELLOW],
  ['Union-find, shortest paths', YELLOW], ['DP: one sequence, grids, strings', PURPLE],
  ['DP: knapsack, states, intervals', PURPLE], ['Mocks and final polish', PURPLE],
].map(([title, [color, text]], i) => ({
  title, style: { '--c': color, '--t': text }, days: DAY_NUMBERS.slice(i * 7, i * 7 + 7),
}));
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
/** Below 1 before the plan starts, and above 90 after it ends. */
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

export function totals(progress) {
  const work = DAY_NUMBERS.filter((d) => DAYS[d].k !== 'rest');
  const isDone = (d) => Boolean(progress.days[d]?.done);
  return {
    studyDays: work.length,
    daysDone: work.filter(isDone).length,
    problems: MAIN_PROBLEMS.length,
    solved: MAIN_PROBLEMS.filter((id) => ['solved', 'hint'].includes(progress.problems[id]?.status)).length,
    behind: work.filter((d) => d < rawToday(progress) && !isDone(d)).length,
  };
}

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

export const sessionOf = (day) => Math.ceil(day / 7);
export const dayOfSession = (session) => session * 7 - 1;
