// The tests of every problem that has some. This file and its content load together with the editor.
import contests from '../content/contests.json';
import leetcode from '../content/leetcode.json';
import daily from '../content/tests.json';
import { CONTEST } from './contest.js';
import { DAILY } from './daily.js';
import { LEETCODE } from './leetcode.js';
import { randomSource } from './random.js';
import { parseSignature } from './signature.js';

function testsOf(stored, maker) {
  const tests = stored.tests.map(([args, expected]) => ({ args, expected }));
  return {
    signature: stored.sig && parseSignature(stored.sig), note: stored.note, tests,
    /** The small tests and a large one. The large one is made here, because storing it would take megabytes. */
    allTests: () => [...tests, { args: maker.make(randomSource(stored.seed), ...maker.large), expected: stored.speed, large: true }],
  };
}

/** For a new question. Returns undefined for the few without tests. */
export const dailyTests = (topicDay) => daily[topicDay] && testsOf(daily[topicDay], DAILY[topicDay]);

/** For a problem from LeetCode. Returns undefined for those in WITHOUT_TESTS. */
export function leetcodeTests(id) {
  const maker = LEETCODE[id];
  return maker && {
    ...testsOf({ ...leetcode[id], note: maker.note }, maker), signature: parseSignature(maker.sig, 'method'), compare: maker.compare,
  };
}

/** Problem 1, 2 or 3 of a contest, by the key of the contest: the text, the solution and the tests. */
export function contestProblems(key) {
  return [1, 2, 3].map((n) => {
    const { note, ...stored } = contests[`${key}-${n}`];
    return { ...stored, exampleNote: note, ...testsOf(stored, CONTEST[`${key}-${n}`]) };
  });
}
