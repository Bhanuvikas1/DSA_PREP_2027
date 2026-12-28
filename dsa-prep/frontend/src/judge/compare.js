// Says whether an answer is right. Many problems have several right answers, for example a list in any order.
import { digest } from './digest.js';

const sorted = (list) => [...list].sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
/** One fixed form for all answers that count as the same. */
const FORMS = {
  near: (answer) => answer, // 2.50000 becomes 2.5
  order: (list) => sorted(list),
  sets: (lists) => sorted(lists.map(sorted)),
};

/** The text of an answer in the form in which it is compared. */
export const formOf = (compare, text) => (FORMS[compare] ? JSON.stringify(FORMS[compare](JSON.parse(text))) : text);

const count = (items) => {
  const counts = new Map();
  for (const item of items) counts.set(item, (counts.get(item) ?? 0) + 1);
  return counts;
};
const sameItems = (a, b) => a.length === b.length && [...sorted(a)].join() === [...sorted(b)].join();
const close = (a, b) => (Array.isArray(b) ? Array.isArray(a) && a.length === b.length && b.every((x, i) => close(a[i], x))
  : typeof b === 'number' ? typeof a === 'number' && Math.abs(a - b) <= 1e-4 * Math.max(1, Math.abs(b)) : a === b);

/** Checks for problems with several right answers: (answer, expected, arguments) => boolean */
const CHECKS = {
  near: close,
  palindrome: (s, expected, [text]) => s.length === expected.length && text.includes(s) && s === [...s].reverse().join(''),
  /** A place that is higher than its neighbours. */
  peak: (i, _, [a]) => i in a && !(a[i - 1] >= a[i]) && !(a[i + 1] >= a[i]),
  courses: (order, expected, [n, needs]) => {
    if (!expected.length) return order.length === 0;
    const at = new Map(order.map((course, i) => [course, i]));
    return order.length === n && at.size === n && order.every((c) => c >= 0 && c < n) && needs.every(([course, first]) => at.get(first) < at.get(course));
  },
  /** The same letters, equal ones together and the most frequent ones first. */
  frequency: (s, _, [text]) => {
    const counts = count(text);
    const runs = s.match(/(.)\1*/g) ?? [];
    return sameItems([...s], [...text]) && runs.every((run, i) => run.length === counts.get(run[0]) && !(runs[i - 1]?.length < run.length));
  },
  /** The same letters, and no two equal ones side by side. */
  spread: (s, expected, [text]) => (expected === '' ? s === '' : sameItems([...s], [...text]) && !/(.)\1/.test(s)),
  /** Only as few brackets as possible were removed, and the rest is in order. */
  removed: (s, expected, [text]) => {
    let at = 0, open = 0;
    for (const c of s) {
      at = text.indexOf(c, at) + 1;
      open += c === '(' ? 1 : c === ')' ? -1 : 0;
      if (!at || open < 0) return false;
    }
    return open === 0 && s.length === expected.length;
  },
  /** The sums must be the smallest ones, and no pair may be used more often than it exists. */
  pairs: (list, expected, [a, b]) => {
    const sums = (pairs) => pairs.map(([x, y]) => x + y).sort((x, y) => x - y).join();
    const inA = count(a), inB = count(b);
    return sums(list) === sums(expected) && [...count(list.map(String))].every(([pair, times]) => {
      const [x, y] = pair.split(',').map(Number);
      return times <= (inA.get(x) ?? 0) * (inB.get(y) ?? 0);
    });
  },
};

/** `expected` is the answer as text, or a digest of it when it is long. */
export function isRight(compare, args, answer, expected) {
  try {
    if (CHECKS[compare] && !expected.startsWith('#')) return CHECKS[compare](JSON.parse(answer), JSON.parse(expected), args);
    const text = formOf(compare, answer);
    return expected.startsWith('#') ? digest(text) === expected : text === formOf(compare, expected);
  } catch {
    return false; // the answer has the wrong shape
  }
}
