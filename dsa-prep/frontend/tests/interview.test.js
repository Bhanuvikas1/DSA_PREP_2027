import { describe, expect, it } from 'vitest';
import { QUESTIONS, TOPIC_COUNT, findQuestions, isInterviewOpen, isSolved, missingTopics, randomQuestion } from '../src/domain/interview.js';
import { PATTERNS, DAYS } from '../src/domain/plan.js';
import { PRACTICE } from '../src/domain/practice.js';
import { PRACTICE_TESTS } from '../src/judge/practice.js';
import { testsOf } from '../src/judge/tests.js';
import { textsFor } from '../src/state/lessons.js';

const emptyProgress = () => ({ startDate: '2027-01-04', planDays: 100, dailyMinutes: 120, order: null, days: {}, problems: {}, tasks: {}, words: {}, contests: {}, submissions: {}, earlierScores: {} });
const solved = { status: 'solved', confidence: 4 };
const texts = Object.assign({}, ...await Promise.all([...new Set(QUESTIONS.map((q) => q.file))].map((file) => textsFor(QUESTIONS[0])[file]())));

describe('interview practice', () => {
  it('has the promised share of levels', () => {
    const share = (level) => QUESTIONS.filter((q) => q.difficulty === level).length / QUESTIONS.length;
    expect([share('Easy'), share('Medium'), share('Hard')]).toEqual([0.15, 0.6, 0.25]);
  });
  it('has a different title for every problem', () => {
    const titles = QUESTIONS.map((q) => q.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
  it.each(QUESTIONS.map((q) => [q.id, q]))('%s has patterns, hints, tests and an answer in every language', (id, { topics }) => {
    expect(PRACTICE[id].isInterview).toBe(true);
    expect(topics.length).toBeGreaterThan(0);
    topics.forEach((t) => expect(PATTERNS[t], t).toBeTruthy());
    expect(texts[id].hints).toHaveLength(3);
    expect(Object.keys(texts[id].answers).sort()).toEqual(['c', 'cpp', 'csharp', 'java', 'pseudo', 'python']);
    expect(testsOf(texts[id].tests, PRACTICE_TESTS[id]).allTests().length).toBeGreaterThan(8);
  });

  it('opens when all topics are done, and always for the owner', () => {
    const nothing = emptyProgress();
    expect(missingTopics(nothing)).toHaveLength(TOPIC_COUNT);
    expect(isInterviewOpen(nothing, false)).toBe(false);
    expect(isInterviewOpen(nothing, true)).toBe(true);
    const days = Object.fromEntries(Object.keys(DAYS).map((id) => [id, { done: true }]));
    expect(isInterviewOpen({ ...nothing, days }, false)).toBe(true);
  });
  it('finds questions by level, pattern and state', () => {
    const [first] = QUESTIONS;
    const progress = { ...emptyProgress(), problems: { [first.id]: solved } };
    expect(findQuestions(progress, { state: 'solved' })).toEqual([first]);
    expect(findQuestions(progress, { state: 'new' })).toHaveLength(QUESTIONS.length - 1);
    expect(findQuestions(progress, { search: first.title.toUpperCase() })).toEqual([first]);
    findQuestions(progress, { difficulty: 'Hard', topic: 'heap' }).forEach((q) => { expect(q.difficulty).toBe('Hard'); expect(q.topics).toContain('heap'); });
  });
  it('picks an unsolved question first, and never the open one', () => {
    const [a, b, c] = QUESTIONS;
    const progress = { ...emptyProgress(), problems: { [a.id]: solved } };
    expect(isSolved(progress, a.id)).toBe(true);
    [0, 0.5, 0.99].forEach((x) => expect(randomQuestion(progress, [a, b, c], b.id, () => x)).toBe(c));
    expect(randomQuestion(progress, [a, b], b.id)).toBe(a);
    expect(randomQuestion(progress, [a], a.id)).toBeUndefined();
  });
});
