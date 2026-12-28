// Which problems come back, and when. No React in here.
import { addDays, confidenceOf, daysBetween, isRated } from './plan.js';
import { isKnownProblem } from './problems.js';

/** A problem is in one of two buckets by its confidence, and comes back after that many days, again and again. */
export const BUCKETS = {
  revisit: { name: 'Revisit', days: 3, rating: '3 or less' },
  confident: { name: 'Confident', days: 10, rating: '4 or 5' },
};
const HIGHEST_TO_REVISIT = 3;

/** revisit or confident, or null without a rating. */
export const bucketOf = (result) => (!isRated(result) ? null : confidenceOf(result) <= HIGHEST_TO_REVISIT ? 'revisit' : 'confident');
export const dueDate = (result) => addDays(new Date(result.ratedAt), BUCKETS[bucketOf(result)].days);
/** Below 1 when it is due. */
export const daysUntilDue = (result, now = new Date()) => daysBetween(now, dueDate(result));

/** The rated problems as { id, bucket, daysLeft }, the most urgent first. */
export const revisionList = (progress, now = new Date()) => Object.entries(progress.problems)
  .filter(([id, result]) => isKnownProblem(id) && isRated(result))
  .map(([id, result]) => ({ id, bucket: bucketOf(result), daysLeft: daysUntilDue(result, now) }))
  .sort((a, b) => a.daysLeft - b.daysLeft);

export const dueProblems = (progress) => revisionList(progress).filter((r) => r.daysLeft < 1).map((r) => r.id);
