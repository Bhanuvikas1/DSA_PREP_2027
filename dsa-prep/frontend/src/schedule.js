// Which plan day falls on which date. No React in here.
// An order is a list of all 100 day ids, one for each date. `null` means the recommended order.
const DAY_COUNT = 100;
const LAST = [99, 100]; // the final mock and the light day always close the plan

// In the recommended order, day 1 is a Monday, so the id tells what kind of place a day needs.
const kindOf = (id) => (id % 7 === 6 ? 'saturday' : id % 7 === 0 ? 'sunday' : 'weekday');

const weekdayOf = (startDate, slot) => {
  const [y, m, d] = startDate.split('-').map(Number);
  return new Date(y, m - 1, d + slot - 1).getDay();
};

/**
 * Puts days on dates. System design goes to Saturdays, mocks and rest days to Sundays, and topics to the days between.
 * `first` holds the days that are already placed, and `ids` the others in the wanted order.
 */
function arrange(startDate, first, ids) {
  const queues = { weekday: [], saturday: [], sunday: [] };
  for (const id of ids) if (!LAST.includes(id) && !first.includes(id)) queues[kindOf(id)].push(id);
  const order = [...first];
  let topics = first.filter((id) => kindOf(id) === 'weekday').length;
  while (order.length < DAY_COUNT - LAST.length) {
    const weekday = weekdayOf(startDate, order.length + 1);
    // A plan that starts near a weekend begins with topics, because there is nothing to review yet.
    const wanted = weekday === 6 && topics >= 2 ? 'saturday' : weekday === 0 && topics >= 4 ? 'sunday' : 'weekday';
    const kind = [wanted, 'weekday', 'sunday', 'saturday'].find((k) => queues[k].length);
    if (kind === 'weekday') topics++;
    order.push(queues[kind].shift());
  }
  return [...order, ...LAST];
}

const ALL = Array.from({ length: DAY_COUNT }, (_, i) => i + 1);
const recommended = new Map();
export function recommendedOrder(startDate) {
  if (!recommended.has(startDate)) recommended.set(startDate, arrange(startDate, [], ALL));
  return recommended.get(startDate);
}

export const orderOf = ({ startDate, order }) => order ?? recommendedOrder(startDate);

const slots = new WeakMap();
/** Day id -> its place in the order, counted from 1. */
export function slotsOf(progress) {
  const order = orderOf(progress);
  if (!slots.has(order)) slots.set(order, Object.fromEntries(order.map((id, i) => [id, i + 1])));
  return slots.get(order);
}

/** Saves the recommended order as null, so that it keeps following the start date. */
export const planOf = (startDate, order) => ({
  startDate, order: order && order.some((id, i) => id !== recommendedOrder(startDate)[i]) ? order : null,
});

/** The plan with a new start date. The user's own order of topics is kept, and the weekends are placed again if they move. */
export function withStart(progress, startDate) {
  if (!progress.order) return { startDate, order: null };
  const sameWeekday = weekdayOf(startDate, 1) === weekdayOf(progress.startDate, 1);
  return planOf(startDate, sameWeekday ? progress.order : arrange(startDate, [], progress.order));
}

/** The plan that continues at `startDate` with the days in `finished` first and all others after them. */
export const continueWith = (progress, startDate, finished) => (
  planOf(startDate, arrange(startDate, finished.filter((id) => !LAST.includes(id)), orderOf(progress)))
);
