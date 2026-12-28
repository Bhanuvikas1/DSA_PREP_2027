import { afterEach, describe, expect, it } from 'vitest';
import { communityLink, contributedBy, filterProblems, knowCommunity } from '../src/domain/community.js';
import { findProblems } from '../src/domain/groups.js';
import { aboutProblem, isKnownProblem } from '../src/domain/problems.js';
import { communityTests, draftOf, emptyForm, formOf, problemOfFunction, problemsOf, signatureOf, withParams } from '../src/judge/community.js';

const socks = { id: 12, title: 'Matching socks', difficulty: 'Easy', pattern: 'hash', contributor: 'Ann' };
const form = {
  ...emptyForm('Ann'), title: 'Matching socks', statement: 'Count the pairs of socks that have the same colour in the drawer.',
  name: 'countPairs', params: [{ type: 'int[]', name: 'socks' }],
  tests: [{ input: ['[1, 1, 2]'], answer: '1' }, { input: ['[]'], answer: '0' }, { input: [' [3,3,3,3] '], answer: '2' }],
  approach: 'Count each colour, then add half of every count, rounded down.', codes: { python: 'class Solution: ...' },
};

describe('approved community problems', () => {
  afterEach(() => knowCommunity([]));

  it('are known like any other problem', () => {
    expect(isKnownProblem('u12')).toBe(false);
    knowCommunity([socks]);
    expect(isKnownProblem('u12')).toBe(true);
    expect(aboutProblem({}, 'u12')).toEqual({ title: 'Matching socks', difficulty: 'Easy', topics: ['hash'], href: communityLink(12) });
    expect(findProblems('matching so').map((p) => p.id)).toEqual(['u12']);
  });

  it('name their author, unless the account is gone', () => {
    expect(contributedBy(socks)).toBe('Contributed by Ann');
    expect(contributedBy({ contributor: '' })).toBe('Contributed by a former member');
  });

  it('can be filtered', () => {
    expect(filterProblems([socks], { search: ' SOCK ', pattern: 'hash', difficulty: 'Easy' })).toEqual([socks]);
    expect(filterProblems([socks], { difficulty: 'Hard' })).toEqual([]);
  });
});

describe('the form for a new problem', () => {
  it('is complete with a text, a function, tests and a solution', () => {
    expect(problemsOf(form)).toEqual([]);
    expect(problemsOf(emptyForm())).toHaveLength(5);
  });

  it('comes back unchanged from the server', () => {
    const draft = draftOf(form);
    expect(draft).toMatchObject({ signature: 'int countPairs(int[] socks)', solutionCode: 'class Solution: ...' });
    expect(draftOf(formOf(draft))).toEqual(draft);
  });

  it.each([['', 'a'], ['Count', 'a'], ['count', 'class'], ['count', 'count'], ['count', '2a'], ['sqrt', 'a'], ['count', '']])('refuses the names %s and %s', (name, param) => {
    expect(problemOfFunction({ name, params: [{ type: 'int', name: param }] })).toEqual(expect.any(String));
    expect(signatureOf({ ...form, name, params: [{ type: 'int', name: param }] })).toBeNull();
  });

  it('refuses the names that C gives to the sizes of a list', () => {
    const params = [{ type: 'int[]', name: 'nums' }, { type: 'int', name: 'numsSize' }];
    expect(problemOfFunction({ name: 'count', params })).toMatch(/numsSize/);
  });

  it('says which test has a mistake', () => {
    const tests = [form.tests[0], { input: ['[1, "a"]'], answer: '1' }, { input: ['[1]'], answer: '' }];
    expect(problemsOf({ ...form, tests })).toEqual([expect.stringMatching(/^Test 2: .*socks/), expect.stringMatching(/^Test 3: .*right answer/)]);
  });

  it('keeps the tests when an input is removed or added', () => {
    const two = withParams(form, [...form.params, { type: 'int', name: 'k' }], [0, -1]);
    expect(two.tests[0].input).toEqual(['[1, 1, 2]', '']);
    const swapped = { ...two, tests: [{ input: ['[1]', '7'], answer: '1' }] };
    expect(withParams(swapped, [{ type: 'int', name: 'k' }], [1]).tests[0].input).toEqual(['7']);
  });
});

describe('the tests of a community problem', () => {
  const read = (signature, input, answer, isAnyOrder = false) => communityTests({ signature, isAnyOrder, tests: [{ input, answer }] });

  it('have the form in which programs print their answer', () => {
    expect(read('int[] twice(int[] a)', ['[1, 2]'], '[2, 4]').tests).toEqual([{ args: [[1, 2]], expected: '[2,4]' }]);
    expect(read('TreeNode same(TreeNode root)', ['[1, null, 2]'], '[1, null, 2, null]').tests).toEqual([{ args: [['1', 'null', '2']], expected: '[1,null,2]' }]);
  });

  it('use the rule that fits the answer', () => {
    expect(read('int[] f(int a)', ['1'], '[1]', true).compare).toBe('order');
    expect(read('int f(int a)', ['1'], '1', true).compare).toBeUndefined();
    expect(read('double f(int a)', ['1'], '0.5').compare).toBe('near');
  });

  it('leave out what can\u2019t be read', () => {
    expect(read('String f(String a)', ['"a"'], '"say \\"hi\\""').tests).toEqual([]);
    expect(read('int f(int a)', ['one'], '1').tests).toEqual([]);
  });
});
