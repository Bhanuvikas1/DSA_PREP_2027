// The solved problems, with everything the user wrote for them. No React in here.
import { itemOf } from '../state/progress.js';
import { aboutProblem, isKnownProblem } from './problems.js';

/** Solved here, solved on LeetCode and marked so, or accepted by our tests. The latest come first. */
export function solvedProblems(progress) {
  const ids = new Set([...Object.keys(progress.problems), ...Object.keys(progress.submissions)]);
  return [...ids].filter(isKnownProblem).map((id) => {
    const result = itemOf(progress, 'problems', id);
    const { accepted, lastAt } = itemOf(progress, 'submissions', id);
    return { id, ...aboutProblem(progress, id), isSolved: accepted > 0 || ['solved', 'hint'].includes(result.status), at: Math.max(result.ratedAt, lastAt) };
  }).filter((p) => p.isSolved).sort((a, b) => b.at - a.at);
}

/** The programs in the editors of a problem as { language, code }. For a contest the id of a draft also holds its start. */
export const draftsOf = (progress, id) => Object.entries(progress.code)
  .filter(([key, draft]) => key.split('.')[0] === id && draft.text.trim())
  .map(([key, draft]) => ({ language: key.split('.').pop(), code: draft.text }));

export const solvedLink = (id) => `#/solved/${id}`;
