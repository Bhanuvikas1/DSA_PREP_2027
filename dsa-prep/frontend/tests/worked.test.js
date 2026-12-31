import { describe, expect, it } from 'vitest';
import { DAYS, PROBLEMS } from '../src/domain/plan.js';
import { PRACTICE, practiceOf } from '../src/domain/practice.js';
import { PRACTICE_TESTS } from '../src/judge/practice.js';
import { testsOf } from '../src/judge/tests.js';
import { PRACTICE_TEXTS, WORKED } from '../src/state/lessons.js';

const all = (files) => Promise.all(Object.entries(files).map(async ([day, load]) => [day, await load()]));
const worked = await all(WORKED);
const practice = await all(PRACTICE_TEXTS);

describe.each(worked)('the lesson of day %s', (day, lesson) => {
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

describe('the new problems', () => {
  it('are four for each lesson in the newer form', () => {
    expect(practice.map(([day]) => day)).toEqual(worked.map(([day]) => day));
    practice.forEach(([day, texts]) => expect(practiceOf(day).map((p) => p.id)).toEqual(Object.keys(texts)));
    practice.forEach(([day]) => expect(practiceOf(day)).toHaveLength(4));
  });
  it.each(practice.flatMap(([, texts]) => Object.entries(texts)))('%s has hints, tests and an answer in every language', (id, text) => {
    expect(PRACTICE[id].title).toBeTruthy();
    expect(text.hints.length).toBeGreaterThan(1);
    expect(Object.keys(text.answers).sort()).toEqual(['c', 'cpp', 'csharp', 'java', 'pseudo', 'python']);
    const tests = testsOf(text.tests, PRACTICE_TESTS[id]).allTests();
    expect(tests.length).toBeGreaterThan(8);
    tests.forEach(({ args, expected }) => { expect(args).toHaveLength(tests[0].args.length); expect(expected).toBeTruthy(); });
  });
});
