import { describe, expect, it } from 'vitest';
import { DAYS } from '../src/domain/plan.js';
import { aboutTarget } from '../src/domain/targets.js';

const progress = { startDate: '2027-01-04', planDays: 100, dailyMinutes: 120, order: null, problems: {}, days: {} };

describe('what a report is about', () => {
  it('names the lesson and links to its page', () => {
    expect(aboutTarget(progress, 'concept/3/5')).toEqual({ title: `Concept: ${DAYS[3].title}, page 5`, href: '#/day/3/concept/5' });
  });

  it.each(['problem/217', 'problem/n3', 'problem/c7-2', 'design/4/1', 'start/5'])('knows %s', (target) => {
    expect(aboutTarget(progress, target)).toMatchObject({ title: expect.any(String), href: expect.stringMatching(/^#\//) });
  });

  it.each([null, 'concept/999/1', 'problem/nothing', 'other/1'])('has no link for %s', (target) => {
    expect(aboutTarget(progress, target)).toBeNull();
  });
});
