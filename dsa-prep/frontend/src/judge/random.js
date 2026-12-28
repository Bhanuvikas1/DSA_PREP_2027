// Repeatable random data for test cases: the same seed always gives the same numbers.
export function randomSource(seed) {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = {
    /** A whole number from lo to hi, both included. */
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    times: (n, make) => Array.from({ length: n }, (_, i) => make(i)),
    ints: (n, lo, hi) => r.times(n, () => r.int(lo, hi)),
    pick: (list) => list[r.int(0, list.length - 1)],
    shuffle: (list) => {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) {
        const j = r.int(0, i);
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    /** n different numbers in random order. The range must hold at least n. */
    distinct: (n, lo, hi) => {
      if (hi - lo + 1 <= 4 * n) return r.shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)).slice(0, n);
      const seen = new Set();
      while (seen.size < n) seen.add(r.int(lo, hi));
      return [...seen];
    },
    sorted: (list) => [...list].sort((a, b) => a - b),
    word: (n, letters) => r.times(n, () => letters[r.int(0, letters.length - 1)]).join(''),
    /** Rows of text, such as a map. */
    rows: (h, w, letters) => r.times(h, () => r.word(w, letters)),
    /** [a, b] with lo <= a <= b <= hi */
    range: (lo, hi) => r.sorted([r.int(lo, hi), r.int(lo, hi)]),
    /** n nodes of a random tree, level by level, as text with "null" for missing children. */
    tree: (n, value) => {
      if (n === 0) return [];
      let left = n - 1, open = 1;
      const out = [String(value())];
      while (left > 0) {
        const now = open;
        open = 0;
        for (let i = 0; i < now * 2; i++) {
          // Never stop while nodes are missing: the last place of a level takes one if the level has none yet.
          if (left > 0 && (next() < 0.7 || (open === 0 && i === now * 2 - 1))) { out.push(String(value())); left--; open++; } else out.push('null');
        }
      }
      while (out[out.length - 1] === 'null') out.pop();
      return out;
    },
    /** A binary search tree with these different values. */
    searchTree: (values) => {
      const nodes = [];
      const sorted = r.sorted(values);
      const build = (lo, hi) => {
        if (lo > hi) return null;
        const mid = r.int(lo + Math.floor((hi - lo) / 4), hi - Math.floor((hi - lo) / 4));
        return { v: sorted[mid], l: build(lo, mid - 1), r: build(mid + 1, hi) };
      };
      let level = [build(0, sorted.length - 1)];
      if (!level[0]) return [];
      while (level.some(Boolean)) {
        const below = [];
        for (const n of level) {
          nodes.push(n ? String(n.v) : 'null');
          if (n) below.push(n.l, n.r);
        }
        level = below;
      }
      while (nodes[nodes.length - 1] === 'null') nodes.pop();
      return nodes;
    },
    /** m links between n points, never from a point to itself. */
    links: (n, m) => r.times(m, () => {
      const a = r.int(0, n - 1);
      return [a, (a + r.int(1, n - 1)) % n];
    }),
    /** Links that connect n points, plus some more. */
    connected: (n, extra) => {
      const name = r.shuffle(Array.from({ length: n }, (_, i) => i));
      return r.shuffle([...r.times(n - 1, (i) => [name[i + 1], name[r.int(Math.max(0, i - 5), i)]]), ...(n > 1 ? r.links(n, extra) : [])]);
    },
  };
  return r;
}
