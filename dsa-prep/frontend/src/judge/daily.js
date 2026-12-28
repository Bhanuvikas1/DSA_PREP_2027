// Test data for the new question of each topic day. A maker gets a random source, a size n and a largest value v,
// and returns the arguments. `large` holds the n and v of the speed test.
const min = Math.min;

export const DAILY = {
  1: { large: [100000, 300], make: (r, n, v) => [r.ints(n, r.int(0, 1), v), r.distinct(r.int(1, min(4, v)), 1, v)] },
  2: { large: [100000, 1000], make: (r, n, v) => { const k = n > 100 ? v : 3; return [r.ints(n, -k, k), r.ints(n, 0, 3), r.int(-k, k)]; } },
  3: { large: [200000, 40000], make: (r, n, v) => [r.ints(n, -v, v), r.int(1, 2)] },
  4: { large: [100000, 20], make: (r, n, v) => [r.ints(n, -v, v)] },
  5: { large: [100000, 1000], make: (r, n, v) => [n, r.times(n, () => r.range(0, n - 1)), r.int(1, v)] },
  8: { large: [100000, 1000000000], make: (r, n, v) => [r.ints(n, 0, v), r.int(1, v * 2)] },
  9: { large: [2000, 5000], make: (r, n, v) => [r.ints(Math.max(3, n), 1, v), r.int(0, 2)] },
  10: { large: [100000, 10000], make: (r, n, v) => [r.ints(n, 0, v), r.int(0, n - 1)] },
  11: { large: [100000, 500000], make: (r, n, v) => [r.ints(n, 0, v).map((x) => x * 2), r.int(1, n)] },
  12: { large: [100000, 20000], make: (r, n, v) => [r.ints(n, 1, v)] },
  15: { large: [100000, 400], make: (r, n, v) => [r.ints(n, 1, v), n > 100 ? 90000 : r.int(1, 4)] },
  16: { large: [100000, 1000000000], make: (r, n, v) => [r.ints(n, 0, v), r.int(0, min(n, n > 100 ? 30000 : 3))] },
  17: {
    large: [100000, 1000],
    make: (r, n, v) => {
      const out = [];
      let open = 0;
      while (out.length < n) {
        const x = r.int(1, 5) === 1 && open > 3 ? 2 : r.int(1, 5);
        if (x === 1) { out.push('open'); open++; } else if (x === 2 && open) { out.push(r.pick(['keep', 'drop', 'keep'])); open--; } else out.push(String(r.int(-v, v)));
      }
      return [out];
    },
  },
  18: { large: [100000, 1000000000], make: (r, n, v) => [r.ints(n, 1, v)] },
  19: { large: [100000, 10000], make: (r, n, v) => [r.ints(n, 0, v), n > 100 ? 5 : r.int(1, n)] },
  22: { large: [200000, 1000000000], make: (r, n, v) => { const [g, k] = r.range(1, n); return [r.ints(n, 0, v), g, k]; } },
  23: { large: [400000, 300], make: (r, n, v) => [r.sorted(r.ints(n, 1, v)), r.int(1, Math.ceil((n / v) * 2))] },
  24: {
    large: [200000, 1000000000],
    make: (r, n, v) => {
      const a = r.sorted(r.distinct(n, -v - n, v + n)), cut = r.int(0, n - 1);
      return [[...a.slice(cut), ...a.slice(0, cut)], r.int(-v, v), r.int(0, v)];
    },
  },
  25: { large: [100000, 1000000000], make: (r, n, v) => [r.ints(n, 1, v), r.int(1, 4), n + r.int(0, n * 3)], valid: ([len, c, D]) => D >= len.length + Math.floor((len.length - 1) / c) },
  26: { large: [100000, 1000000], make: (r, n, v) => [r.ints(n, 1, v), r.int(1, n > 100 ? 500 : n)] },
  29: { large: [100000, 1000], make: (r, n, v) => [r.ints(n, 0, v)] },
  30: { large: [100000, 1000], make: (r, n, v) => [r.ints(n, 0, v), ...r.range(1, n)] },
  31: { large: [100000, 3000], make: (r, n, v) => [Math.max(1, Math.floor(v / 3)), r.times(n, () => `${r.pick(['open', 'open', 'open', 'pin', 'unpin', 'loaded', 'loaded'])} ${r.int(1, v)}`)] },
  32: { large: [100000, 1000000], make: (r, n, v) => [r.ints(n, 0, v), r.int(0, Math.floor(v / 3))] },
  33: { large: [300000, 1000000000], make: (r, n, v) => [r.ints(n, 1, v), ...r.range(1, n)] },
  36: { large: [10000, 100000], make: (r, n, v) => [r.tree(n, () => r.int(1, v)), r.int(0, v * 2)] },
  37: { large: [50000, 120], make: (r, n, v) => [r.tree(n, () => r.int(0, min(v, 120)))] },
  38: { large: [10000, 1000000], make: (r, n, v) => [r.tree(n, () => r.int(-v, v))] },
  39: { large: [100000, 1000000], make: (r, n, v) => [r.searchTree(r.distinct(n, 1, v + n)), r.int(1, v)] },
  40: {
    large: [5000, 1000],
    make: (r, n, v) => {
      const left = [];
      const walk = (size) => {
        if (!size) return;
        const l = r.int(0, size - 1);
        left.push(l);
        walk(l);
        walk(size - 1 - l);
      };
      walk(n);
      return [r.ints(n, 1, v), left];
    },
  },
  43: { large: [40000, 6], make: (r, n, v) => [r.times(n, () => r.pick('+-') + r.word(r.int(n > 100 ? 1 : 0, min(v, 6)), n > 100 ? '0123456789' : '12')), r.times(n, () => r.word(r.int(1, 7), n > 100 ? '0123456789' : '12'))] },
  44: { large: [50000, 100000], make: (r, n, v) => [r.times(n, () => r.ints(r.int(0, 2), 1, v))] },
  45: { large: [500, 100000], make: (r, n, v) => { const k = Math.max(1, n); return [r.times(k, () => r.sorted(r.distinct(r.int(0, min(v, 200)), 0, v + 5))), r.int(1, min(k, 3))]; } },
  46: { large: [100000, 1000000000], make: (r, n, v) => [r.ints(n, 0, v)] },
  47: { large: [50000, 300000000], make: (r, n, v) => { const close = v * 3 + 5; return [0, close, r.times(n - 1, () => { const s = r.int(0, close - 2); return [s, min(close, s + r.int(1, Math.max(1, Math.floor(close / n))))]; }), r.int(0, Math.floor(v / n) + 1), r.int(1, Math.floor(v / n) + 2)]; } },
  50: { large: [100000, 1000000], make: (r, n, v) => [r.times(n, () => { const s = r.int(0, v); return [s, s + r.int(1, v)]; })] },
  51: { large: [100000, 3], make: (r, n, v) => [r.ints(n, n > 100 ? 1 : 0, min(v, 3)).map((x, i) => (i === 60000 ? 0 : x))] },
  52: { large: [100000, 1000], make: (r, n, v) => [r.ints(n, 1, v), r.ints(n, 1, v), r.int(1, 5)] },
  53: { large: [18, 1000], make: (r, n, v) => { const k = min(n, 18); return [r.ints(k, 1, v), r.ints(k, 0, 3), ...r.range(0, v * 3)]; } },
  54: { large: [9, 0], make: (r, n) => [r.ints(min(n, 9), 150, 190), r.int(0, 8)] },
  57: { large: [9, 0], make: (r, n) => { const k = min(n, 9); return [r.rows(k, k, '......#')]; } },
  58: { large: [500, 0], make: (r, n) => [r.rows(n, n > 100 ? 500 : r.int(1, 7), n > 100 ? '0001' : '001')] },
  59: { large: [400, 0], make: (r, n) => [r.rows(n, n > 100 ? 400 : r.int(1, 7), n > 100 ? '.............................................#####WR' : '....#WR')] },
  60: { large: [50000, 0], make: (r, n) => { const k = Math.max(2, n), [x, y] = r.distinct(2, 0, k - 1); return [k, r.links(k, Math.ceil(k * 0.9)), x, y]; } },
  61: { large: [50000, 10000], make: (r, n, v) => { const name = r.shuffle(r.times(n, (i) => i)); return [r.ints(n, 1, v), n < 2 ? [] : r.times(n, () => { const [a, b] = r.sorted(r.distinct(2, 0, n - 1)); return [name[b], name[a]]; })]; } },
  64: { large: [100000, 0], make: (r, n) => { const k = Math.max(2, n); return [k, r.links(k, k)]; } },
  65: { large: [50000, 1000], make: (r, n, v) => [r.times(n, () => [`c${r.int(1, n)}`, r.pick(['', `555-${r.int(1, n)}`]), String(r.int(1, v))]), r.int(1, v * 2)] },
  66: { large: [10000, 1000], make: (r, n, v) => { const k = Math.max(2, n); return [k, r.links(k, k * 2).map(([a, b]) => [a, b, r.int(1, v), r.int(1, v)])]; } },
  67: { large: [5000, 10000], make: (r, n, v) => { const k = Math.max(2, n); return [k, r.links(k, k * 2).map(([a, b]) => [a, b, r.int(1, v), r.int(0, 1)]), r.int(0, 4)]; } },
  68: { large: [0, 9999], make: (r, n, v) => [r.int(0, v), r.int(0, v)] },
  71: { large: [100000, 1000000], make: (r, n, v) => [r.ints(n, 0, v), r.int(0, v)] },
  72: { large: [5000, 60], make: (r, n, v) => { const m = n + r.int(0, 4); return [n > 100 ? n : m, n > 100 ? r.distinct(50, 7, v) : r.distinct(r.int(1, min(3, m)), 1, m)]; } },
  73: { large: [2000, 1000000000], make: (r, n, v) => [r.ints(n, 0, v), r.int(1, v)] },
  74: { large: [400, 1000000], make: (r, n, v) => { const w = n > 100 ? n : r.int(1, 5); return [r.times(n, () => r.ints(w, 0, v))]; } },
  75: { large: [1500, 0], make: (r, n) => [r.word(n, n > 100 ? 'abcdefghijklmnopqrstuvwxyz' : 'abcmn'), r.word(n > 100 ? n : r.int(1, 7), n > 100 ? 'abcdefghijklmnopqrstuvwxyz' : 'abcmn')] },
  78: { large: [100, 500], make: (r, n, v) => [r.ints(n, 1, v).map((x) => x * 2), r.ints(n, 0, v), n > 50 ? 10000 : r.int(0, v * 3)] },
  79: { large: [100000, 10000], make: (r, n, v) => [r.ints(n, 0, v), r.ints(n, 0, v), r.int(0, Math.floor(v / 2)) * 2] },
  80: { large: [200, 1000], make: (r, n, v) => [r.ints(Math.max(2, n - (n % 2)), 0, v)] },
  81: { large: [16, 1000000], make: (r, n, v) => { const k = min(n, 16), f = r.times(k, () => Array(k).fill(0)); for (let i = 0; i < k; i++) for (let j = 0; j < i; j++) f[i][j] = f[j][i] = r.int(0, v); return [f, r.ints(k, 0, v)]; } },
  82: { large: [100000, 1073741823], make: (r, n, v) => [r.ints(n, 0, v)] },
  85: { large: [0, 1000000000], make: (r, n, v) => { const m = r.int(1, v), w = r.int(1, v); return [m, w, r.int(0, m - 1), r.int(0, w - 1)]; } },
  86: { large: [100000, 0], make: (r, n) => [r.shuffle(r.times(n, (i) => i + 1))] },
  87: { large: [0, 1000000000], make: (r, n, v) => { const [a, b] = r.distinct(2, 1, v); return [a, b, r.int(1, v)]; } },
  88: { large: [100000, 0], make: (r, n) => (n > 100 ? ['ab'.repeat(n / 2), 'ab'.repeat(n / 2 - 1)] : [r.word(n, 'ab'), r.word(r.int(1, 5), 'ab')]) },
  92: { large: [100000, 1000000000], make: (r, n, v) => [r.ints(n, 1, v), r.int(1, n)] },
  93: { large: [1500, 0], make: (r, n) => { const k = Math.max(2, n); return [k, r.connected(k, n > 100 ? 400 : r.int(0, 3))]; } },
};
