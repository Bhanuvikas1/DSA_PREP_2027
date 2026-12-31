import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { continueDate, isoOf } from '../src/domain/plan.js';
import { continueWith } from '../src/domain/schedule.js';

const done = (...ids) => Object.fromEntries(ids.map((id) => [id, { done: true }]));
const progress = { startDate: '2027-01-04', planDays: 100, dailyMinutes: 120, order: null, problems: {}, days: done(1, 2, 3) };

describe('the date on which a plan continues', () => {
  beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2027, 0, 6, 12)); });
  afterEach(() => vi.useRealTimers());

  it('is tomorrow when today is done', () => expect(isoOf(continueDate(progress))).toBe('2027-01-07'));

  it('is today when lessons are missing', () => expect(isoOf(continueDate({ ...progress, days: done(1) }))).toBe('2027-01-06'));

  it('is the end of a break that the user planned', () => {
    const paused = { ...progress, ...continueWith(progress, new Date(2027, 0, 14), [1, 2, 3]) };
    expect(isoOf(continueDate(paused))).toBe('2027-01-14');
  });
});
