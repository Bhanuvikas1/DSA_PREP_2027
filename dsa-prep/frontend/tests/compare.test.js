import { describe, expect, it } from 'vitest';
import leetcode from '../src/content/leetcode.json';
import { isRight } from '../src/judge/compare.js';
import { LEETCODE, WITHOUT_TESTS } from '../src/judge/leetcode.js';
import { leetcodeTests } from '../src/judge/problems.js';
import { PROBLEMS } from '../src/domain/plan.js';

describe('checking answers', () => {
  it('needs the exact text without a rule', () => {
    expect(isRight(undefined, [], '[1,2]', '[1,2]')).toBe(true);
    expect(isRight(undefined, [], '[2,1]', '[1,2]')).toBe(false);
  });

  it('accepts any order where the order does not matter', () => {
    expect(isRight('order', [], '[[2],[1]]', '[[1],[2]]')).toBe(true);
    expect(isRight('order', [], '[[2],[3]]', '[[1],[2]]')).toBe(false);
  });

  it('accepts a decimal number that is close enough', () => {
    expect(isRight('near', [], '2.0000001', '2.0')).toBe(true);
    expect(isRight('near', [], '2.1', '2.0')).toBe(false);
  });
});

describe('tests of the LeetCode problems', () => {
  const ids = Object.keys(PROBLEMS).filter((id) => /^\d+$/.test(id));

  it('exist for every problem, or a reason says why not', () => {
    expect(ids.filter((id) => !LEETCODE[id] && !WITHOUT_TESTS[id])).toEqual([]);
  });

  it.each(ids.filter((id) => LEETCODE[id]))('accept the expected answers of problem %s', (id) => {
    const { compare, tests, signature } = leetcodeTests(id);
    expect(tests.length).toBeGreaterThan(0);
    expect(leetcode[id].tests[0][0]).toHaveLength(signature.inputs.length);
    for (const { args, expected } of tests) expect(isRight(compare, args, expected, expected)).toBe(true);
  });
});
