// Signatures and test data for the LeetCode problems of the plan. The names and types are those of LeetCode, so that a
// solution can be copied there. The data is our own: LeetCode keeps its tests to itself.
// A maker gets a random source, a size n and a largest value v, and returns the arguments. `large` holds n and v of the speed test.
// `compare` says when an answer is right: see compare.js. Without it, it must be equal to the expected one.
const { min, max, floor } = Math;
const abc = 'abcdefghijklmnopqrstuvwxyz';
const big = (n) => n > 60;
const letters = (n, few = 'abc') => (big(n) ? abc : few);
const grid = (r, h, w, chars) => r.rows(h, w, chars).map((row) => [...row]);
const side = (r, n) => (big(n) ? n : r.int(1, min(n, 6)));
const matrix = (r, h, w, lo, hi) => r.times(h, () => r.ints(w, lo, hi));
const rotated = (r, list) => { const cut = r.int(0, list.length - 1); return [...list.slice(cut), ...list.slice(0, cut)]; };
const spans = (r, n, v) => r.times(n, () => { const s = r.int(0, v); return [s, s + r.int(1, max(2, floor(v / (big(n) ? n / 2 : 3))))]; });
/** Intervals in order that do not touch. */
const apart = (r, n, gap) => { let at = 0; return r.times(n, () => { const s = at + r.int(1, gap), e = s + r.int(1, gap); at = e; return [s, e]; }); };
const weighted = (r, n, m, v) => r.links(n, m).map(([a, b]) => [a, b, r.int(1, v)]);
/** Each pair of points at most once. `key` tells which pairs count as the same. */
const once = (links, key = String) => { const seen = new Set(); return links.filter((l) => !seen.has(key(l)) && seen.add(key(l))); };
const pairKey = ([a, b]) => `${min(a, b)} ${max(a, b)}`;
/** Courses and what they need. Now and then a circle makes the task impossible. */
const courses = (r, n) => {
  const k = max(2, n), name = r.shuffle(r.times(k, (i) => i));
  const edges = r.links(k, big(n) ? k * 2 : r.int(1, k + 1)).map(([a, b]) => (a > b ? [name[a], name[b]] : [name[b], name[a]]));
  if (!big(n) && r.int(1, 3) === 1) edges.push([edges[0][1], edges[0][0]]);
  return [k, once(edges)];
};
const brackets = (r, n) => {
  const out = [], open = [];
  while (out.length < n) {
    if (open.length && r.int(0, 1)) out.push(open.pop());
    else { const [a, b] = r.pick(['()', '[]', '{}']); out.push(a); open.push(b); }
  }
  while (open.length) out.push(open.pop());
  if (!big(n) && r.int(0, 1)) out[r.int(0, out.length - 1)] = r.pick('()[]{}');
  return out.join('');
};
/** A list of words, and a text that is often made of them. */
const breakable = (r, n) => {
  const words = [...new Set(r.times(min(n + 1, 20), () => r.word(r.int(1, 4), 'abc')))];
  return [r.times(max(1, big(n) ? n / 2 : floor(n / 2)), () => r.pick(words)).join('') + (r.int(0, 2) ? '' : 'c'), words];
};
const searchTree = (r, n) => r.searchTree(r.distinct(n, 1, n * 3));
const calls = (r, n, ...makers) => r.times(n, () => r.pick(makers)());
const someValue = (tree, r) => Number(r.pick(tree.filter((x) => x !== 'null')));
const uniqueTree = (r, n) => { const names = r.shuffle(r.times(n, (i) => i)); let i = 0; return r.tree(n, () => names[i++]); };

const ANY = 'Your answer may be in any order.';
const ONE = 'If there are several right answers, any of them is accepted.';

