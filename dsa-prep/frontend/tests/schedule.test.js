import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DAYS, dateOf, endOf, isExtra, isoOf, lessonsToday, missedDays, orderWarnings, rawToday, streak, todayOf, totals } from '../src/domain/plan.js';
import { PRIORITY, continueWith, extrasOf, lessonsIn, lessonsOf, planFor, planOf, recommendedPlan, withStart } from '../src/domain/schedule.js';
import { CONTESTS, modulesOf } from '../src/domain/contests.js';

const MONDAY = '2027-01-04';
const plan = (planDays, dailyMinutes, rest) => ({ startDate: MONDAY, planDays, dailyMinutes, order: null, days: {}, problems: {}, words: {}, tasks: {}, contests: {}, ...rest });
const finish = (progress, ids) => ({ ...progress, days: Object.fromEntries(ids.map((id) => [id, { done: true }])) });
const at = (day) => vi.setSystemTime(new Date(2027, 0, 4 + day, 12)); // counted from the start

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it('ranks every lesson but the last two once', () => {
  expect([...PRIORITY].sort((a, b) => a - b)).toEqual(Array.from({ length: 98 }, (_, i) => i + 1));
});

describe.each([[30, 60, 15], [30, 120, 30], [60, 60, 30], [60, 120, 60], [45, 90, 33], [30, 240, 60], [100, 120, 100], [200, 30, 50], [14, 30, 10]])('%i days with %i minutes', (days, minutes, count) => {
  const p = plan(days, minutes);

  it('holds as many lessons as fit, and ends with the last two', () => {
    expect(lessonsIn(p)).toBe(count);
    expect(lessonsOf(p).slice(-2)).toEqual([99, 100]);
    expect([...lessonsOf(p), ...extrasOf(p)].sort((a, b) => a - b)).toEqual(Array.from({ length: 100 }, (_, i) => i + 1));
  });

  it('has no lesson before one that it needs', () => expect(orderWarnings(p)).toEqual([]));

  it('gives every date of the plan a lesson, in order', () => {
    const seen = [];
    for (let day = 0; day < Math.min(days, 120); day++) {
      at(day);
      seen.push(...lessonsToday(p));
    }
    expect([...new Set(seen)]).toEqual(lessonsOf(p).slice(0, new Set(seen).size));
    if (days <= 100 && minutes >= 60) expect(new Set(seen).size).toBe(count);
  });
});

it('spreads one lesson over two days with an hour a day', () => {
  const p = plan(60, 60);
  const [first, second] = lessonsOf(p);
  at(1);
  expect(todayOf(p)).toBe(first);
  expect(missedDays(p)).toEqual([]);
  at(2);
  expect(todayOf(p)).toBe(second);
  expect(missedDays(p)).toEqual([first]);
  expect(isoOf(dateOf(p, second))).toBe('2027-01-06');
  expect(isoOf(endOf(p))).toBe('2027-03-04');
});

it('puts two lessons on one day with four hours a day', () => {
  const p = plan(30, 240);
  const ids = lessonsOf(p);
  at(1);
  expect(lessonsToday(p)).toEqual(ids.slice(2, 4));
  expect(todayOf(finish(p, ids.slice(0, 3)))).toBe(ids[3]);
  expect(streak(finish(p, ids.slice(0, 2))).current).toBe(2);
  expect(streak(finish(p, [ids[0], ids[1], ids[3]])).current).toBe(3);
});

it('counts only what is in the plan', () => {
  const p = plan(30, 120);
  const all = totals(plan(100, 120)), some = totals(p);
  expect(some.studyDays).toBeLessThan(31);
  expect(some.problems).toBeLessThan(all.problems / 2);
  const [extra] = extrasOf(p);
  expect(isExtra(p, extra)).toBe(true);
  expect(dateOf(p, extra)).toBeNull();
  for (const contest of CONTESTS) expect(modulesOf(p, contest).length).toBeGreaterThan(0);
});

describe('changing the plan', () => {
  it.each([[30, 60], [45, 90], [60, 120], [20, 180], [40, 240]])('keeps finished lessons and continues today: %i days, %i minutes', (days, dailyMinutes) => {
    const before = plan(100, 120);
    const done = lessonsOf(before).slice(0, 7);
    at(9);
    const after = { ...finish(before, done), ...planFor(before, { days, dailyMinutes }, new Date(), done) };
    expect(lessonsOf(after).slice(0, 7)).toEqual(done);
    expect(missedDays(after)).toEqual([]);
    expect(done).not.toContain(todayOf(after));
    expect(rawToday(after)).toBeLessThanOrEqual(8);
    const left = (endOf(after) - new Date(2027, 0, 13)) / 864e5 + 1;
    expect(Math.abs(left - Math.min(days, Math.ceil(93 / (dailyMinutes / 120))))).toBeLessThanOrEqual(1);
  });

  it('keeps the order of the user', () => {
    const p = plan(100, 120);
    const own = [...lessonsOf(p)];
    [own[0], own[7]] = [own[7], own[0]];
    const next = planFor({ ...p, ...planOf(p, own) }, { days: 50, dailyMinutes: 60 }, new Date(2027, 0, 4), []);
    const ids = lessonsOf(next).filter((id) => DAYS[id].kind === 'study');
    expect(ids.indexOf(own[0])).toBeLessThan(ids.indexOf(own[7]));
  });

  it('moves unfinished lessons without losing one', () => {
    const p = plan(30, 60);
    const moved = continueWith(p, new Date(2027, 1, 1), lessonsOf(p).slice(0, 3));
    expect([...lessonsOf(moved)].sort()).toEqual([...lessonsOf(p)].sort());
  });

  it('keeps a shorter plan when the start moves', () => {
    const p = plan(30, 120);
    expect(lessonsIn({ ...p, ...withStart(p, '2027-01-09') })).toBe(30);
  });

  it('keeps finished lessons when a short plan goes back to the recommended order', () => {
    const plan = { startDate: '2027-01-04', planDays: 30, dailyMinutes: 60, order: null };
    const finished = [97, 1, 2]; // 97 is not in the recommended short plan
    const next = recommendedPlan(plan, finished);
    expect(lessonsOf(next).slice(0, 3)).toEqual(finished);
    expect(lessonsOf(next)).toHaveLength(lessonsIn(plan));
    expect([...next.order].sort((a, b) => a - b)).toEqual(Array.from({ length: 100 }, (_, n) => n + 1));
    expect(recommendedPlan(plan, []).order).toBeNull();
  });
});
