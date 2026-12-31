import { describe, expect, it } from 'vitest';
import { totals } from '../src/domain/plan.js';
import { greetingAt, stagesOf } from '../src/domain/road.js';

const progress = { startDate: '2027-01-04', planDays: 100, dailyMinutes: 120, order: null, days: { 1: { done: true }, 2: { done: true } }, problems: {}, words: {} };
const sum = (stages, key) => stages.reduce((total, stage) => total + stage[key], 0);

describe('the road', () => {
  it.each([100, 60, 12])('holds every lesson of a plan of %i days exactly once', (planDays) => {
    const plan = { ...progress, planDays };
    const stages = stagesOf(plan);
    expect(stages).toHaveLength(5);
    expect(sum(stages, 'total')).toBe(totals(plan).studyDays);
    expect(stages.every((stage) => stage.total > 0)).toBe(true);
    expect(stages.filter((stage) => stage.isCurrent).length).toBeLessThanOrEqual(1);
  });

  it('counts finished lessons and leads to the next one', () => {
    expect(stagesOf(progress)[0]).toMatchObject({ done: 2, href: '#/day/3' });
  });
});

it.each([[4, 'Good evening'], [5, 'Good morning'], [12, 'Good afternoon'], [17, 'Good evening']])('greets at %i o\u2019clock', (hour, text) => expect(greetingAt(hour)).toBe(text));
