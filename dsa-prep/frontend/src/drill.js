// Chooses the cards of the pattern drill. No React in here.
import cards from './content/cards.json';
import { CARDS_A_DAY, answeredToday, learnedPatterns } from './extras.js';
import { randomSource } from './judge/random.js';
import { PATTERNS, isoOf } from './plan.js';

const seedOf = (text) => [...text].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

/** Pairs that could both be right for some cards, so one is never offered as a wrong answer to the other. */
const CLOSE = new Set(`hash-prefix hash-sort hash-trie hash-bits hash-string hash-design hash-window hash-math hash-twoptr hash-uf hash-graph
  prefix-window prefix-matrix prefix-dp1 twoptr-window twoptr-list twoptr-sort twoptr-greedy twoptr-string twoptr-bsearch twoptr-interval
  window-string window-design window-dp1 stack-greedy stack-design stack-dp1 stack-string bsearch-matrix bsearch-greedy bsearch-math bsearch-design bsearch-dp1
  list-sort list-design list-tree sort-heap sort-interval sort-greedy sort-matrix tree-graph tree-list tree-dp1 tree-backtrack trie-string trie-bits trie-design trie-backtrack
  heap-greedy heap-interval heap-design heap-path interval-greedy greedy-dp1 greedy-dp2 greedy-path backtrack-dp1 backtrack-dp2 backtrack-graph backtrack-bits backtrack-math
  graph-uf graph-path graph-dp2 graph-matrix uf-path uf-interval path-dp1 path-dp2 dp1-dp2 dp1-math dp2-string dp2-math dp2-interval bits-math math-string string-backtrack string-dp1
  matrix-graph matrix-tree`.split(/\s+/));
const isClose = (a, b) => CLOSE.has(`${a}-${b}`) || CLOSE.has(`${b}-${a}`);

function cardOf(id) {
  const [pattern, number] = id.split('-');
  const [text, why] = cards[pattern][number - 1];
  const random = randomSource(seedOf(id + isoOf(new Date())));
  const wrong = random.shuffle(Object.keys(PATTERNS).filter((key) => key !== pattern && !isClose(key, pattern))).slice(0, 3);
  return { id, pattern, text, why, options: random.shuffle([pattern, ...wrong]) };
}

/** Today's cards: first those already answered today, then wrong ones from earlier days, new ones, and the oldest. */
export function cardsOfToday(progress) {
  const answered = answeredToday(progress).slice(0, CARDS_A_DAY);
  const random = randomSource(seedOf(isoOf(new Date())));
  const others = random.shuffle(learnedPatterns(progress).flatMap((key) => cards[key].map((_, i) => `${key}-${i + 1}`)))
    .filter((id) => !answered.includes(id));
  const rank = (id) => {
    const last = progress.cards[id];
    return !last ? 1 : last.correct ? 2 + last.at : 0;
  };
  others.sort((a, b) => rank(a) - rank(b));
  return [...answered, ...others].slice(0, CARDS_A_DAY).map(cardOf);
}
