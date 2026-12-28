// Which lessons are in the plan, and which one falls on which date. No React in here.
// A lesson is one of the 100 days of the full plan, known by its id. It takes about two hours.
// An order is a list of all 100 ids. The first ones, as many as fit into the user's time, are the plan. The others are extra lessons.
// `null` means the recommended order.
import { DAYS } from './content.js';

const ALL = Array.from({ length: 100 }, (_, i) => i + 1);
const LAST = [99, 100]; // the final contest and the light day always close the plan
const LESSON_MINUTES = 120;
const FEWEST = 10;

/** What to keep when there is not enough time for everything, the most important first. Each lesson comes after the ones it needs. */
export const PRIORITY = [
  1, 2, 8, 12, 23, 17, 6, 29, 36, 37, 7, 71, 58, 44, 53, 13, 14, 4, 47, 18, 9, 20, 30, 39, 61, 94, 72, 28, 27, 11,
  45, 3, 64, 33, 35, 59, 74, 34, 5, 54, 24, 15, 31, 42, 75, 41, 51, 82, 78, 38, 10, 63, 66, 48, 43, 56, 25, 73, 21, 57,
  60, 55, 50, 96, 19, 62, 79, 16, 22, 69, 32, 49, 46, 65, 70, 52, 80, 76, 26, 40, 77, 67, 87, 83, 85, 81, 95, 68, 84, 89,
  86, 90, 91, 88, 92, 97, 93, 98,
];

/** Lessons a day: 1 for two hours, 0.5 for one hour. */
export const paceOf = ({ dailyMinutes }) => dailyMinutes / LESSON_MINUTES;
/** How many lessons fit into a plan. */
export const lessonsIn = (plan) => Math.min(ALL.length, Math.max(FEWEST, Math.floor(plan.planDays * paceOf(plan))));
/** The first and the last day of a lesson, counted from 0 at the start of the plan. Several lessons can share a day. */
export const firstDayOf = (plan, slot) => Math.floor((slot - 1) / paceOf(plan));
export const lastDayOf = (plan, slot) => Math.ceil(slot / paceOf(plan)) - 1;
/** The first and the last lesson of a day. */
export const lessonsOn = (plan, day) => [Math.floor(day * paceOf(plan)) + 1, Math.ceil((day + 1) * paceOf(plan))];

/** The parts of the progress that make up the plan. */
export const planPart = ({ startDate, planDays, dailyMinutes, order }) => ({ startDate, planDays, dailyMinutes, order });

const weekdayOf = (startDate, slot) => {
  const [y, m, d] = startDate.split('-').map(Number);
  return new Date(y, m - 1, d + slot - 1).getDay();
};
const queueOf = (id) => (DAYS[id].kind === 'sd' ? 'saturday' : id % 7 === 0 ? 'sunday' : 'weekday');

/**
 * Puts the lessons on dates. `first` holds the ones that are already placed, and `ids` the others in the wanted order.
 * With one lesson a day, system design goes to Saturdays, mocks and rest days to Sundays, and topics to the days between.
 */
function arrange(plan, first, ids) {
  const waiting = ids.filter((id) => !LAST.includes(id) && !first.includes(id));
  const closing = LAST.filter((id) => ids.includes(id) && !first.includes(id));
  if (paceOf(plan) !== 1) return [...first, ...waiting, ...closing];
  const queues = { weekday: [], saturday: [], sunday: [] };
  for (const id of waiting) queues[queueOf(id)].push(id);
  const order = [...first];
  let topics = first.filter((id) => queueOf(id) === 'weekday').length;
  while (order.length < first.length + waiting.length) {
    const weekday = weekdayOf(plan.startDate, order.length + 1);
    // A plan that starts near a weekend begins with topics, because there is nothing to review yet.
    const wanted = weekday === 6 && topics >= 2 ? 'saturday' : weekday === 0 && topics >= 4 ? 'sunday' : 'weekday';
    const kind = [wanted, 'weekday', 'sunday', 'saturday'].find((k) => queues[k].length);
    if (kind === 'weekday') topics++;
    order.push(queues[kind].shift());
  }
  return [...order, ...closing];
}

