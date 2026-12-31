// The plan and the rules for scores, revision and dates. No React in here.
// A lesson, or plan day, is known by its id, 1 to 100, which is its place in the full plan. Saved progress uses the id.
// Its slot is its place in the user's own plan, and decides the number and the date on screen. See schedule.js.
import basics from '../content/basics.json';
import plan from '../content/plan.json';
import lessons from '../content/lessons.json';
import worked from '../content/worked.json'; // lessons that follow one question from start to end, by day
import tips from '../content/tips.json';
import { DAYS } from './content.js';
import { extrasOf, firstDayOf, lastDayOf, lessonsIn, lessonsOf, lessonsOn, orderOf, paceOf, slotsOf } from './schedule.js';

export { DAYS, basics, lessons, worked };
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
  const names = [...new Set(ids.filter((id) => DAYS[id].kind === 'study').map((id) => SHORT[DAYS[id].pattern]))];
  if (!names.length) return 'Final rehearsal';
  const text = listOf(names.length > 3 ? [...names.slice(0, 2), 'more'] : names);
  return text[0].toUpperCase() + text.slice(1);
}

/** The weeks of a plan, each with its number, title and the ids of the lessons that begin in it. */
export function weeksOf(progress) {
  const weeks = [];
  lessonsOf(progress).forEach((id, i) => {
    const week = Math.floor(firstDayOf(progress, i + 1) / 7);
    (weeks[week] ??= []).push(id);
  });
  return Array.from(weeks, (ids = [], i) => ({ number: i + 1, title: topicsOf(ids), ids }));
}
/** The week of a lesson, or undefined for an extra one. */
export const weekOf = (progress, id) => weeksOf(progress).find((week) => week.ids.includes(id));

/** Extra lessons did not fit into the time of the user. They have no date and are not missed. */
export const isExtra = (progress, id) => slotOf(progress, id) > lessonsIn(progress);
/** With one lesson a day, a lesson is called a day. */
export const unitOf = (progress) => (paceOf(progress) === 1 ? 'day' : 'lesson');
/** The name of the lesson at a slot, such as Day 5. */
export function slotName(progress, slot) {
  if (slot > lessonsIn(progress)) return `Extra lesson ${slot - lessonsIn(progress)}`;
  return `${unitOf(progress) === 'day' ? 'Day' : 'Lesson'} ${slot}`;
}
export const nameOfDay = (progress, id) => slotName(progress, slotOf(progress, id));

export const slotOf = (progress, id) => slotsOf(progress)[id];
export const idAt = (progress, slot) => orderOf(progress)[slot - 1];
export const dayLink = (progress, id, tab) => `#/day/${slotOf(progress, id)}${tab ? `/${tab}` : ''}`;

const DIFFICULTY = { E: ['Easy', 12], M: ['Medium', 28], H: ['Hard', 45] };

/** Every problem by id: the LeetCode number, or n<id of its topic day> for a question written for this plan. */
export const PROBLEMS = {};
for (const day of DAY_NUMBERS) {
  const d = DAYS[day];
  [...d.problems, ...d.extraProblems].forEach((id, i) => {
    const [title, slug, level] = plan.problems[id];
    PROBLEMS[id] = {
      id: String(id), title: `${id}. ${title}`, url: `https://leetcode.com/problems/${slug}/`, day,
      difficulty: DIFFICULTY[level][0], minutes: DIFFICULTY[level][1], pattern: d.patterns ? d.patterns[i] : d.pattern,
      approach: basics[day]?.approach[id] ?? d.approaches?.[id],
    };
  });
}
for (const [topicDay, q] of Object.entries(QUESTIONS)) {
  PROBLEMS['n' + topicDay] = {
    id: 'n' + topicDay, title: q.title, topic: Number(topicDay), difficulty: DIFFICULTY[q.difficulty][0], minutes: q.minutes,
    pattern: DAYS[topicDay].pattern,
  };
}
const MAIN_PROBLEMS = Object.keys(PROBLEMS).filter((id) => PROBLEMS[id].topic || DAYS[PROBLEMS[id].day].problems.includes(Number(id)));
const problemsIn = (progress) => MAIN_PROBLEMS.filter((id) => !isExtra(progress, PROBLEMS[id].topic ?? PROBLEMS[id].day));

