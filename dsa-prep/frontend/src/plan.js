// The 100-day plan and the rules for scores, revision and dates. No React in here.
// A plan day is known by its id, 1 to 100, which is its place in the recommended order. Saved progress uses the id.
// Its slot is its place in the user's own order, and decides the number and the date on screen. See schedule.js.
import basics from './content/basics.json';
import plan from './content/plan.json';
import lessons from './content/lessons.json';
import tips from './content/tips.json';
import { orderOf, slotsOf } from './schedule.js';

export { basics, lessons };
export const DAYS = plan.days;
export const QUESTIONS = plan.questions; // by the id of the topic day
export const LAST_DAY = 100;
const DAY_NUMBERS = Array.from({ length: LAST_DAY }, (_, i) => i + 1);

export const PATTERNS = {
  hash: 'Hashing and arrays', prefix: 'Prefix sums', twoptr: 'Two pointers', window: 'Sliding window',
  stack: 'Stacks and monotonic stacks', bsearch: 'Binary search', list: 'Linked lists',
  sort: 'Sorting and quickselect', tree: 'Trees and BSTs', trie: 'Tries', heap: 'Heaps',
  interval: 'Intervals', greedy: 'Greedy', backtrack: 'Backtracking', graph: 'Graph search',
  uf: 'Union-find', path: 'Shortest paths and MST', dp1: 'DP on one sequence',
  dp2: 'DP on grids, strings and states', bits: 'Bit manipulation', matrix: 'Matrix and range updates',
  math: 'Maths and number theory', string: 'String matching', design: 'Data structure design',
};

/** Short names for the title of a week. */
const SHORT = {
  hash: 'arrays', prefix: 'prefix sums', twoptr: 'two pointers', window: 'sliding window', stack: 'stacks',
  bsearch: 'binary search', list: 'linked lists', sort: 'sorting', tree: 'trees', trie: 'tries', heap: 'heaps',
  interval: 'intervals', greedy: 'greedy', backtrack: 'backtracking', graph: 'graphs', uf: 'union-find',
  path: 'shortest paths', dp1: 'dynamic programming', dp2: 'dynamic programming', bits: 'bits', matrix: 'matrix',
  math: 'maths', string: 'strings', design: 'structure design',
};

const listOf = (words) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`);

/** What a week is about, from the topics in it: "Arrays and prefix sums". */
function topicsOf(ids) {
  const names = [...new Set(ids.filter((id) => DAYS[id].k === 'study').map((id) => SHORT[DAYS[id].p]))];
  if (!names.length) return 'Final rehearsal';
  const text = listOf(names.length > 3 ? [...names.slice(0, 2), 'more'] : names);
  return text[0].toUpperCase() + text.slice(1);
}

/** The weeks of a plan, each with its number, title and the ids of its days. */
export function weeksOf(progress) {
  const order = orderOf(progress);
  return Array.from({ length: Math.ceil(LAST_DAY / 7) }, (_, i) => {
    const ids = order.slice(i * 7, i * 7 + 7);
    return { number: i + 1, title: topicsOf(ids), ids };
  });
}
export const weekOf = (progress, id) => weeksOf(progress)[Math.floor((slotOf(progress, id) - 1) / 7)];

export const slotOf = (progress, id) => slotsOf(progress)[id];
export const idAt = (progress, slot) => orderOf(progress)[slot - 1];
export const dayLink = (progress, id, tab) => `#/day/${slotOf(progress, id)}${tab ? `/${tab}` : ''}`;

const DIFFICULTY = { E: ['Easy', 12], M: ['Medium', 28], H: ['Hard', 45] };

/** Every problem by id: the LeetCode number, or n<id of its topic day> for a question written for this plan. */
export const PROBLEMS = {};
for (const day of DAY_NUMBERS) {
  const d = DAYS[day];
  [...d.pr, ...d.st].forEach((id, i) => {
    const [title, slug, level] = plan.problems[id];
    PROBLEMS[id] = {
      id: String(id), title: `${id}. ${title}`, url: `https://leetcode.com/problems/${slug}/`, day,
      difficulty: DIFFICULTY[level][0], minutes: DIFFICULTY[level][1], pattern: d.tags ? d.tags[i] : d.p,
      approach: basics[day]?.approach[id] ?? d.ap?.[id],
    };
  });
}
for (const [topicDay, q] of Object.entries(QUESTIONS)) {
  PROBLEMS['n' + topicDay] = {
    id: 'n' + topicDay, title: q.t, topic: Number(topicDay), difficulty: DIFFICULTY[q.d][0], minutes: q.m,
    pattern: DAYS[topicDay].p,
  };
}
const MAIN_PROBLEMS = Object.keys(PROBLEMS).filter((id) => PROBLEMS[id].topic || DAYS[PROBLEMS[id].day].pr.includes(Number(id)));