const withExtras = (ids, extras = ALL) => [...ids, ...extras.filter((id) => !ids.includes(id))];

/** The `count` most important lessons besides those in `taken`, by id. The plan always ends with the last two. */
function choose(count, taken = []) {
  const last = LAST.filter((id) => !taken.includes(id));
  const others = PRIORITY.filter((id) => !taken.includes(id)).slice(0, Math.max(0, count - last.length));
  return [...others, ...last].sort((a, b) => a - b);
}

const recommended = new Map();
export function recommendedOrder(plan) {
  const key = `${plan.startDate} ${lessonsIn(plan)} ${paceOf(plan)}`;
  if (!recommended.has(key)) recommended.set(key, withExtras(arrange(plan, [], choose(lessonsIn(plan)))));
  return recommended.get(key);
}

/** All 100 ids: the lessons of the plan by date, then the extra ones. */
export const orderOf = (plan) => plan.order ?? recommendedOrder(plan);
export const lessonsOf = (plan) => orderOf(plan).slice(0, lessonsIn(plan));
export const extrasOf = (plan) => orderOf(plan).slice(lessonsIn(plan));

const slots = new WeakMap();
/** Lesson id -> its place in the order, counted from 1. */
export function slotsOf(plan) {
  const order = orderOf(plan);
  if (!slots.has(order)) slots.set(order, Object.fromEntries(order.map((id, i) => [id, i + 1])));
  return slots.get(order);
}

/** The plan with another order. The recommended one is saved as null, so that it keeps following the start date. */
export function planOf(plan, order) {
  const isOwn = order && order.some((id, i) => id !== recommendedOrder(plan)[i]);
  return { ...planPart(plan), order: isOwn ? order : null };
}

/** The plan in the recommended order. In a shorter plan, the finished lessons stay in it. */
export function recommendedPlan(plan, finished) {
  const first = finished.filter((id) => !LAST.includes(id));
  const isFull = lessonsIn(plan) === ALL.length;
  return planOf(plan, isFull || !first.length ? null : withExtras(arrange(plan, first, choose(lessonsIn(plan) - first.length, first))));
}

/** The plan with a new start date. The user's own order of topics is kept, and the weekends are placed again if they move. */
export function withStart(plan, startDate) {
  const next = { ...planPart(plan), startDate };
  if (!plan.order || weekdayOf(startDate, 1) === weekdayOf(plan.startDate, 1)) return next;
  return planOf(next, withExtras(arrange(next, [], lessonsOf(plan)), extrasOf(plan)));
}

const isoAfter = (date, days) => {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** A plan with the finished lessons first, so that the first of `others` falls on `date`. */
function continueOn(plan, date, finished, others) {
  const count = finished.length + others.length;
  const startDate = isoAfter(date, -Math.floor(finished.length / paceOf(plan)));
  const planDays = lessonsIn(plan) === count ? plan.planDays : Math.ceil(count / paceOf(plan));
  const next = { ...plan, startDate, planDays };
  return planOf(next, withExtras(arrange(next, finished, others), orderOf(plan)));
}

/** The plan that continues on `date` with the `finished` lessons behind it and all others after them. */
export function continueWith(plan, date, finished) {
  const first = finished.filter((id) => !LAST.includes(id));
  return continueOn(planPart(plan), date, first, lessonsOf(plan).filter((id) => !first.includes(id)));
}

/** A plan for the time the user has from `date` on: this many days with this many minutes. Finished lessons stay, and an own order is kept. */
export function planFor(plan, { days, dailyMinutes }, date, finished) {
  const first = finished.filter((id) => !LAST.includes(id));
  const wanted = { ...planPart(plan), planDays: days, dailyMinutes };
  const others = choose(Math.min(lessonsIn(wanted), ALL.length - first.length), first);
  if (plan.order) others.sort((a, b) => slotsOf(plan)[a] - slotsOf(plan)[b]);
  return continueOn(wanted, date, first, others);
}
