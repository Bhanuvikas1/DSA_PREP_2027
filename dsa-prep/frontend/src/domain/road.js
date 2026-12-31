// The road through the plan, for the top of Home: a greeting and five stages. No React in here.
import { DAYS, PATTERNS, dateOf, dayLink, slotOf, todayOf } from './plan.js';
import { lessonsOf } from './schedule.js';

const STAGES = 5;

export function greetingAt(hour) {
  if (hour >= 5 && hour < 12) return 'Good morning';
  return hour >= 12 && hour < 17 ? 'Good afternoon' : 'Good evening';
}

/**
 * The plan in equal stages, as { number, patterns, total, done, isCurrent, ends, href }. `patterns` are the names of what a stage
 * teaches, in order. Rest days don't count. `href` opens its first unfinished lesson.
 */
export function stagesOf(progress) {
  const lessons = lessonsOf(progress);
  const today = slotOf(progress, todayOf(progress));
  return Array.from({ length: STAGES }, (_, i) => {
    const [from, to] = [i, i + 1].map((n) => Math.round((n * lessons.length) / STAGES));
    const ids = lessons.slice(from, to);
    const work = ids.filter((id) => DAYS[id].kind !== 'rest');
    const isDone = (id) => Boolean(progress.days[id]?.done);
    return {
      number: i + 1,
      patterns: [...new Set(ids.filter((id) => DAYS[id].kind === 'study').map((id) => PATTERNS[DAYS[id].pattern]))],
      total: work.length,
      done: work.filter(isDone).length,
      isCurrent: today > from && today <= to,
      ends: dateOf(progress, ids.at(-1)),
      href: dayLink(progress, work.find((id) => !isDone(id)) ?? ids[0]),
    };
  });
}
