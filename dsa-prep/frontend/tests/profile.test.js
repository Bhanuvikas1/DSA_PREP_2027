import { describe, expect, it } from 'vitest';
import { handleFrom, leetcodeName, resultsOf } from '../src/domain/profile.js';

describe('leetcodeName', () => {
  it.each([
    ['sam_codes', 'sam_codes'],
    [' https://leetcode.com/u/sam_codes/ ', 'sam_codes'],
    ['leetcode.com/sam-lee?tab=recent', 'sam-lee'],
    ['', ''],
    ['https://evil.example/u/sam', null],
    ['sam lee', null],
  ])('reads %j as %j', (text, name) => expect(leetcodeName(text)).toBe(name));
});

it('makes an address from a name', () => {
  expect(handleFrom('  Sam  Lee! ')).toBe('sam-lee');
  expect(handleFrom('A name that is much too long')).toHaveLength(19);
});

describe('resultsOf', () => {
  const nothing = { startDate: '2027-01-04', planDays: 100, dailyMinutes: 120, order: null, finishedDays: [], solvedProblems: [], contestPoints: {} };

  it('counts like Home does', () => {
    const results = resultsOf({ ...nothing, finishedDays: [1, 2, 4], solvedProblems: ['217', 'n1', 'c1-2'], contestPoints: { 1: [20, 30, 25] } });
    expect(results).toMatchObject({ solved: 2, points: 95, daysDone: 3, longestStreak: 2, contests: [{ score: 75 }] });
  });

  it('splits each pattern into easy, medium and hard', () => {
    const { allPatterns, levels } = resultsOf({ ...nothing, solvedProblems: ['217', 'n1'] });
    const sum = (list, key) => list.reduce((total, item) => total + item[key], 0);
    expect(allPatterns.every((p) => sum(p.levels, 'total') === p.total && sum(p.levels, 'solved') === p.solved)).toBe(true);
    levels.forEach((level, i) => expect(sum(allPatterns.map((p) => p.levels[i]), 'solved')).toBe(level.solved));
  });

  it('works for someone who has just started', () => {
    expect(resultsOf(nothing)).toMatchObject({ solved: 0, points: 0, longestStreak: 0, patterns: [], contests: [] });
  });
});