let asked = {};
/** Which new question belongs to which day: the topic comes first, and its question on the next study or mock day. */
function questionsOf(progress) {
  const order = orderOf(progress);
  if (asked.order === order) return asked;
  asked = { order, on: {}, from: {} };
  let waiting = null;
  const place = (ids) => ids.forEach((id, i) => {
    const { kind } = DAYS[id];
    if (waiting && (kind === 'study' || (kind === 'mock' && !ids.slice(i).some((d) => DAYS[d].kind === 'study')))) {
      asked.on[id] = waiting;
      asked.from[waiting] = id;
      waiting = null;
    }
    if (kind === 'study') waiting = id;
  });
  place(lessonsOf(progress));
  place(extrasOf(progress));
  if (waiting) { // no lesson follows, so the question comes on the day of the topic itself
    asked.on[waiting] ??= waiting;
    asked.from[waiting] = waiting;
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
/** The date on which a lesson begins, or null for an extra lesson. */
export const dateOf = (progress, id) => (!id || isExtra(progress, id) ? null : addDays(parseDate(progress.startDate), firstDayOf(progress, slotOf(progress, id))));
/** The last date of the plan. */
export const endOf = (progress) => addDays(parseDate(progress.startDate), lastDayOf(progress, lessonsIn(progress)));
const NO_DATE = 'any time';
export const longDate = (d) => d?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) ?? NO_DATE;
export const shortDate = (d) => d?.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) ?? NO_DATE;
export const dayMonth = (d) => d?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) ?? NO_DATE;
/** Days since the start of the plan. Negative before it starts. */
export const daysSinceStart = (progress) => daysBetween(parseDate(progress.startDate), new Date());
/** The slot of the first lesson of today. Below 1 before the plan starts, and above its last slot after it ends. */
export const rawToday = (progress) => lessonsOn(progress, daysSinceStart(progress))[0];
export const hasEnded = (progress) => rawToday(progress) > lessonsIn(progress);

/** The ids of today's lessons: one or more, and the first or the last lesson when the plan has not started or is over. */
export function lessonsToday(progress) {
  const inPlan = (slot) => Math.min(lessonsIn(progress), Math.max(1, slot));
  const [first, last] = lessonsOn(progress, Math.max(0, daysSinceStart(progress))).map(inPlan);
  return orderOf(progress).slice(first - 1, last);
}
/** The id of the lesson to work on today: the first one that is not finished. */
export function todayOf(progress) {
  const ids = lessonsToday(progress);
  return ids.find((id) => DAYS[id].kind !== 'rest' && !progress.days[id]?.done) ?? ids[ids.length - 1];
}

