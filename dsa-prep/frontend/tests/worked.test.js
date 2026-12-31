import { describe, expect, it } from 'vitest';
import { DAYS, PROBLEMS, worked } from '../src/domain/plan.js';

describe.each(Object.entries(worked))('the lesson of day %s', (day, lesson) => {
  const code = lesson.code.split('\n');

  it('marks only lines that the code has', () => {
    lesson.run.forEach(({ lines }) => lines.forEach((n) => expect(code[n - 1], `line ${n}`).toBeTruthy()));
  });
  it('explains only lines that the code has', () => {
    const lines = code.map((line) => line.trim());
    lesson.lines.forEach(([line]) => expect(lines).toContain(line));
  });
  it('talks about every problem of the day', () => {
    const names = lesson.family.map(([name]) => name);
    DAYS[day].problems.forEach((id) => expect(names).toContain(PROBLEMS[id].title.replace(/^\d+\. /, '')));
  });
  it('has different answers for each question', () => {
    lesson.quiz.forEach(({ options }) => expect(new Set(options).size).toBe(options.length));
  });
});
