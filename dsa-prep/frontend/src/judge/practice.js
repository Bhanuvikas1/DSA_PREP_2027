// How to make the large speed test of each new practice problem, as in daily.js.
// Written by lesson-sources/practice/tools/ship.mjs.
export const PRACTICE_TESTS = {
  n1011: { large: [100000, 3], make: (r, n, v) => [r.times(n, () => (n > 100 ? r.word(v, 'abcdefghij') : r.word(1, 'abcd')))] },
  n1012: { large: [100000, 40000], make: (r, n, v) => [r.ints(n, 1, n > 100 ? v : 4)] },
  n1013: { large: [100000, 1000000], make: (r, n, v) => [r.ints(n, 1, v)] },
  n1014: { large: [100000, 300], make: (r, n, v) => [r.times(n, () => r.distinct(2, 1, n > 100 ? v : 3))] },
  n1021: { large: [100000, 1000000000], make: (r, n, v) => (n > 100 ? [r.ints(n, 1, v), r.int(v, 2 * v)] : [r.ints(n, 1, 12), r.int(6, 18)]) },
  n1022: { large: [50000, 1000000000], make: (r, n, v) => [n > 100 ? r.ints(n, 1, v) : r.times(n, () => r.pick([12, 21, 102, 2010, 1200, 35, 53, 305, 7, 70, 700]))] },
  n1023: { large: [100000, 1000000000], make: (r, n, v) => [n > 100 ? r.times(n, () => 1000000000 / 2 ** r.int(0, 9)).map(Math.floor) : r.times(n, () => 2 ** r.int(0, 3) * r.int(1, v < 6 ? 1 : 3))] },
  n1024: { large: [100000, 1000], make: (r, n, v) => [r.ints(n, 1, v), r.int(1, n > 100 ? 400 : 3)] },
  n1031: { large: [100000, 20000], make: (r, n, v) => [r.ints(n, 1, v)] },
  n1032: { large: [100000, 5000], make: (r, n, v) => [r.times(n, () => Math.min(r.int(1, v), r.int(1, v)))] },
  n1033: { large: [200000, 20000], make: (r, n, v) => [r.ints(n, 1, n > 100 ? v : Math.ceil(v / 2)), r.int(1, n > 100 ? 15000 : 5)] },
  n1034: { large: [100000, 1000000], make: (r, n, v) => (n > 100 ? [r.shuffle(r.times(n, (i) => i * 7)), 7] : [r.ints(n, 0, v), r.int(1, 3)]) },
  n1041: { large: [100000, 1], make: (r, n) => [r.times(n, () => Math.max(0, r.int(-3, 4))), r.times(n > 100 ? n : Math.min(n, 4), () => r.range(0, n - 1))] },
  n1042: { large: [100000, 1000], make: (r, n, v) => [r.ints(n, 1, v), r.ints(Math.max(1, n > 100 ? n : r.int(1, n)), 0, n)] },
  n1043: { large: [100000, 10000], make: (r, n, v) => [r.ints(n, 0, v), r.times(n > 100 ? n : Math.min(n, 4), () => r.range(0, n - 1))] },
  n1044: { large: [100000, 10], make: (r, n, v) => { const k = Math.min(v, n > 100 ? 10 : 2); return [r.ints(n, -k, k), r.ints(n, 0, 1)]; } },
  n1181: { large: [100000, 1000000000], make: (r, n, v) => [r.ints(n, 1, v)] },
  n1182: { large: [100000, 1000000000], make: (r, n, v) => [r.ints(n, 1, v), r.int(1, 4)] },
  n1183: { large: [100000, 1000000000], make: (r, n, v) => [r.ints(n, 1, v)] },
  n1184: { large: [100000, 10000], make: (r, n, v) => [n > 100 ? r.times(n, (i) => Math.max(1, v - Math.floor(i / 10) - r.int(0, 3))) : r.sorted(r.ints(n, 1, v * 4)).reverse().map((x) => Math.max(1, x - r.int(0, 2)))] },
};
