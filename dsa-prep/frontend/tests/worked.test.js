import { describe, expect, it } from 'vitest';
import { DAYS, PROBLEMS, worked } from '../src/domain/plan.js';

describe.each(Object.entries(worked))('the lesson of day %s', (day, lesson) => {
  const code = lesson.code.split('\n').map((line) => line.trim());

  it('marks only lines that the code has', () => {
    [lesson, lesson.more].filter(Boolean).forEach((part) => {
      const count = part.code.split('\n').length;
      part.run.forEach(({ lines, say }) => {
        expect(lines.length, say).toBeGreaterThan(0);
        lines.forEach((n) => expect(n, say).toBeLessThanOrEqual(count));
      });
    });
  });
  it('explains only lines that the code has', () => {
    lesson.lines.forEach(([line]) => expect(code).toContain(line));
  });
  it('compares three ways', () => {
    expect(lesson.tries).toHaveLength(2);
    expect(lesson.growth).toHaveLength(3);
  });
  it('gives hints for every problem of the day', () => {
    const names = lesson.practice.map(([name]) => name);
    [...DAYS[day].problems, ...DAYS[day].extraProblems].forEach((id) => expect(names).toContain(PROBLEMS[id].title.replace(/^\d+\. /, '')));
  });
  it('has different answers for each question', () => {
    [...lesson.quiz, ...lesson.spot.game].forEach(({ options }) => expect(new Set(options).size).toBe(options.length));
  });
});
