// The rules for contests, points, the mistake log and the pattern drill. No React in here.
import {
  DAYS, PATTERNS, PROBLEMS, QUESTIONS, dayLink, dayOfProblem, daysBetween, rawToday, slotOf,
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

/** Saved results and plan.json use the number, so the order of this list must stay. `days` are the ids of the days that end with this contest, and
 * `modules` the ids of the study days that it is about. */
export const CONTESTS = [
  ...TOPICS.map((key) => ({
    key, name: PATTERNS[key], topics: [key],
    days: DAY_IDS.filter((id) => DAYS[id].k === 'study' && DAYS[id].p === key && !LATE_DAYS.includes(id)),
  })),
  ...MIXED.map(([key, name, topics], i) => ({
    key, name, topics, mixed: true, days: [DAY_IDS.find((id) => DAYS[id].contest === TOPICS.length + i + 1)],
  })),
].map((c, i, all) => ({
  ...c, number: i + 1,
  modules: c.key === 'final' ? DAY_IDS.filter((id) => DAYS[id].k === 'study')
    : c.mixed ? c.topics.flatMap((key) => all[TOPICS.indexOf(key)].days) : c.days,
}));

export const contestOf = (key) => CONTESTS.find((c) => c.key === key);
export const contestLink = (c, tab) => `#/contest/${c.number}${tab ? `/${tab}` : ''}`;
/** The id under which the words, mistakes and code of a contest problem are saved. */
export const contestProblem = (c, i) => `c${c.number}-${i + 1}`;

const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);

/** Where the only attempt stands: new, running or over. It ends when it is finished or when its time is over. */
export function attemptOf(progress, contest, now = Date.now()) {
  const saved = progress.contests[contest.number];
  if (!saved) return { phase: 'new' };
  const end = saved.startedAt + CONTEST_MINUTES * 60000;
  return { ...saved, phase: !saved.finishedAt && now < end ? 'running' : 'over', end, score: sum(saved.points) };
}

/** The slot of the last day before a contest. */
export const contestSlot = (progress, c) => Math.max(...c.days.map((id) => slotOf(progress, id)));

export const OPEN_AT = 80; // percent of the modules

/**
 * What a contest asks you to finish first, as one entry per study day: { id, done, total }.
 * A day has a module for its concept, one for each problem and one for its new question.
 */
export const modulesOf = (progress, c) => c.modules.map((id) => {
  const isDone = (day) => Boolean(progress.days[day]?.done); // a day marked done counts as a whole
  const isRated = (problem) => Boolean(progress.problems[problem]?.status);
  const parts = [
    isDone(id) || itemOf(progress, 'tasks', id).done.includes('concept'),
    ...DAYS[id].pr.map((problem) => isDone(id) || isRated(problem)),
    ...(QUESTIONS[id] ? [isDone(dayOfProblem(progress, `n${id}`)) || isRated(`n${id}`)] : []),
  ];
  return { id, done: parts.filter(Boolean).length, total: parts.length };
});

/** The share of finished modules, as { done, total, percent }. A contest opens at OPEN_AT percent. */
export function readiness(progress, c) {
  const days = modulesOf(progress, c);
  const done = sum(days.map((d) => d.done)), total = sum(days.map((d) => d.total));
  return { done, total, percent: Math.floor((done / total) * 100), missing: Math.max(0, Math.ceil((total * OPEN_AT) / 100) - done) };
}

/** running, open, over or locked */
export function contestPhase(progress, c) {
  const { phase } = attemptOf(progress, c);
  return phase !== 'new' ? phase : readiness(progress, c).percent >= OPEN_AT ? 'open' : 'locked';
}

export const contestsInOrder = (progress) => [...CONTESTS].sort((a, b) => contestSlot(progress, a) - contestSlot(progress, b) || a.number - b.number);

/** Points for a run: all of them if every test passed, otherwise up to half by the share of passed tests. */
export const pointsFor = (index, passed, total) => (passed === total ? MAX_POINTS[index] : Math.floor((MAX_POINTS[index] / 2) * (passed / total)));

/** The points after a run. A lower result never replaces a better one. */
export const withPoints = (points, index, now) => points.map((p, i) => (i === index ? Math.max(p, now) : p));

export function pointsOf(progress) {
  const contests = sum(Object.values(progress.contests).map((c) => sum(c.points)));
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
