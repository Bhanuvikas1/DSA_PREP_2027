// The choices for the time a user has, and what a plan holds. No React in here.
import { DAYS, PATTERNS } from './plan.js';
import { extrasOf, lessonsOf } from './schedule.js';

export const DAY_CHOICES = [30, 60, 100];
export const MINUTE_CHOICES = [30, 60, 90, 120, 180, 240];

export const hoursText = (minutes) => (minutes < 60 ? `${minutes} minutes` : minutes === 60 ? '1 hour' : `${minutes / 60} hours`);

const patternsIn = (ids) => new Set(ids.filter((id) => DAYS[id].kind === 'study').map((id) => DAYS[id].pattern));

/** What is in a plan: the number of lessons of each kind, the patterns it teaches, and the ones it leaves out. */
export function contentsOf(plan) {
  const ids = lessonsOf(plan);
  const count = (...kinds) => ids.filter((id) => kinds.includes(DAYS[id].kind)).length;
  const taught = patternsIn(ids);
  return {
    lessons: ids.length, topics: count('study'), design: count('sd'), mocks: count('mock', 'weak', 'light'), rest: count('rest'),
    taught: [...taught].map((key) => PATTERNS[key]),
    leftOut: [...patternsIn(extrasOf(plan))].filter((key) => !taught.has(key)).map((key) => PATTERNS[key]),
  };
}