let asked = {};
/** Which new question belongs to which day: the topic comes first, and its question on the next study or mock day. */
function questionsOf(progress) {
  const order = orderOf(progress);
  if (asked.order === order) return asked;
  asked = { order, on: {}, from: {} };
  let waiting = null;
  for (const id of order) {
    const { k } = DAYS[id];
    if (waiting && (k === 'study' || (k === 'mock' && !order.slice(order.indexOf(id)).some((d) => DAYS[d].k === 'study')))) {
      asked.on[id] = waiting;
      asked.from[waiting] = id;
      waiting = null;
    }
    if (k === 'study') waiting = id;
  }
  return asked;
}
/** The topic day whose new question is asked on this day, if any. */
export const questionOn = (progress, id) => questionsOf(progress).on[id];
/** The day on which a problem is solved. */
export const dayOfProblem = (progress, id) => PROBLEMS[id].day ?? questionsOf(progress).from[PROBLEMS[id].topic];

// Dates are local calendar days.
export const parseDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const utcDay = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5;
export const daysBetween = (a, b) => utcDay(b) - utcDay(a);
export const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const dateOf = (progress, id) => addDays(parseDate(progress.startDate), slotOf(progress, id) - 1);
export const longDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const shortDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
export const dayMonth = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
/** The slot of today. Below 1 before the plan starts, and above 100 after it ends. */
export const rawToday = (progress) => daysBetween(parseDate(progress.startDate), new Date()) + 1;
/** The id of today's day. */
export const todayOf = (progress) => idAt(progress, Math.min(LAST_DAY, Math.max(1, rawToday(progress))));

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

/** An explanation counts once it says something. */
export const isExplained = (progress, id) => (progress.words[id]?.text ?? '').trim().length >= 40;

export function totals(progress) {
  const work = DAY_NUMBERS.filter((d) => DAYS[d].k !== 'rest');
  const isDone = (d) => Boolean(progress.days[d]?.done);
  return {
    studyDays: work.length,
    daysDone: work.filter(isDone).length,
    problems: MAIN_PROBLEMS.length,
    solved: MAIN_PROBLEMS.filter((id) => isSolved(progress, id)).length,
    explained: MAIN_PROBLEMS.filter((id) => isExplained(progress, id)).length,
  };
}

/** The tip for a day, as { title, text }. */
export const tipOf = (day) => tips[day - 1];

/** Problems solved in each pattern, in the order the plan teaches them. */
export const byPattern = (progress) => Object.entries(PATTERNS).map(([key, name]) => {
  const ids = MAIN_PROBLEMS.filter((id) => PROBLEMS[id].pattern === key);
  const day = orderOf(progress).find((d) => DAYS[d].k === 'study' && DAYS[d].p === key);
  return { key, name, day, total: ids.length, solved: ids.filter((id) => isSolved(progress, id)).length };
}).sort((a, b) => slotOf(progress, a.day) - slotOf(progress, b.day));

/** Problems solved at each difficulty. */
export const byDifficulty = (progress) => Object.values(DIFFICULTY).map(([name]) => {
  const ids = MAIN_PROBLEMS.filter((id) => PROBLEMS[id].difficulty === name);
  return { name, total: ids.length, solved: ids.filter((id) => isSolved(progress, id)).length };
});

/** Study days done in a row. Rest days are skipped, and today cannot break the current streak until it is over. */
export function streak(progress) {
  const today = rawToday(progress);
  let current = 0, best = 0, run = 0;
  for (const day of orderOf(progress)) {
    if (DAYS[day].k === 'rest') continue;
    const slot = slotOf(progress, day);
    const done = Boolean(progress.days[day]?.done);
    run = done ? run + 1 : 0;
    best = Math.max(best, run);
    if (slot < today || (slot === today && done)) current = run;
  }
  return { current, best };
}

/** The first days before today that are not done yet. */
export const missedDays = (progress) => orderOf(progress)
  .filter((d) => slotOf(progress, d) < rawToday(progress) && DAYS[d].k !== 'rest' && !progress.days[d]?.done);

/** How the two hours split up, as [minutes, label]. */
export function timeSplit(progress, day) {
  const d = DAYS[day];
  const topicDay = questionOn(progress, day);
  const q = topicDay ? QUESTIONS[topicDay].m : 0;
  const rest = (used) => Math.max(20, 115 - q - used);
  const first = q ? [[q, 'New question']] : [];
  const solve = d.pr.reduce((sum, id) => sum + PROBLEMS[id].minutes, 0);
  switch (d.k) {
    case 'study':
      return [...first, [rest(solve), 'Learn the concept'], [solve, 'Solve'], [5, 'Log']];
    case 'mock': {
      const review = q ? 20 : 25;
      const redo = 115 - review - d.min - q;
      return [...first, [d.min, d.contest ? 'Contest' : 'Timed set'], [review, 'Review it'], ...(redo > 0 ? [[redo, 'Redo weak ones']] : []), [5, 'Log']];
    }
    case 'weak': return [[20, 'Reread concepts'], [95, 'Solve'], [5, 'Log']];
    case 'light': return [[25, 'Templates'], [15, 'Warm-up'], [75, 'Stories'], [5, 'Log']];
    default: return [];
  }
}