// Scores and revision
export const isRated = (r) => Boolean(r && (r.status || r.confidence));
const GUESS = { solved: 3, hint: 2, stuck: 1 };
/** 1 to 5. Without a rating it is guessed from the result. */
export const confidenceOf = (r) => r.confidence ?? GUESS[r.status];
const FACTOR = { solved: 1, hint: 0.8, stuck: 0.5 };
/** 0 to 100, or null when the problem has no rating. */
export function scoreOf(r) {
  if (!isRated(r)) return null;
  return Math.round((confidenceOf(r) / 5) * (FACTOR[r.status] ?? 1) * 100);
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

/** The change to save when a result or confidence button is pressed. A new day counts as another revision. */
export function rate(current, change) {
  const again = isRated(current) && daysBetween(new Date(current.ratedAt), new Date()) > 0;
  return { ...change, ratedAt: Date.now(), reps: current.reps + (again ? 1 : 0) };
}

const isSolved = (progress, id) => ['solved', 'hint'].includes(progress.problems[id]?.status);

/** An explanation counts once it says something. */
export const isExplained = (progress, id) => (progress.words[id]?.text ?? '').trim().length >= 40;

export function totals(progress) {
  const work = lessonsOf(progress).filter((d) => DAYS[d].kind !== 'rest');
  const problems = problemsIn(progress);
  const isDone = (d) => Boolean(progress.days[d]?.done);
  return {
    studyDays: work.length,
    daysDone: work.filter(isDone).length,
    problems: problems.length,
    solved: problems.filter((id) => isSolved(progress, id)).length,
    explained: problems.filter((id) => isExplained(progress, id)).length,
  };
}

/** The tip for a day, as { title, text }. */
export const tipOf = (day) => tips[day - 1];

/** How many of these problems are solved at each difficulty, as { name, total, solved }. */
const levelsOf = (progress, ids) => Object.values(DIFFICULTY).map(([name]) => {
  const own = ids.filter((id) => PROBLEMS[id].difficulty === name);
  return { name, total: own.length, solved: own.filter((id) => isSolved(progress, id)).length };
});

/** Problems solved in each pattern, in the order the plan teaches them. */
export const byPattern = (progress) => Object.entries(PATTERNS).map(([key, name]) => {
  const ids = problemsIn(progress).filter((id) => PROBLEMS[id].pattern === key);
  const day = orderOf(progress).find((d) => DAYS[d].kind === 'study' && DAYS[d].pattern === key);
  return { key, name, day, total: ids.length, solved: ids.filter((id) => isSolved(progress, id)).length, levels: levelsOf(progress, ids) };
}).filter((p) => p.total).sort((a, b) => slotOf(progress, a.day) - slotOf(progress, b.day));

/** Problems solved at each difficulty. */
export const byDifficulty = (progress) => levelsOf(progress, problemsIn(progress));

/** Lessons done in a row. Rest days are skipped, and today cannot break the current streak until it is over. */
export function streak(progress) {
  const [today, lastToday] = lessonsOn(progress, daysSinceStart(progress));
  let current = 0, best = 0, run = 0;
  for (const day of lessonsOf(progress)) {
    if (DAYS[day].kind === 'rest') continue;
    const slot = slotOf(progress, day);
    const done = Boolean(progress.days[day]?.done);
    if (!done && today < lastToday && slot >= today && slot <= lastToday) continue; // another lesson of today can already be done
    run = done ? run + 1 : 0;
    best = Math.max(best, run);
    if (slot < today || (slot <= lastToday && done)) current = run;
  }
  return { current, best };
}

/** The first days before today that are not done yet. */
export const missedDays = (progress) => lessonsOf(progress)
  .filter((d) => slotOf(progress, d) < rawToday(progress) && DAYS[d].kind !== 'rest' && !progress.days[d]?.done);

/** What stays when the plan changes: the lessons that are done, and the rest days that have passed. */
export const finishedLessons = (progress) => orderOf(progress)
  .filter((id) => progress.days[id]?.done || (DAYS[id].kind === 'rest' && slotOf(progress, id) < rawToday(progress)));
/** The date from which unfinished lessons can continue: tomorrow once today is done, and the start date before the plan begins. */
export function nextFreeDate(progress) {
  if (daysSinceStart(progress) < 0) return parseDate(progress.startDate);
  return addDays(new Date(), progress.days[todayOf(progress)]?.done ? 1 : 0);
}

/** The date of the next unfinished lesson. After a break that the user planned, it is later than the next free date. */
export function continueDate(progress) {
  const free = nextFreeDate(progress);
  const done = new Set(finishedLessons(progress));
  const next = dateOf(progress, lessonsOf(progress).find((id) => !done.has(id)));
  return next && next > free ? next : free;
}

/** How the two hours of a lesson split up, as [minutes, label]. */
export function timeSplit(progress, day) {
  const d = DAYS[day];
  const topicDay = questionOn(progress, day);
  const q = topicDay ? QUESTIONS[topicDay].minutes : 0;
  const rest = (used) => Math.max(20, 115 - q - used);
  const first = q ? [[q, 'New question']] : [];
  const solve = d.problems.reduce((sum, id) => sum + PROBLEMS[id].minutes, 0);
  switch (d.kind) {
    case 'study':
      return [...first, [rest(solve), 'Learn the concept'], [solve, 'Solve'], [5, 'Log']];
    case 'mock': {
      const review = q ? 20 : 25;
      const redo = 115 - review - d.minutes - q;
      return [...first, [d.minutes, d.contest ? 'Contest' : 'Timed set'], [review, 'Review it'], ...(redo > 0 ? [[redo, 'Redo weak ones']] : []), [5, 'Log']];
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
  const question = topicDay ? [problem(`n${topicDay}`, `New question: ${QUESTIONS[topicDay].title}`, 'question')] : [];
  const solve = d.problems.map((id) => problem(id, `Solve ${PROBLEMS[id].title}`, 'problems'));
  const log = task('log', 'Write down what you learned', 'notes', 5);
  switch (d.kind) {
    case 'study':
      return [...question, task('concept', `Read the concept: ${d.title}`, 'concept', minutes['Learn the concept']), ...solve, log];
    case 'mock':
      return [
        ...question,
        ...(d.contest ? [{ ...task('contest', `Take the contest: ${d.minutes} minutes, 3 problems`, 'problems', d.minutes), ...(progress.contests[d.contest] && { done: true, taken: true }) }] : []),
        ...d.problems.map((id, i) => ({
          ...problem(id, progress.problems[id]?.status ? `Timed set: ${PROBLEMS[id].title}` : `Timed set: unseen problem ${i + 1}`, 'problems'),
          minutes: d.minutes / d.problems.length,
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
  for (let slot = slotOf(progress, id) - back; slot > 0; slot--) if (DAYS[order[slot - 1]].kind === 'study') return order[slot - 1];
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
  const order = lessonsOf(progress);
  const patterns = new Set(order.map((id) => DAYS[id].pattern));
  const firstOf = {};
  const warnings = new Set();
  order.forEach((id, i) => {
    const d = DAYS[id];
    if (d.kind !== 'study') return;
    for (const need of [...(NEEDS[d.pattern] ?? []), ...(DAY_NEEDS[id] ?? [])]) {
      if (!(need in firstOf) && patterns.has(need)) warnings.add(`"${DAY_NEEDS[id] ? d.title : PATTERNS[d.pattern]}" uses "${PATTERNS[need]}", which comes later in your order.`);
    }
    const missing = order.slice(i + 1).find((later) => later < id && DAYS[later].kind === 'study' && DAYS[later].pattern === d.pattern);
    if (missing) warnings.add(`"${d.title}" builds on "${DAYS[missing].title}", which comes later in your order.`);
    firstOf[d.pattern] ??= i;
  });
  return [...warnings];
}

/** The topics still ahead, as runs of days with the same pattern. Each is { key, name, ids }. */
export function blocksOf(progress, firstSlot) {
  const blocks = [];
  for (const id of lessonsOf(progress).slice(firstSlot - 1)) {
    if (DAYS[id].kind !== 'study') continue;
    const { pattern: p } = DAYS[id];
    if (blocks[blocks.length - 1]?.p !== p) blocks.push({ p, name: PATTERNS[p], ids: [] });
    blocks[blocks.length - 1].ids.push(id);
  }
  return blocks.map((b) => ({ ...b, key: b.ids[0] }));
}

/** The order after the topics ahead are rearranged. System design, mocks and rest days keep their places. */
export function withBlocks(progress, firstSlot, blocks) {
  const ids = blocks.flatMap((b) => b.ids);
  return orderOf(progress).map((id, i) => (i >= firstSlot - 1 && i < lessonsIn(progress) && DAYS[id].kind === 'study' ? ids.shift() : id));
}
