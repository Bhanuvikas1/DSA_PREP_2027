import { randomSource } from './random.js';
import { parseSignature } from './signature.js';

/** The tests of a problem from their stored form. `maker` makes the large one, as { large, make }. */
export function testsOf(stored, maker) {
  const tests = stored.tests.map(([args, expected]) => ({ args, expected }));
  return {
    signature: stored.sig && parseSignature(stored.sig), note: stored.note, tests,
    /** The small tests and a large one. The large one is made here, because storing it would take megabytes. */
    allTests: () => [...tests, { args: maker.make(randomSource(stored.seed), ...maker.large), expected: stored.speed, large: true }],
  };
}