/**
 * The to-do list of a day, in working order. `tab` is where the work happens.
 * An item with `problem` or `session` is done when that has a result. The others are ticked by name.
 * `taken` tells that the contest of the day was started.
 */
export function todoOf(progress, day) {
  const d = DAYS[day];
  const minutes = Object.fromEntries(timeSplit(progress, day).map(([m, label]) => [label, m]));
  const ticked = progress.tasks[day]?.done ?? [];
  const task = (name, title, tab, min) => ({ name, title, tab, minutes: min, done: ticked.includes(name) });
  const problem = (id, title, tab) => ({
    name: `p${id}`, title, tab, problem: String(id), minutes: PROBLEMS[id].minutes, done: Boolean(progress.problems[id]?.status), explained: isExplained(progress, id),
  });
  const topicDay = questionOn(progress, day);
  const question = topicDay ? [problem(`n${topicDay}`, `New question: ${QUESTIONS[topicDay].t}`, 'question')] : [];
  const solve = d.pr.map((id) => problem(id, `Solve ${PROBLEMS[id].title}`, 'problems'));
  const log = task('log', 'Write down what you learned', 'notes', 5);
  switch (d.k) {
    case 'study':
      return [...question, task('concept', `Read the concept: ${d.t}`, 'concept', minutes['Learn the concept']), ...solve, log];
    case 'mock':
      return [
        ...question,
        ...(d.contest ? [{ ...task('contest', `Take the contest: ${d.min} minutes, 3 problems`, 'problems', d.min), ...(progress.contests[d.contest] && { done: true, taken: true }) }] : []),
        ...d.pr.map((id, i) => ({
          ...problem(id, progress.problems[id]?.status ? `Timed set: ${PROBLEMS[id].title}` : `Timed set: unseen problem ${i + 1}`, 'problems'),
          minutes: d.min / d.pr.length,
        })),
        task('review', d.contest ? 'Explain the problems and read the solutions' : 'Compare with a strong solution', 'problems', minutes['Review it']),
        ...(minutes['Redo weak ones'] ? [task('redo', 'Redo your weakest problems', 'problems', minutes['Redo weak ones'])] : []), log,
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

/** The study day about `back` days before this one, for a short recall. */
export function earlierTopic(progress, id, back) {
  const order = orderOf(progress);
  for (let slot = slotOf(progress, id) - back; slot > 0; slot--) if (DAYS[order[slot - 1]].k === 'study') return order[slot - 1];
  return null;
}

// Changing the order
/** The first pattern should come before the second, because the second uses it. */
const NEEDS = {
  prefix: ['hash'], window: ['hash', 'twoptr'], trie: ['hash'], interval: ['sort'], greedy: ['sort'], backtrack: ['tree'],
  graph: ['tree'], uf: ['graph'], path: ['graph', 'heap'], dp1: ['tree'], dp2: ['dp1'], design: ['hash', 'bsearch'],
};
const DAY_NEEDS = { 92: ['prefix'], 86: ['list'] };

/** Sentences about topics that come before something they build on. */
export function orderWarnings(progress) {
  const order = orderOf(progress);
  const firstOf = {};
  const warnings = new Set();
  order.forEach((id, i) => {
    const d = DAYS[id];
    if (d.k !== 'study') return;
    for (const need of [...(NEEDS[d.p] ?? []), ...(DAY_NEEDS[id] ?? [])]) {
      if (!(need in firstOf)) warnings.add(`"${DAY_NEEDS[id] ? d.t : PATTERNS[d.p]}" uses "${PATTERNS[need]}", which comes later in your order.`);
    }
    const missing = order.slice(i + 1).find((later) => later < id && DAYS[later].k === 'study' && DAYS[later].p === d.p);
    if (missing) warnings.add(`"${d.t}" builds on "${DAYS[missing].t}", which comes later in your order.`);
    firstOf[d.p] ??= i;
  });
  return [...warnings];
}

/** The topics still ahead, as runs of days with the same pattern. Each is { key, name, ids }. */
export function blocksOf(progress, firstSlot) {
  const blocks = [];
  for (const id of orderOf(progress).slice(firstSlot - 1)) {
    if (DAYS[id].k !== 'study') continue;
    const { p } = DAYS[id];
    if (blocks[blocks.length - 1]?.p !== p) blocks.push({ p, name: PATTERNS[p], ids: [] });
    blocks[blocks.length - 1].ids.push(id);
  }
  return blocks.map((b) => ({ ...b, key: b.ids[0] }));
}

/** The order after the topics ahead are rearranged. System design, mocks and rest days keep their places. */
export function withBlocks(progress, firstSlot, blocks) {
  const ids = blocks.flatMap((b) => b.ids);
  return orderOf(progress).map((id, i) => (i >= firstSlot - 1 && DAYS[id].k === 'study' ? ids.shift() : id));
}