export const LEETCODE = {
  1: { sig: 'int[] twoSum(int[] nums, int target)', compare: 'order', note: ANY, large: [50000, 1000000000], make: (r, n, v) => { const k = max(2, n), a = r.distinct(k, -v - k, v + k), [i, j] = r.distinct(2, 0, k - 1); return [a, a[i] + a[j]]; }, valid: ([a, t]) => { const s = new Map(); let c = 0; for (const x of a) { c += s.has(t - x); s.set(x); } return c === 1; } },
  2: { sig: 'ListNode addTwoNumbers(ListNode l1, ListNode l2)', large: [100, 9], make: (r, n) => { const f = (k) => [...r.ints(k - 1, 0, 9), r.int(1, 9)]; return [f(n), f(r.int(1, n + 2))]; } },
  3: { sig: 'int lengthOfLongestSubstring(String s)', large: [50000, 0], make: (r, n) => [r.word(n, letters(n, 'abcde'))] },
  4: { sig: 'double findMedianSortedArrays(int[] nums1, int[] nums2)', compare: 'near', large: [1000, 1000000], make: (r, n, v) => [r.sorted(r.ints(n, -v, v)), r.sorted(r.ints(r.int(0, n + 2), -v, v))] },
  5: { sig: 'String longestPalindrome(String s)', compare: 'palindrome', note: ONE, large: [1000, 0], make: (r, n) => [r.word(n, 'ab')] },
  11: { sig: 'int maxArea(int[] height)', large: [100000, 10000], make: (r, n, v) => [r.ints(n + 1, 0, v)] },
  15: { sig: 'List<List<Integer>> threeSum(int[] nums)', compare: 'sets', note: ANY, large: [1500, 100000], make: (r, n, v) => [r.ints(n + 2, -(big(n) ? v : min(v, 6)), big(n) ? v : min(v, 6))] },
  16: { sig: 'int threeSumClosest(int[] nums, int target)', large: [500, 1000], make: (r, n, v) => { const a = r.ints(n + 2, -v, v); return [a, r.int(-v * 3, v * 3)]; }, valid: ([a, t]) => { if (a.length > 60) return true; const s = new Set(); let best = Infinity; for (let i = 0; i < a.length; i++) for (let j = 0; j < i; j++) for (let k = 0; k < j; k++) { const x = a[i] + a[j] + a[k], d = Math.abs(x - t); if (d < best) { best = d; s.clear(); } if (d === best) s.add(x); } return s.size === 1; } },
  17: { sig: 'List<String> letterCombinations(String digits)', compare: 'order', note: ANY, large: [4, 0], make: (r, n) => [r.word(min(n, 4), '23456789')] },
  18: { sig: 'List<List<Integer>> fourSum(int[] nums, int target)', compare: 'sets', note: ANY, large: [150, 1000], make: (r, n, v) => [r.ints(n + 3, -min(v, 1000), min(v, 1000)), r.int(-v, v)] },
  19: { sig: 'ListNode removeNthFromEnd(ListNode head, int n)', large: [5000, 100], make: (r, n, v) => [r.ints(n, 0, v), r.int(1, n)] },
  20: { sig: 'boolean isValid(String s)', large: [10000, 0], make: (r, n) => [brackets(r, n)] },
  21: { sig: 'ListNode mergeTwoLists(ListNode list1, ListNode list2)', large: [5000, 1000], make: (r, n, v) => [r.sorted(r.ints(n - 1, -v, v)), r.sorted(r.ints(r.int(0, n), -v, v))] },
  23: { sig: 'ListNode mergeKLists(ListNode[] lists)', large: [5000, 10000], make: (r, n, v) => [r.times(big(n) ? n : n - 1, () => r.sorted(r.ints(r.int(0, 4), -v, v)))] },
  25: { sig: 'ListNode reverseKGroup(ListNode head, int k)', large: [5000, 1000], make: (r, n, v) => [r.ints(n, 0, v), r.int(1, min(n, 5))] },
  28: { sig: 'int strStr(String haystack, String needle)', large: [10000, 0], make: (r, n) => [r.word(n + 2, 'ab'), big(n) ? `${r.word(12, 'ab')}` : r.word(r.int(1, 3), 'ab')] },
  29: { sig: 'int divide(int dividend, int divisor)', large: [0, 2147483647], make: (r, n, v) => [r.int(-v * 5, v * 5) % 2147483648, r.pick([1, -1]) * (v > 1e6 ? 3 : r.int(1, v))] },
  33: { sig: 'int search(int[] nums, int target)', large: [5000, 100000], make: (r, n, v) => { const a = rotated(r, r.sorted(r.distinct(n, -v - n, v + n))); return [a, r.int(0, 2) ? r.pick(a) : r.int(-v, v)]; } },
  34: { sig: 'int[] searchRange(int[] nums, int target)', large: [100000, 1000], make: (r, n, v) => { const a = r.sorted(r.ints(n - 1, 0, big(n) ? v : 4)); return [a, r.int(0, big(n) ? v : 4)]; } },
  35: { sig: 'int searchInsert(int[] nums, int target)', large: [10000, 100000], make: (r, n, v) => [r.sorted(r.distinct(n, -v, v + n)), r.int(-v - 1, v + n + 1)] },
  36: { sig: 'boolean isValidSudoku(char[][] board)', large: [9, 9], make: (r, n) => { const b = r.times(9, (i) => r.times(9, (j) => (r.int(0, 2) ? '.' : String(((i * 3 + floor(i / 3) + j) % 9) + 1)))); if (n % 2) b[r.int(0, 8)][r.int(0, 8)] = String(r.int(1, 9)); return [b]; } },
  39: { sig: 'List<List<Integer>> combinationSum(int[] candidates, int target)', compare: 'sets', note: ANY, large: [12, 40], make: (r, n, v) => [r.distinct(min(n, 12), 2, 25 + n), min(v + 2, 32)] },
  40: { sig: 'List<List<Integer>> combinationSum2(int[] candidates, int target)', compare: 'sets', note: ANY, large: [70, 25], make: (r, n, v) => [r.ints(n, big(n) ? 4 : 1, big(n) ? 50 : 6), min(v, 25)] },
  41: { sig: 'int firstMissingPositive(int[] nums)', large: [100000, 0], make: (r, n) => [r.shuffle(r.times(n, (i) => i + (r.int(0, big(n) ? 50000 : 6) ? 1 : -2)))] },
  42: { sig: 'int trap(int[] height)', large: [20000, 100000], make: (r, n, v) => [r.ints(n + 1, 0, v)] },
  45: { sig: 'int jump(int[] nums)', large: [10000, 4], make: (r, n, v) => [r.ints(n, 1, min(v, 4))] },
  46: { sig: 'List<List<Integer>> permute(int[] nums)', compare: 'order', note: 'The permutations may be in any order.', large: [6, 10], make: (r, n) => [r.distinct(min(n, big(n) ? 6 : 4), -10, 10)] },
  48: { sig: 'void rotate(int[][] matrix)', large: [200, 1000], make: (r, n, v) => { const k = side(r, n); return [matrix(r, k, k, -v, v)]; } },
  49: { sig: 'List<List<String>> groupAnagrams(String[] strs)', compare: 'sets', note: ANY, large: [10000, 0], make: (r, n) => [r.times(n, () => r.word(r.int(1, big(n) ? 6 : 3), letters(n, 'abc').slice(0, 8)))] },
  50: { sig: 'double myPow(double x, int n)', compare: 'near', large: [0, 2000000000], make: (r, n, v) => (v > 1e6 ? [0.9999999995, v] : [r.pick([2, -2, 0.5, 1.5, -1.25, 3]), r.int(-6, 9)]) },
  51: { sig: 'List<List<String>> solveNQueens(int n)', compare: 'order', note: 'The boards may be in any order.', large: [8, 0], make: (r, n) => [min(n, 8)], tests: 6 },
  53: { sig: 'int maxSubArray(int[] nums)', large: [100000, 10000], make: (r, n, v) => [r.ints(n, -v, v)] },
  54: { sig: 'List<Integer> spiralOrder(int[][] matrix)', large: [100, 100], make: (r, n, v) => [matrix(r, side(r, n), side(r, n + 1), -v, v)] },
  55: { sig: 'boolean canJump(int[] nums)', large: [10000, 20], make: (r, n, v) => [r.ints(n, big(n) ? 1 : 0, big(n) ? v : 2)] },
  56: { sig: 'int[][] merge(int[][] intervals)', compare: 'order', note: ANY, large: [10000, 1000000], make: (r, n, v) => [spans(r, n, v)] },
  57: { sig: 'int[][] insert(int[][] intervals, int[] newInterval)', large: [10000, 5], make: (r, n, v) => { const a = apart(r, n - 1, min(v, 5)), end = a.length ? a[a.length - 1][1] + 3 : 9; return [a, r.range(0, end)]; } },
  62: { sig: 'int uniquePaths(int m, int n)', large: [16, 0], make: (r, n) => [n, big(n) || n === 16 ? 17 : r.int(1, n + 2)] },
  64: { sig: 'int minPathSum(int[][] grid)', large: [200, 200], make: (r, n, v) => [matrix(r, side(r, n), side(r, n + 1), 0, v)] },
  70: { sig: 'int climbStairs(int n)', large: [45, 0], make: (r, n) => [n] },
  71: { sig: 'String simplifyPath(String path)', large: [1000, 0], make: (r, n) => [`/${r.times(n, () => r.pick(['a', 'bc', '.', '..', '', '...', 'd_1'])).join('/')}`] },
  72: { sig: 'int minDistance(String word1, String word2)', large: [500, 0], make: (r, n) => [r.word(n - 1, letters(n)), r.word(big(n) ? n : r.int(0, n + 1), letters(n))] },
  74: { sig: 'boolean searchMatrix(int[][] matrix, int target)', large: [100, 100000], make: (r, n, v) => { const h = side(r, n), w = side(r, n + 1), a = r.sorted(r.distinct(h * w, -v - 40, v + 40)); return [r.times(h, (i) => a.slice(i * w, i * w + w)), r.int(0, 1) ? r.pick(a) : r.int(-v, v)]; } },
  75: { sig: 'void sortColors(int[] nums)', large: [300, 0], make: (r, n) => [r.ints(n, 0, 2)] },
  76: { sig: 'String minWindow(String s, String t)', note: 'Every test has at most one shortest window.', large: [50000, 0], make: (r, n) => (big(n) ? [r.word(n, abc), `${abc}${abc}zzqq`] : [r.word(n + 3, 'abcd'), r.word(r.int(1, 3), 'abcd')]), valid: ([s, t]) => { let best = Infinity, count = 0; const need = {}; for (const c of t) need[c] = (need[c] ?? 0) + 1; let left = 0, missing = t.length; for (let i = 0; i < s.length; i++) { if (need[s[i]]-- > 0) missing--; while (!missing) { if (i - left < best) { best = i - left; count = 0; } if (i - left === best) count++; if (++need[s[left++]] > 0) missing++; } } return count < 2; } },
  78: { sig: 'List<List<Integer>> subsets(int[] nums)', compare: 'sets', note: ANY, large: [10, 10], make: (r, n) => [r.distinct(min(n, n === 10 ? 10 : 5), -10, 10)], tests: 6 },
  79: { sig: 'boolean exist(char[][] board, String word)', large: [6, 0], make: (r, n) => (n === 6 ? [r.times(6, () => [...'aaaaaa']), 'aaaaaaab'] : [grid(r, r.int(1, 4), r.int(1, 4), 'abc'), r.word(r.int(1, 5), 'abc')]) },
  84: { sig: 'int largestRectangleArea(int[] heights)', large: [100000, 10000], make: (r, n, v) => [r.ints(n, 0, v)] },
  90: { sig: 'List<List<Integer>> subsetsWithDup(int[] nums)', compare: 'sets', note: ANY, large: [10, 10], make: (r, n) => [r.ints(min(n, n === 10 ? 10 : 5), -1, 3)] },
  91: { sig: 'int numDecodings(String s)', large: [60, 0], make: (r, n) => (n === 60 ? ['17263'.repeat(12)] : [r.word(n, '0112236')]) },
  92: { sig: 'ListNode reverseBetween(ListNode head, int left, int right)', large: [500, 500], make: (r, n, v) => [r.ints(n, -v, v), ...r.range(1, n)] },
  98: { sig: 'boolean isValidBST(TreeNode root)', large: [10000, 0], make: (r, n) => { const t = searchTree(r, n); if (!big(n) && r.int(0, 1)) { const i = r.int(0, t.length - 1); if (t[i] !== 'null') t[i] = String(r.int(0, n * 3)); } return [t]; } },
  100: { sig: 'boolean isSameTree(TreeNode p, TreeNode q)', large: [10000, 0], make: (r, n) => { const a = r.tree(big(n) ? n : n - 1, () => r.int(1, 9)), b = [...a]; if (!big(n) && r.int(0, 1)) return [a, r.tree(n, () => r.int(1, 2))]; return [a, b]; } },
  102: { sig: 'List<List<Integer>> levelOrder(TreeNode root)', large: [2000, 1000], make: (r, n, v) => [r.tree(big(n) ? n : n - 1, () => r.int(-v, v))] },
  103: { sig: 'List<List<Integer>> zigzagLevelOrder(TreeNode root)', large: [2000, 100], make: (r, n, v) => [r.tree(big(n) ? n : n - 1, () => r.int(-v, v))] },
  104: { sig: 'int maxDepth(TreeNode root)', large: [10000, 100], make: (r, n, v) => [r.tree(big(n) ? n : n - 1, () => r.int(-v, v))] },
  105: {
    sig: 'TreeNode buildTree(int[] preorder, int[] inorder)', large: [3000, 0],
    make: (r, n) => {
      const pre = [], order = [];
      const names = r.shuffle(r.times(n, (i) => i + 1));
      const walk = (size) => { if (!size) return; const left = r.int(0, size - 1), name = names.pop(); pre.push(name); walk(left); order.push(name); walk(size - 1 - left); };
      walk(n);
      return [pre, order];
    },
  },
  110: { sig: 'boolean isBalanced(TreeNode root)', large: [5000, 100], make: (r, n, v) => [n % 2 ? r.tree(n - 1, () => r.int(-v, v)) : searchTree(r, n)] },
  115: { sig: 'int numDistinct(String s, String t)', large: [800, 0], make: (r, n) => (big(n) ? [r.word(n, abc), r.word(4, abc)] : [r.word(n + 1, 'ab'), r.word(r.int(1, 3), 'ab')]) },
  121: { sig: 'int maxProfit(int[] prices)', large: [100000, 10000], make: (r, n, v) => [r.ints(n, 0, v)] },
  122: { sig: 'int maxProfit(int[] prices)', large: [30000, 10000], make: (r, n, v) => [r.ints(n, 0, v)] },
  124: { sig: 'int maxPathSum(TreeNode root)', large: [30000, 1000], make: (r, n, v) => [r.tree(n, () => r.int(-v, v))] },
  125: { sig: 'boolean isPalindrome(String s)', large: [100000, 0], make: (r, n) => { const half = r.word(floor(n / 2) + 1, 'abC1'); const t = `${half}${[...half].reverse().join('')}`; return [[...t].map((c) => (r.int(0, 4) ? c : r.pick([c.toUpperCase(), c.toLowerCase(), `${c}, `, `:${c}`]))).join('') + (big(n) || r.int(0, 1) ? '' : 'z')]; } },
  127: { sig: 'int ladderLength(String beginWord, String endWord, List<String> wordList)', large: [3000, 0], make: (r, n) => { const w = big(n) ? 5 : 3, few = big(n) ? 'abcdef' : 'abc', list = [...new Set(r.times(big(n) ? n : n + 5, () => r.word(w, few)))]; const begin = r.word(w, few); return [begin, r.int(0, 6) ? r.pick(list) : 'z'.repeat(w), list]; }, valid: ([a, b]) => a !== b },
  128: { sig: 'int longestConsecutive(int[] nums)', large: [100000, 60000], make: (r, n, v) => (big(n) ? [r.shuffle([...r.times(50000, (i) => i), ...r.ints(50000, -1000000, 1000000)])] : [r.ints(n - 1, -v, v)]) },
  130: { sig: 'void solve(char[][] board)', large: [200, 0], make: (r, n) => [grid(r, side(r, n), side(r, n + 1), big(n) ? 'OOX' : 'OX')] },
  131: { sig: 'List<List<String>> partition(String s)', compare: 'order', note: 'The ways may be in any order.', large: [14, 0], make: (r, n) => [r.word(min(n, 14), 'ab')] },
  134: { sig: 'int canCompleteCircuit(int[] gas, int[] cost)', note: 'Every test has at most one right start.', large: [100000, 10000], make: (r, n, v) => (big(n) ? [[...Array(n - 1).fill(1), n * 2], [...Array(n - 1).fill(2), 1]] : [r.ints(n, 0, v), r.ints(n, 0, v)]), valid: ([g, c]) => { if (g.length > 60) return true; let ok = 0; for (let s = 0; s < g.length; s++) { let t = 0, i = 0; for (; i < g.length && t >= 0; i++) t += g[(s + i) % g.length] - c[(s + i) % g.length]; ok += t >= 0; } return ok < 2; } },
  136: { sig: 'int singleNumber(int[] nums)', large: [15000, 30000], make: (r, n, v) => { const [one, ...rest] = r.distinct(n, -v - n, v + n); return [r.shuffle([one, ...rest, ...rest])]; } },
  139: { sig: 'boolean wordBreak(String s, List<String> wordDict)', large: [100, 0], make: (r, n) => (big(n) ? [`${'a'.repeat(200)}b`, ['a', 'aa', 'aaa', 'aaaa', 'aaaaa']] : breakable(r, n)) },
  141: { sig: 'boolean hasCycle(CycleList head)', note: 'The last number of the input is the place that the last node links back to, counted from 0. With -1, the list has an end.', large: [10000, 1000], make: (r, n, v) => { const a = r.ints(n - 1, -v, v); return [[...a, a.length && r.int(0, 1) ? r.int(0, a.length - 1) : -1]]; } },
  143: { sig: 'void reorderList(ListNode head)', large: [50000, 1000], make: (r, n, v) => [r.ints(n, 1, v)] },
  146: { sig: 'class LRUCache(int capacity) { int get(int key); void put(int key, int value) }', large: [50000, 3000], make: (r, n, v) => { const k = big(n) ? v : 4; return [big(n) ? 2000 : r.int(1, 3), calls(r, big(n) ? n : n + 3, () => ['get', r.int(0, k)], () => ['put', r.int(0, k), r.int(0, 99)])]; } },
  148: { sig: 'ListNode sortList(ListNode head)', large: [50000, 100000], make: (r, n, v) => [r.ints(n - 1, -v, v)] },
  150: { sig: 'int evalRPN(String[] tokens)', large: [5000, 9], make: (r, n) => { const out = []; let depth = 0; const signs = big(n) ? '+-' : '+-*'; while (out.length < n || depth > 1) { if (depth > 1 && (out.length >= n || r.int(0, 1))) { if (/^[1-9]$/.test(out[out.length - 1]) && r.int(0, 2) === 0) out.push('/'); else out.push(r.pick(signs)); depth--; } else { out.push(String(r.int(1, 9))); depth++; } } return [out]; } },
  152: { sig: 'int maxProduct(int[] nums)', large: [20000, 0], make: (r, n) => (big(n) ? [r.ints(n, -1, 1).map((x, i) => (i % 40 === 7 ? 0 : i % 40 === 9 ? -7 : x || 1))] : [r.ints(n, -3, 4)]) },
  153: { sig: 'int findMin(int[] nums)', large: [5000, 5000], make: (r, n, v) => [rotated(r, r.sorted(r.distinct(n, -v - n, v + n)))] },
  155: { sig: 'class MinStack() { void push(int val); void pop(); int top(); int getMin() }', large: [30000, 100000], make: (r, n, v) => { const out = [['push', r.int(-v, v)]]; let size = 1; while (out.length < n + 3) { const x = size ? r.int(0, 4) : 0; if (x < 2) { out.push(['push', r.int(-v, v)]); size++; } else if (x === 2) { out.push(['pop']); size--; } else out.push([x === 3 ? 'top' : 'getMin']); } return [out]; } },
  162: { sig: 'int findPeakElement(int[] nums)', compare: 'peak', note: ONE, large: [1000, 100000], make: (r, n, v) => { const a = []; while (a.length < n) { const x = r.int(-v, v); if (x !== a[a.length - 1]) a.push(x); } return [a]; } },
  167: { sig: 'int[] twoSum(int[] numbers, int target)', large: [30000, 1000], make: (r, n, v) => { if (big(n)) return [[...r.sorted(r.distinct(n - 2, -100000, 0)), 400000, 500000], 900000]; const a = r.sorted(r.distinct(max(2, n), -v - n, v + n)), [i, j] = r.distinct(2, 0, a.length - 1); return [a, a[i] + a[j]]; }, valid: ([a, t]) => { let i = 0, j = a.length - 1, c = 0; while (i < j) { const s = a[i] + a[j]; if (s === t) c++; if (s < t) i++; else j--; } return c === 1; } },
  179: { sig: 'String largestNumber(int[] nums)', large: [100, 1000000000], make: (r, n, v) => [r.ints(n, 0, big(n) ? v : r.pick([3, 40, 340]))] },
  187: { sig: 'List<String> findRepeatedDnaSequences(String s)', compare: 'order', note: ANY, large: [50000, 0], make: (r, n) => { if (big(n)) return [r.word(n, 'ACGT')]; const part = r.word(10, 'ACGT'); return [r.pick([part + r.word(n, 'AC') + part, r.word(n + 8, 'AC'), 'A'.repeat(n + 9), part.repeat(2) + part.slice(0, 3)])]; } },
  191: { sig: 'int hammingWeight(int n)', large: [0, 2147483647], make: (r, n, v) => [v > 1e6 ? v : r.int(1, v * n * n * 37)] },
  198: { sig: 'int rob(int[] nums)', large: [100, 400], make: (r, n, v) => [r.ints(n, 0, v)] },
  199: { sig: 'List<Integer> rightSideView(TreeNode root)', large: [5000, 100], make: (r, n, v) => [r.tree(big(n) ? n : n - 1, () => r.int(-v, v))] },
  200: { sig: 'int numIslands(char[][] grid)', large: [300, 0], make: (r, n) => [grid(r, side(r, n), side(r, n + 1), '01')] },
  201: { sig: 'int rangeBitwiseAnd(int left, int right)', large: [0, 2147483647], make: (r, n, v) => (v > 1e6 ? [1073741824, v] : r.range(0, r.pick([9, 60, 500]))) },
  204: { sig: 'int countPrimes(int n)', large: [3000000, 0], make: (r, n) => [n > 100 ? n : (n - 1) * r.int(1, 9)] },
  206: { sig: 'ListNode reverseList(ListNode head)', large: [5000, 5000], make: (r, n, v) => [r.ints(n - 1, -v, v)] },
  207: { sig: 'boolean canFinish(int numCourses, int[][] prerequisites)', large: [2000, 0], make: courses },
  208: { sig: 'class Trie() { void insert(String word); boolean search(String word); boolean startsWith(String prefix) }', large: [30000, 0], make: (r, n) => { const w = () => (big(n) ? r.word(r.int(1, 12), 'abcd') : r.word(r.int(1, 3), 'ab')); return [calls(r, n + 3, () => ['insert', w()], () => ['search', w()], () => ['startsWith', w()])]; } },
  209: { sig: 'int minSubArrayLen(int target, int[] nums)', large: [100000, 10000], make: (r, n, v) => [big(n) ? 200000000 : r.int(1, v * 3), r.ints(n, 1, v)] },
  210: { sig: 'int[] findOrder(int numCourses, int[][] prerequisites)', compare: 'courses', note: ONE, large: [2000, 0], make: courses },
  211: { sig: 'class WordDictionary() { void addWord(String word); boolean search(String word) }', large: [10000, 0], make: (r, n) => { const w = () => (big(n) ? r.word(r.int(1, 10), abc) : r.word(r.int(1, 3), 'ab')); const dots = (s) => { const i = r.int(0, s.length - 1); return `${s.slice(0, i)}.${s.slice(i + 1)}`; }; return [calls(r, n + 4, () => ['addWord', w()], () => ['search', w()], () => ['search', dots(w())])]; } },
  212: { sig: 'List<String> findWords(char[][] board, String[] words)', compare: 'order', note: ANY, large: [12, 0], make: (r, n) => (n === 12 ? [grid(r, 12, 12, 'abcde'), r.distinct(6000, 0, 390624).map((x) => [...x.toString(5).padStart(8, '0')].map((d) => abc[d]).join(''))] : [grid(r, r.int(1, 4), r.int(1, 4), 'abc'), [...new Set(r.times(n + 2, () => r.word(r.int(1, 4), 'abc')))]]) },
  213: { sig: 'int rob(int[] nums)', large: [100, 1000], make: (r, n, v) => [r.ints(n, 0, v)] },
  215: { sig: 'int findKthLargest(int[] nums, int k)', large: [100000, 10000], make: (r, n, v) => [r.ints(n, -v, v), r.int(1, n)] },
  217: { sig: 'boolean containsDuplicate(int[] nums)', large: [100000, 1000000000], make: (r, n, v) => [big(n) ? r.distinct(n, -v, v) : r.ints(n, 0, n * 2)] },
  221: { sig: 'int maximalSquare(char[][] matrix)', large: [200, 0], make: (r, n) => [grid(r, side(r, n), side(r, n + 1), big(n) ? '11111111111111110' : '0111')] },
  226: { sig: 'TreeNode invertTree(TreeNode root)', large: [100, 100], make: (r, n, v) => [r.tree(n - 1, () => r.int(-v, v))] },
  227: { sig: 'int calculate(String s)', large: [50000, 9], make: (r, n) => { let s = String(r.int(1, 9)), run = 0; for (let i = 1; i < n; i++) { let sign = r.pick('+-*/'); if ('*/'.includes(sign) && ++run > 3) sign = '+'; if ('+-'.includes(sign)) run = 0; s += r.pick(['', ' ']) + sign + r.pick(['', ' ']) + r.int(1, big(n) ? 9 : 20); } return [s]; } },
  230: { sig: 'int kthSmallest(TreeNode root, int k)', large: [10000, 0], make: (r, n) => [searchTree(r, n), r.int(1, n)] },
  235: { sig: 'TreeNode lowestCommonAncestor(TreeNode root, NodeOf p, NodeOf q)', note: 'The tests give p and q by their values. You return a node, and the tests show the tree below it.', large: [10000, 0], make: (r, n) => { const t = searchTree(r, max(2, n)); return [t, someValue(t, r), someValue(t, r)]; }, valid: ([, p, q]) => p !== q },
  236: { sig: 'TreeNode lowestCommonAncestor(TreeNode root, NodeOf p, NodeOf q)', note: 'The tests give p and q by their values. You return a node, and the tests show the tree below it.', large: [10000, 0], make: (r, n) => { const t = uniqueTree(r, max(2, n)); return [t, someValue(t, r), someValue(t, r)]; }, valid: ([, p, q]) => p !== q },
  238: { sig: 'int[] productExceptSelf(int[] nums)', large: [100000, 1], make: (r, n) => [big(n) ? r.times(n, (i) => (i % 9000 === 5 ? 2 : r.pick([1, -1]))) : r.ints(n + 1, -3, 5)] },
  239: { sig: 'int[] maxSlidingWindow(int[] nums, int k)', large: [100000, 10000], make: (r, n, v) => [r.ints(n, -v, v), big(n) ? 50000 : r.int(1, n)] },
  242: { sig: 'boolean isAnagram(String s, String t)', large: [50000, 0], make: (r, n) => { const s = r.word(n, letters(n)); return [s, big(n) || r.int(0, 1) ? r.shuffle([...s]).join('') : r.word(n, letters(n))]; } },
  279: { sig: 'int numSquares(int n)', large: [9999, 0], make: (r, n) => [n > 100 ? n : n * r.int(1, 12)] },
  283: { sig: 'void moveZeroes(int[] nums)', large: [10000, 100000], make: (r, n, v) => [r.ints(n, -v, v).map((x) => (r.int(0, 2) ? x : 0))] },
  287: { sig: 'int findDuplicate(int[] nums)', large: [100000, 0], make: (r, n) => { const a = r.times(n, (i) => i + 1), twice = r.pick(a), extra = big(n) ? 1 : r.int(1, n); const others = r.shuffle(a.filter((x) => x !== twice)).slice(0, n - extra); return [r.shuffle([...others, ...Array(n + 1 - others.length).fill(twice)])]; } },
  295: { sig: 'class MedianFinder() { void addNum(int num); double findMedian() }', compare: 'near', large: [50000, 100000], make: (r, n, v) => [[['addNum', r.int(-v, v)], ...calls(r, n + 2, () => ['addNum', r.int(-v, v)], () => ['findMedian'])]] },
  300: { sig: 'int lengthOfLIS(int[] nums)', large: [2500, 10000], make: (r, n, v) => [r.ints(n, -v, v)] },
  303: { sig: 'class NumArray(int[] nums) { int sumRange(int left, int right) }', large: [10000, 10000], make: (r, n, v) => [r.ints(n, -v, v), r.times(min(n + 1, 10000), () => ['sumRange', ...(big(n) ? [r.int(0, 99), n - 1] : r.range(0, n - 1))])] },
  307: { sig: 'class NumArray(int[] nums) { void update(int index, int val); int sumRange(int left, int right) }', large: [30000, 100], make: (r, n, v) => [r.ints(n, -v, v), calls(r, big(n) ? n : n + 2, () => ['update', r.int(0, n - 1), r.int(-v, v)], () => ['sumRange', ...(big(n) ? [r.int(0, 99), n - 1] : r.range(0, n - 1))])] },
  309: { sig: 'int maxProfit(int[] prices)', large: [5000, 1000], make: (r, n, v) => [r.ints(n, 0, v)] },
  312: { sig: 'int maxCoins(int[] nums)', large: [120, 100], make: (r, n, v) => [r.ints(big(n) ? n : min(n, 7), 0, v)] },
  315: { sig: 'List<Integer> countSmaller(int[] nums)', large: [50000, 10000], make: (r, n, v) => [r.ints(n, -v, v)] },
  322: { sig: 'int coinChange(int[] coins, int amount)', large: [10, 10000], make: (r, n, v) => (v > 1000 ? [[7, 83, 186, 408, 419, 53, 211, 97], 9999] : [r.distinct(r.int(1, 3), 1, 9), r.int(0, v)]) },
  329: { sig: 'int longestIncreasingPath(int[][] matrix)', large: [120, 1000000], make: (r, n, v) => { const h = side(r, n), w = side(r, n + 1); return [big(n) ? r.times(h, (i) => r.times(w, (j) => i + j)) : matrix(r, h, w, 0, v)]; } },
  337: { sig: 'int rob(TreeNode root)', large: [10000, 1000], make: (r, n, v) => [r.tree(n, () => r.int(0, v))] },
  338: { sig: 'int[] countBits(int n)', large: [100000, 0], make: (r, n) => [n > 100 ? n : n - 1] },
  347: { sig: 'int[] topKFrequent(int[] nums, int k)', compare: 'order', note: ANY, large: [100000, 1000], make: (r, n, v) => { const k = r.int(1, big(n) ? 10 : min(n, 3)), names = r.distinct(k + 2, -v - 9, v + 9); const a = names.flatMap((x, i) => Array(i < k ? r.int(3, 5) : r.int(1, 2)).fill(x)); return [r.shuffle(big(n) ? [...r.distinct(60000, 5000, 1000000), ...a.flatMap((x) => [x, x, x])] : a), k]; } },
  373: { sig: 'List<List<Integer>> kSmallestPairs(int[] nums1, int[] nums2, int k)', compare: 'pairs', note: ONE, large: [10000, 1000000], make: (r, n, v) => { const a = r.sorted(r.ints(n, -v, v)), b = r.sorted(r.ints(big(n) ? n : r.int(1, n), -v, v)); return [a, b, big(n) ? 500 : r.int(1, min(8, a.length * b.length))]; } },
  378: { sig: 'int kthSmallest(int[][] matrix, int k)', large: [250, 100], make: (r, n, v) => { const k = side(r, n), row = r.sorted(r.ints(k, 0, v)), col = r.sorted(r.ints(k, 0, v)); return [r.times(k, (i) => r.times(k, (j) => row[j] + col[i])), r.int(1, k * k)]; } },
  380: { sig: 'class RandomizedSet() { boolean insert(int val); boolean remove(int val); int getRandom() }', note: 'The tests call getRandom only while the set holds one number, because only then its answer is certain.', large: [50000, 100000], make: (r, n, v) => { const k = big(n) ? v : 3, set = new Set(), out = []; while (out.length < n + 4) { if (set.size === 1 && r.int(0, 1)) { out.push(['getRandom']); continue; } const x = r.int(1, k); if (r.int(0, 2)) { out.push(['insert', x]); set.add(x); } else { out.push(['remove', x]); set.delete(x); } } return [out]; } },
  383: { sig: 'boolean canConstruct(String ransomNote, String magazine)', large: [50000, 0], make: (r, n) => (big(n) ? [r.word(n, abc), r.word(n * 2, abc)] : [r.word(r.int(1, 4), 'abc'), r.word(n + 2, 'abc')]) },
  394: { sig: 'String decodeString(String s)', large: [100, 0], make: (r, n) => { const part = (depth) => r.times(r.int(1, 2), () => (depth && r.int(0, 2) ? `${r.int(1, 3)}[${part(depth - 1)}]` : r.word(r.int(1, 2), 'abc'))).join(''); return [big(n) ? `50[${'xy'}10[abc]]12[z${part(2)}]` : part(min(3, n - 1))]; } },
  410: { sig: 'int splitArray(int[] nums, int k)', large: [1000, 1000000], make: (r, n, v) => [r.ints(n, 0, v), r.int(1, min(n, 50))] },
  416: { sig: 'boolean canPartition(int[] nums)', large: [200, 100], make: (r, n, v) => { const a = r.ints(n, 1, big(n) ? v : 9); if (big(n) && a.reduce((x, y) => x + y) % 2) a[0]++; return [a]; } },
  417: { sig: 'List<List<Integer>> pacificAtlantic(int[][] heights)', compare: 'order', note: 'The cells may be in any order.', large: [150, 1000], make: (r, n, v) => { const h = side(r, n), w = side(r, n + 1); return [big(n) ? r.times(h, (i) => r.times(w, (j) => floor((i + j) / 3))) : matrix(r, h, w, 0, min(v, 5))]; } },
  424: { sig: 'int characterReplacement(String s, int k)', large: [100000, 0], make: (r, n) => [r.word(n, big(n) ? 'ABCDEFG' : 'ABC'), big(n) ? 20000 : r.int(0, 3)] },
  435: { sig: 'int eraseOverlapIntervals(int[][] intervals)', large: [50000, 50000], make: (r, n, v) => [spans(r, n, v)] },
  437: { sig: 'int pathSum(TreeNode root, int targetSum)', large: [1000, 5], make: (r, n) => [r.tree(big(n) ? n : n - 1, () => r.int(-3, 5)), r.int(-2, 8)] },
  442: { sig: 'List<Integer> findDuplicates(int[] nums)', compare: 'order', note: ANY, large: [100000, 0], make: (r, n) => { const names = r.shuffle(r.times(n, (i) => i + 1)), twice = r.int(0, floor(n / 2)); return [r.shuffle([...names.slice(0, twice), ...names.slice(0, n - twice)])]; } },
  451: { sig: 'String frequencySort(String s)', compare: 'frequency', note: ONE, large: [20000, 0], make: (r, n) => [r.word(n, big(n) ? `${abc}ABCDEFG0123456789` : 'aAb1')] },
  452: { sig: 'int findMinArrowShots(int[][] points)', large: [50000, 1000000], make: (r, n, v) => [spans(r, n, v).map(([a, b]) => [a - 5, b - 5])] },
  454: { sig: 'int fourSumCount(int[] nums1, int[] nums2, int[] nums3, int[] nums4)', large: [200, 1000000], make: (r, n, v) => { const m = big(n) ? 20000 : min(v, 4); return r.times(4, () => r.ints(n, -m, m)); } },
  460: { sig: 'class LFUCache(int capacity) { int get(int key); void put(int key, int value) }', large: [50000, 3000], make: (r, n, v) => { const k = big(n) ? v : 4; return [big(n) ? 2000 : r.int(1, 3), calls(r, big(n) ? n : n + 5, () => ['get', r.int(0, k)], () => ['put', r.int(0, k), r.int(0, 99)])]; } },
  493: { sig: 'int reversePairs(int[] nums)', large: [50000, 1000000000], make: (r, n, v) => [r.ints(n, big(n) ? -v : -3, v)] },
  494: { sig: 'int findTargetSumWays(int[] nums, int target)', large: [20, 50], make: (r, n) => (n === 20 ? [r.ints(20, 1, 25).map((x) => x * 2), 0] : [r.ints(min(n, 9), 0, 4), r.int(-4, 6)]) },
  496: { sig: 'int[] nextGreaterElement(int[] nums1, int[] nums2)', large: [1000, 10000], make: (r, n, v) => { const b = r.distinct(n, 0, v + n); return [r.shuffle(b).slice(0, big(n) ? n : r.int(1, n)), b]; } },
  503: { sig: 'int[] nextGreaterElements(int[] nums)', large: [10000, 1000000], make: (r, n, v) => [r.ints(n, -v, v)] },
  518: { sig: 'int change(int amount, int[] coins)', large: [6, 3000], make: (r, n, v) => (v > 1000 ? [v, [5, 50, 100, 200, 500, 25]] : [r.int(0, v), r.distinct(r.int(1, 4), 1, 9)]) },
  523: { sig: 'boolean checkSubarraySum(int[] nums, int k)', large: [50000, 1000000], make: (r, n, v) => (big(n) ? [Array(n).fill(1), 1000000] : [r.ints(n, 0, v), r.int(1, 9)]) },
  525: { sig: 'int findMaxLength(int[] nums)', large: [100000, 0], make: (r, n) => [r.ints(n, 0, 1)] },
  542: { sig: 'int[][] updateMatrix(int[][] mat)', large: [100, 0], make: (r, n) => { const a = matrix(r, side(r, n), side(r, n + 1), 0, 9).map((row) => row.map((x) => (x < (big(n) ? 1 : 3) ? 0 : 1))); a[r.int(0, a.length - 1)][0] = 0; return [a]; } },
  543: { sig: 'int diameterOfBinaryTree(TreeNode root)', large: [10000, 100], make: (r, n, v) => [r.tree(n, () => r.int(-v, v))] },
  547: { sig: 'int findCircleNum(int[][] isConnected)', large: [200, 0], make: (r, n) => { const a = r.times(n, (i) => r.times(n, (j) => Number(i === j))); if (n > 1) for (const [i, j] of r.links(n, floor(n * 0.6))) a[i][j] = a[j][i] = 1; return [a]; } },
  560: { sig: 'int subarraySum(int[] nums, int k)', large: [20000, 10], make: (r, n, v) => [r.ints(n, -min(v, 5), min(v, 5)), r.int(-3, 6)] },
  567: { sig: 'boolean checkInclusion(String s1, String s2)', large: [10000, 0], make: (r, n) => (big(n) ? [`${'ab'.repeat(2000)}c`, 'ab'.repeat(5000)] : [r.word(r.int(1, 3), 'abc'), r.word(n, 'abc')]) },
  621: { sig: 'int leastInterval(char[] tasks, int n)', large: [10000, 0], make: (r, n) => [[...r.word(n, big(n) ? 'ABCDEFGHIJ' : 'ABC')], big(n) ? 40 : r.int(0, 3)] },
  636: { sig: 'int[] exclusiveTime(int n, List<String> logs)', large: [250, 0], make: (r, n) => { const k = min(n, 100), logs = [], open = []; let time = 0, last = 'end'; const total = big(n) ? 250 : min(n, 4); let started = 0; while (started < total || open.length) { const start = started < total && (!open.length || r.int(0, 1)); if (start) { time += r.int(1, 3); if (!logs.length) time = 0; const id = r.int(0, k - 1); open.push(id); logs.push(`${id}:start:${time}`); started++; last = 'start'; } else { time += last === 'start' ? r.int(0, 3) : r.int(1, 3); logs.push(`${open.pop()}:end:${time}`); last = 'end'; } } return [k, logs]; } },
  643: { sig: 'double findMaxAverage(int[] nums, int k)', compare: 'near', large: [100000, 10000], make: (r, n, v) => [r.ints(n, -v, v), big(n) ? 40000 : r.int(1, n)] },
  647: { sig: 'int countSubstrings(String s)', large: [1000, 0], make: (r, n) => [r.word(n, 'ab')] },
  662: { sig: 'int widthOfBinaryTree(TreeNode root)', large: [3000, 100], make: (r, n, v) => [r.tree(n, () => r.int(-v, v))] },
  678: { sig: 'boolean checkValidString(String s)', large: [100, 0], make: (r, n) => (big(n) ? [`${'('.repeat(33)}${'*'.repeat(34)}${')'.repeat(33)}`] : [r.word(n, '()*')]) },
  680: { sig: 'boolean validPalindrome(String s)', large: [100000, 0], make: (r, n) => { const half = r.word(Math.ceil(n / 2), letters(n)), t = [...half, ...[...half].reverse()]; if (r.int(0, 3) || big(n)) t.splice(r.int(0, t.length), 0, 'z'); if (!big(n) && r.int(0, 1)) t.splice(r.int(0, t.length), 0, 'y'); return [t.join('')]; } },
  684: { sig: 'int[] findRedundantConnection(int[][] edges)', large: [1000, 0], make: (r, n) => { const k = max(3, n), tree = r.connected(k, 0), have = new Set(tree.map(pairKey)); let extra; do extra = r.links(k, 1)[0]; while (have.has(pairKey(extra))); return [r.shuffle([...tree, extra]).map(([a, b]) => [min(a, b) + 1, max(a, b) + 1])]; } },
  692: { sig: 'List<String> topKFrequent(String[] words, int k)', large: [500, 0], make: (r, n) => { const a = r.times(n + 2, () => r.word(r.int(1, 2), 'abc')); return [a, r.int(1, new Set(a).size)]; } },
  695: { sig: 'int maxAreaOfIsland(int[][] grid)', large: [50, 0], make: (r, n) => (n === 50 ? [matrix(r, 50, 50, 0, 1)] : [matrix(r, side(r, n), side(r, n + 1), 0, 1)]) },
  698: { sig: 'boolean canPartitionKSubsets(int[] nums, int k)', large: [15, 1000], make: (r, n, v) => { const k = r.int(1, min(n, 4)); if (n === 15) { const parts = r.times(3, () => r.ints(5, 1, v)), most = max(...parts.map((p) => p.reduce((a, b) => a + b))); return [r.shuffle(parts.flatMap((p) => [...p, most + 1 - p.reduce((a, b) => a + b)])), 3]; } const a = r.ints(min(n, 8), 1, 5), left = a.reduce((x, y) => x + y) % k; if (left) a[0] += k - left; return [a, k]; } },
  703: { sig: 'class KthLargest(int k, int[] nums) { int add(int val) }', large: [10000, 10000], make: (r, n, v) => { const k = big(n) ? 5000 : r.int(1, n); return [k, r.ints(k - 1 + (big(n) ? 10 : r.int(0, 2)), -v, v), r.times(n, () => ['add', r.int(-v, v)])]; } },
  704: { sig: 'int search(int[] nums, int target)', large: [10000, 10000], make: (r, n, v) => { const a = r.sorted(r.distinct(n, -v - n, v + n)); return [a, r.int(0, 2) ? r.pick(a) : r.int(-v, v)]; } },
  714: { sig: 'int maxProfit(int[] prices, int fee)', large: [50000, 10000], make: (r, n, v) => [r.ints(n, 1, v), r.int(0, floor(v / 4))] },
  721: {
    sig: 'List<List<String>> accountsMerge(List<List<String>> accounts)', compare: 'order', note: 'The accounts may be in any order.', large: [1000, 0],
    make: (r, n) => {
      const people = max(1, floor(n / 2)), names = r.times(people, () => r.pick(['Ada', 'Ben', 'Cleo', 'Dev']));
      return [r.times(n, () => { const p = r.int(0, people - 1); return [names[p], ...new Set(r.times(r.int(1, 3), () => `m${p}${r.pick('abcde')}@x.com`))]; })];
    },
  },
  733: { sig: 'int[][] floodFill(int[][] image, int sr, int sc, int color)', large: [50, 0], make: (r, n) => { const h = n === 50 ? 50 : side(r, n), w = n === 50 ? 50 : side(r, n + 1); return [matrix(r, h, w, 0, 1), r.int(0, h - 1), r.int(0, w - 1), r.int(0, 2)]; } },
  735: { sig: 'int[] asteroidCollision(int[] asteroids)', large: [10000, 1000], make: (r, n, v) => [r.ints(n + 1, 1, v).map((x) => (r.int(0, 1) ? x : -x))] },
  739: { sig: 'int[] dailyTemperatures(int[] temperatures)', large: [100000, 100], make: (r, n) => [big(n) ? r.times(n, (i) => (i < n - 1 ? 99 - floor(i / 1500) : 100)) : r.ints(n, 30, 40)] },
  743: { sig: 'int networkDelayTime(int[][] times, int n, int k)', large: [100, 100], make: (r, n, v) => { const k = max(2, n); return [once(weighted(r, k, big(n) ? 5000 : k * 2, min(v, 100)), ([a, b]) => `${a} ${b}`).map(([a, b, w]) => [a + 1, b + 1, w]), k, r.int(1, k)]; } },
  752: { sig: 'int openLock(String[] deadends, String target)', large: [500, 0], make: (r, n) => { const target = big(n) ? '5555' : `00${r.word(2, '0123789')}`; return [big(n) ? r.times(n, () => r.word(4, '0123456789')).filter((x) => x !== target && x !== '0000') : r.pick([[], ['0001', '0100'], ['0000'], ['0010', '0009', '0101'], ['1000', '9000', '0100', '0900', '0010', '0090', '0001', '0009']]).filter((x) => x !== target), target]; }, valid: ([, t]) => t !== '0000' },
  763: { sig: 'List<Integer> partitionLabels(String s)', large: [500, 0], make: (r, n) => [big(n) ? [...abc].map((c, i) => r.word(19, abc.slice(floor(i / 5) * 5, floor(i / 5) * 5 + 5))).join('') : r.word(n + 2, 'abcdef')] },
  767: { sig: 'String reorganizeString(String s)', compare: 'spread', note: `${ONE} If there is none, return "".`, large: [500, 0], make: (r, n) => [r.word(n, letters(n))] },
  778: { sig: 'int swimInWater(int[][] grid)', large: [50, 0], make: (r, n) => { const k = n === 50 ? 50 : side(r, n), a = r.shuffle(r.times(k * k, (i) => i)); return [r.times(k, (i) => a.slice(i * k, i * k + k))]; } },
  785: { sig: 'boolean isBipartite(int[][] graph)', large: [100, 0], make: (r, n) => { const k = max(2, n), a = r.times(k, () => []); for (const [x, y] of once(r.links(k, big(n) ? 1000 : k), pairKey)) { if (big(n) && (x + y) % 2 === 0) continue; a[x].push(y); a[y].push(x); } return [a]; } },
  787: { sig: 'int findCheapestPrice(int n, int[][] flights, int src, int dst, int k)', large: [100, 10000], make: (r, n, v) => { const k = max(2, n), [a, b] = r.distinct(2, 0, k - 1); return [k, once(weighted(r, k, big(n) ? 4000 : k * 2, v), ([x, y]) => `${x} ${y}`), a, b, r.int(0, k > 3 ? 3 : 1)]; } },
  863: { sig: 'List<Integer> distanceK(TreeNode root, NodeOf target, int k)', compare: 'order', note: `${ANY} The tests give the target by its value.`, large: [500, 0], make: (r, n) => { const t = uniqueTree(r, n); return [t, someValue(t, r), r.int(0, big(n) ? 6 : 3)]; } },
  875: { sig: 'int minEatingSpeed(int[] piles, int h)', large: [10000, 1000000000], make: (r, n, v) => [r.ints(n, 1, v), n + r.int(0, n * 2)] },
  876: { sig: 'ListNode middleNode(ListNode head)', large: [100, 100], make: (r, n, v) => [r.ints(n, 1, v)] },
  901: { sig: 'class StockSpanner() { int next(int price) }', large: [50000, 0], make: (r, n, v) => [r.times(n, (i) => ['next', big(n) ? i + 1 : r.int(1, v)])] },
  904: { sig: 'int totalFruit(int[] fruits)', large: [100000, 0], make: (r, n) => [big(n) ? r.times(n, (i) => (i < 80000 ? i % 2 : r.int(0, 9))) : r.ints(n, 0, 3)] },
  912: { sig: 'int[] sortArray(int[] nums)', large: [50000, 50000], make: (r, n, v) => [r.ints(n, -v, v)] },
  930: { sig: 'int numSubarraysWithSum(int[] nums, int goal)', large: [30000, 0], make: (r, n) => [r.ints(n, 0, 1), big(n) ? 7000 : r.int(0, 3)] },
  973: { sig: 'int[][] kClosest(int[][] points, int k)', compare: 'order', note: ANY, large: [10000, 10000], make: (r, n, v) => { const pts = r.times(n, () => [r.int(-v, v), r.int(-v, v)]), seen = new Set(), a = pts.filter(([x, y]) => !seen.has(x * x + y * y) && seen.add(x * x + y * y)); return [a, r.int(1, a.length)]; } },
  974: { sig: 'int subarraysDivByK(int[] nums, int k)', large: [30000, 10000], make: (r, n, v) => [r.ints(n, -v, v), big(n) ? 7 : r.int(2, 6)] },
  981: { sig: 'class TimeMap() { void set(String key, String value, int timestamp); String get(String key, int timestamp) }', large: [40000, 0], make: (r, n) => { let time = 0; const key = () => (big(n) ? 'k' : r.pick(['a', 'b'])); return [calls(r, n + 4, () => { time += r.int(1, 3); return ['set', key(), r.word(3, abc), time]; }, () => ['get', key(), r.int(1, time + 2)])]; } },
  986: { sig: 'int[][] intervalIntersection(int[][] firstList, int[][] secondList)', large: [1000, 50], make: (r, n, v) => [apart(r, n - 1, min(v, 50)), apart(r, n, min(v, 50))] },
  990: { sig: 'boolean equationsPossible(String[] equations)', large: [500, 0], make: (r, n) => [r.times(n, () => { const [a, b] = big(n) ? [abc[r.int(0, 25)], abc[r.int(0, 25)]] : [r.pick('abcd'), r.pick('abcd')]; return big(n) ? ((abc.indexOf(a) + abc.indexOf(b)) % 2 ? `${a}!=${b}` : `${a}==${b}`) : `${a}${r.pick(['==', '==', '!='])}${b}`; })] },
  992: { sig: 'int subarraysWithKDistinct(int[] nums, int k)', large: [20000, 0], make: (r, n) => [r.ints(n, 1, big(n) ? 300 : min(n, 4)), big(n) ? 200 : r.int(1, min(n, 3))] },
  994: { sig: 'int orangesRotting(int[][] grid)', large: [10, 0], make: (r, n) => [r.times(n === 10 ? 10 : side(r, n), () => r.ints(4, 0, 5).map((x) => [0, 1, 1, 1, 1, 2][x]))] },
  1004: { sig: 'int longestOnes(int[] nums, int k)', large: [100000, 0], make: (r, n) => [r.ints(n, 0, 1), big(n) ? 20000 : r.int(0, 3)] },
  1011: { sig: 'int shipWithinDays(int[] weights, int days)', large: [50000, 500], make: (r, n, v) => [r.ints(n, 1, v), r.int(1, big(n) ? 3000 : n)] },
  1046: { sig: 'int lastStoneWeight(int[] stones)', large: [30, 1000], make: (r, n, v) => [r.ints(n, 1, v)] },
  1091: { sig: 'int shortestPathBinaryMatrix(int[][] grid)', large: [100, 0], make: (r, n) => { const k = side(r, n); const a = matrix(r, k, k, 0, 9).map((row) => row.map((x) => Number(x < 3))); if (big(n) || r.int(0, 4)) { a[0][0] = 0; a[k - 1][k - 1] = 0; } return [a]; } },
  1109: { sig: 'int[] corpFlightBookings(int[][] bookings, int n)', large: [20000, 10000], make: (r, n, v) => [r.times(big(n) ? n : r.int(1, 5), () => [...r.range(1, n), r.int(1, v)]), n] },
  1143: { sig: 'int longestCommonSubsequence(String text1, String text2)', large: [1000, 0], make: (r, n) => [r.word(n, letters(n)), r.word(big(n) ? n : r.int(1, n + 1), letters(n))] },
  1192: { sig: 'List<List<Integer>> criticalConnections(int n, List<List<Integer>> connections)', compare: 'sets', note: ANY, large: [20000, 0], make: (r, n) => { const k = max(2, n); return [k, once(r.connected(k, big(n) ? 10000 : r.int(0, 3)), pairKey)]; } },
  1235: { sig: 'int jobScheduling(int[] startTime, int[] endTime, int[] profit)', large: [50000, 1000000], make: (r, n, v) => { const a = r.times(n, () => { const s = r.int(1, v); return [s, s + r.int(1, big(n) ? 3000 : v)]; }); return [a.map((x) => x[0]), a.map((x) => x[1]), r.ints(n, 1, big(n) ? 10000 : 20)]; } },
  1248: { sig: 'int numberOfSubarrays(int[] nums, int k)', large: [50000, 1000], make: (r, n, v) => [r.ints(n, 1, v), big(n) ? 9000 : r.int(1, min(n, 3))] },
  1249: { sig: 'String minRemoveToMakeValid(String s)', compare: 'removed', note: ONE, large: [20000, 0], make: (r, n) => [r.word(n, '(())ab')] },
  1319: { sig: 'int makeConnected(int n, int[][] connections)', large: [50000, 0], make: (r, n) => { const k = max(2, n); return [k, once(r.links(k, big(n) ? 60000 : r.int(1, k + 1)), pairKey)]; } },
  1392: { sig: 'String longestPrefix(String s)', large: [100000, 0], make: (r, n) => [big(n) ? `${'ab'.repeat(n / 2 - 1)}a` : r.word(n, 'ab')] },
  1456: { sig: 'int maxVowels(String s, int k)', large: [100000, 0], make: (r, n) => [r.word(n, letters(n, 'abcei')), big(n) ? 40000 : r.int(1, n)] },
  1568: { sig: 'int minDays(int[][] grid)', large: [30, 0], make: (r, n) => (n === 30 ? [r.times(30, (i) => r.times(30, (j) => Number(j !== 15 || i % 2 === 0)))] : [r.times(side(r, n), () => r.ints(min(n, 4), 0, 3).map((x) => Number(x > 0)))]) },
  1584: { sig: 'int minCostConnectPoints(int[][] points)', large: [500, 1000000], make: (r, n, v) => { const pts = r.times(n, () => [r.int(-v, v), r.int(-v, v)]); return [once(pts)]; } },
  1631: { sig: 'int minimumEffortPath(int[][] heights)', large: [100, 1000000], make: (r, n, v) => [matrix(r, side(r, n), side(r, n + 1), 1, v)] },
  1929: { sig: 'int[] getConcatenation(int[] nums)', large: [1000, 1000], make: (r, n, v) => [r.ints(n, 1, v)] },
  2115: {
    sig: 'List<String> findAllRecipes(String[] recipes, List<List<String>> ingredients, String[] supplies)', compare: 'order', note: ANY, large: [100, 0],
    make: (r, n) => { const k = min(n, 100), items = 'pqstuv', names = r.times(k, (i) => `r${i}`), order = r.shuffle(names); return [names, names.map((x) => [...new Set([...r.times(r.int(1, 2), () => r.pick(items)), ...(r.int(0, 1) ? [r.pick(order)] : [])])].filter((y) => y !== x)), [...'pqstu']]; },
    valid: ([, needs]) => needs.every((x) => x.length),
  },
  2406: { sig: 'int minGroups(int[][] intervals)', large: [50000, 1000000], make: (r, n, v) => [r.times(n, () => { const s = r.int(1, v); return [s, s + r.int(0, big(n) ? 2000 : 5)]; })] },
};

/** These have no tests: they copy a structure, turn one into text, or give a random answer. */
export const WITHOUT_TESTS = {
  133: 'copies a graph', 138: 'copies a list with extra links', 297: 'lets you choose your own text form', 528: 'has a random answer',
};
