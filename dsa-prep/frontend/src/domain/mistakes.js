// The mistake log: why the user got stuck. No React in here.
import { itemOf } from '../state/progress.js';
import { aboutProblem, isKnownProblem } from './problems.js';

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

/** All mistakes, newest first. */
export const mistakesOf = (progress) => Object.entries(progress.mistakes)
  .filter(([id, m]) => (m.cause || m.text.trim()) && isKnownProblem(id))
  .map(([id, m]) => ({ id, ...m, ...aboutProblem(progress, id) }))
  .sort((a, b) => b.at - a.at);

/** The causes by how often they happened, as { cause, name, count }. */
export function commonCauses(progress) {
  const list = mistakesOf(progress);
  return Object.entries(CAUSES)
    .map(([cause, name]) => ({ cause, name, count: list.filter((m) => m.cause === cause).length }))
    .filter((c) => c.count).sort((a, b) => b.count - a.count);
}

export const mistakeOf = (progress, id) => itemOf(progress, 'mistakes', id);
