// The page with their results that a user can share. No React in here.
import { attemptOf, contestsInOrder, pointsOf } from './contests.js';
import { byDifficulty, byPattern, streak, totals } from './plan.js';

/** A user name that LeetCode allows, taken from the name itself or from a pasted link. Returns null when it is neither. */
export function leetcodeName(text) {
  const name = text.trim().replace(/^(https?:\/\/)?(www\.)?leetcode\.(com|cn)\/(u\/|profile\/)?/i, '').replace(/[/?#].*$/, '');
  return /^[\w.-]{0,40}$/.test(name) ? name : null;
}
export const leetcodeLink = (name) => `https://leetcode.com/u/${encodeURIComponent(name)}/`;

/** Turns what someone types into the form of an address: "Sam Lee" becomes sam-lee. */
export const handleFrom = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 20).replace(/^-|-$/g, '');

export const profilePath = (handle) => `#/u/${handle}`;

const each = (ids, value) => Object.fromEntries(ids.map((id) => [id, value]));

/** The results on a public page, worked out with the same rules as on Home. */
export function resultsOf({ startDate, planDays, dailyMinutes, order, finishedDays, solvedProblems, contestPoints }) {
  const progress = {
    startDate, planDays, dailyMinutes, order, words: {}, tasks: {},
    days: each(finishedDays, { done: true }),
    problems: each(solvedProblems, { status: 'solved' }),
    contests: Object.fromEntries(Object.entries(contestPoints).map(([number, points]) => [number, { startedAt: 0, finishedAt: 1, points }])),
  };
  const patterns = byPattern(progress);
  return {
    ...totals(progress),
    points: pointsOf(progress).total,
    longestStreak: streak(progress).best, // the current one would depend on the time zone of the reader
    levels: byDifficulty(progress),
    allPatterns: patterns,
    patterns: patterns.filter((p) => p.solved),
    finishedPatterns: patterns.filter((p) => p.solved === p.total).length,
    contests: contestsInOrder(progress).filter((c) => contestPoints[c.number]).map((c) => ({ name: c.name, score: attemptOf(progress, c).score })),
  };
}
