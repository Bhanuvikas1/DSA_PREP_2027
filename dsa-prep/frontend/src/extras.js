// The rules for contests, points, the mistake log and the pattern drill. No React in here.
import {
  DAYS, PATTERNS, PROBLEMS, dayLink, dayOfProblem, daysBetween, rawToday, slotOf,
} from './plan.js';
import { itemOf } from './progress.js';

// Contests

export const CONTEST_MINUTES = 70;
export const MAX_POINTS = [20, 30, 50]; // the easy, the medium and the hard problem
export const POINTS_PER_PROBLEM = 10;

const TOPICS = Object.keys(PATTERNS);
const MIXED = [
  ['mix1', 'Mixed contest 1', ['hash', 'prefix', 'twoptr', 'window']],
  ['mix2', 'Mixed contest 2', ['stack', 'bsearch', 'list', 'sort', 'tree', 'trie', 'heap']],
  ['mix3', 'Mixed contest 3', ['interval', 'greedy', 'backtrack', 'graph', 'uf', 'path', 'dp1']],
  ['mix4', 'Mixed contest 4', ['dp2', 'bits', 'matrix', 'math', 'string', 'design']],
  ['final', 'The final contest', TOPICS],
];
const DAY_IDS = Object.keys(DAYS).map(Number);
/** These days return to a pattern much later, with a harder topic. Its contest does not wait for them. */
const LATE_DAYS = [86, 92, 93];

/** Saved results and plan.json use the number, so the order of this list must stay. `days` are the ids of the days a contest waits for. */
export const CONTESTS = [
  ...TOPICS.map((key) => ({
    key, name: PATTERNS[key], topics: [key],
    days: DAY_IDS.filter((id) => DAYS[id].k === 'study' && DAYS[id].p === key && !LATE_DAYS.includes(id)),
  })),
  ...MIXED.map(([key, name, topics], i) => ({
    key, name, topics, mixed: true, days: [DAY_IDS.find((id) => DAYS[id].contest === TOPICS.length + i + 1)],
  })),
].map((c, i) => ({ ...c, number: i + 1 }));

export const contestOf = (key) => CONTESTS.find((c) => c.key === key);
export const contestLink = (c, tab) => `#/contest/${c.number}${tab ? `/${tab}` : ''}`;
/** The id under which the words, mistakes and code of a contest problem are saved. */
export const contestProblem = (c, i) => `c${c.number}-${i + 1}`;

const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);

/** Where the latest attempt stands. An attempt ends when it is finished or when its time is over. */
export function attemptOf(progress, contest, now = Date.now()) {
  const saved = progress.contests[contest.number];
  if (!saved) return { phase: 'new', best: 0 };
  const end = saved.startedAt + CONTEST_MINUTES * 60000;
  const running = !saved.finishedAt && now < end;
  return { ...saved, phase: running ? 'running' : 'over', end, score: sum(saved.points) };
}

/** The slot of the last day a contest waits for. */
export const contestSlot = (progress, c) => Math.max(...c.days.map((id) => slotOf(progress, id)));

/** A topic contest opens when all its days are done, and a mixed one on its day. */
const isOpen = (progress, c) => (c.mixed ? contestSlot(progress, c) <= rawToday(progress) : c.days.every((id) => progress.days[id]?.done));

/** running, waiting, over or later */
export function contestPhase(progress, c) {
  const { phase } = attemptOf(progress, c);
  return phase !== 'new' ? phase : isOpen(progress, c) ? 'waiting' : 'later';
}

export const contestsInOrder = (progress) => [...CONTESTS].sort((a, b) => contestSlot(progress, a) - contestSlot(progress, b) || a.number - b.number);

/** Topics of a mixed contest that come later in the user's own order. */
export const notYetLearned = (progress, c) => (!c.mixed ? [] : c.topics.filter(
  (key) => contestSlot(progress, contestOf(key)) > contestSlot(progress, c),
));

/** Points for a run: all of them if every test passed, otherwise up to half by the share of passed tests. */
export const pointsFor = (index, passed, total) => (passed === total ? MAX_POINTS[index] : Math.floor((MAX_POINTS[index] / 2) * (passed / total)));

/** The contest after a run or at its end. A lower result never replaces a better one. */
export function withPoints(saved, index, points) {
  const all = saved.points.map((p, i) => (i === index ? Math.max(p, points) : p));
  return { points: all, best: Math.max(saved.best, sum(all)) };
}

export function pointsOf(progress) {
  const contests = sum(Object.values(progress.contests).map((c) => c.best));
  const solved = Object.entries(progress.problems).filter(([id, r]) => PROBLEMS[id] && ['solved', 'hint'].includes(r.status)).length;
  return { total: contests + solved * POINTS_PER_PROBLEM, contests, problems: solved * POINTS_PER_PROBLEM };
}

// Mistakes

export const CAUSES = {
  pattern: 'I did not see the pattern',
  forgot: 'I forgot how the pattern works',
  edge: 'I missed an edge case',
  bounds: 'A loop or an index was off by one',
  slow: 'My solution was too slow',
  bug: 'The idea was right, but the code was wrong',
  misread: 'I misread the question',
  time: 'I ran out of time',
};

const contestPart = (id) => /^c(\d+)-(\d)$/.exec(id);

/** The name, patterns and link of a problem of any kind. */
export function aboutProblem(progress, id) {
  const part = contestPart(id);
  if (part) {
    const contest = CONTESTS[part[1] - 1];
    return { title: `${contest.mixed ? contest.name : `${contest.name} contest`}, problem ${part[2]}`, topics: contest.topics, href: contestLink(contest, part[2]) };
  }
  const p = PROBLEMS[id];
  return { title: p.title, topics: [p.pattern], href: dayLink(progress, dayOfProblem(progress, id), p.topic ? 'question' : 'problems') };
}

/** All mistakes, newest first. */
export const mistakesOf = (progress) => Object.entries(progress.mistakes)
  .filter(([id, m]) => (m.cause || m.text.trim()) && (contestPart(id) || PROBLEMS[id]))
  .map(([id, m]) => ({ id, ...m, ...aboutProblem(progress, id) }))
  .sort((a, b) => b.at - a.at);

/** The causes by how often they happened, as { cause, name, count }. */
export function commonCauses(progress) {
  const list = mistakesOf(progress);
  return Object.entries(CAUSES)
    .map(([cause, name]) => ({ cause, name, count: list.filter((m) => m.cause === cause).length }))
    .filter((c) => c.count).sort((a, b) => b.count - a.count);
}

// Pattern drill

export const CARDS_A_DAY = 5;
const isToday = (time) => daysBetween(new Date(time), new Date()) === 0;
/** The ids of the cards answered today, in the order of the answers. */
export const answeredToday = (progress) => Object.keys(progress.cards)
  .filter((id) => isToday(progress.cards[id].at)).sort((a, b) => progress.cards[a].at - progress.cards[b].at);

/** The patterns learned so far, in the user's order. At the start of the plan, the first four. */
export function learnedPatterns(progress) {
  const firstSlot = (key) => Math.min(...contestOf(key).days.map((id) => slotOf(progress, id)));
  const inOrder = [...TOPICS].sort((a, b) => firstSlot(a) - firstSlot(b));
  const today = rawToday(progress);
  return inOrder.filter((key, i) => i < 4 || firstSlot(key) <= today);
}

export const mistakeOf = (progress, id) => itemOf(progress, 'mistakes', id);
