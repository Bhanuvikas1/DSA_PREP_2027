// One flat drawing for each topic and for some pages, about its idea. They stand on the lower edge of a coloured block.
// They only decorate, so screen readers skip them. The styles give the parts their colours.
const W = 960, H = 240;
const times = (n, make) => Array.from({ length: n }, (_, i) => make(i));

const Block = ({ x, y, w = 72, h = w, r = 14, c = 'a', children }) => (
  <g>
    <rect className={c} x={x} y={y} width={w} height={h} rx={r} />
    {children !== undefined && <text x={x + w / 2} y={y + h / 2 + 11} textAnchor="middle">{children}</text>}
  </g>
);
const Ball = ({ x, y, r = 26, c = 'a', children }) => (
  <g>
    <circle className={c} cx={x} cy={y} r={r} />
    {children !== undefined && <text x={x} y={y + 11} textAnchor="middle">{children}</text>}
  </g>
);
const Line = ({ d, c = 'l' }) => <path className={c} d={d} />;
/** Lines from each node to its parent, then the nodes: [x, y, parent, colour, text]. */
const Tree = ({ nodes, r = 27 }) => (
  <>
    <Line d={nodes.filter((n) => n[2] !== null).map(([x, y, p]) => `M${nodes[p][0]} ${nodes[p][1]}L${x} ${y}`).join('')} />
    {nodes.map(([x, y, , c, text], i) => <Ball key={i} x={x} y={y} r={r} c={c}>{text}</Ball>)}
  </>
);

/** Rain between walls: the most famous problem for two pointers. */
function Rain() {
  const walls = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];
  const level = (i) => Math.min(Math.max(...walls.slice(0, i + 1)), Math.max(...walls.slice(i)));
  return walls.map((h, i) => (
    <g key={i}>
      {level(i) > h && <rect className="b" x={i * 80 - 0.5} y={H - level(i) * 74} width="81" height={(level(i) - h) * 74 + 12} />}
      {h > 0 && <Block x={i * 80 + 1} y={H - h * 74} w={78} h={h * 74 + 20} />}
    </g>
  ));
}

const Buckets = () => (
  <>
    {times(8, (i) => <Line key={i} c="l thick" d={`M${i * 118 + 24} 130v110M${i * 118 + 112} 130v110`} />)}
    {[[0, 1], [1, 2], [3, 1], [4, 3], [6, 2], [7, 1]].flatMap(([b, n]) => times(n, (j) => <Ball key={`${b}${j}`} x={b * 118 + 68} y={208 - j * 62} r={29} c={b === 4 && j === 2 ? 'c' : j % 2 ? 'b' : 'a'} />))}
    <Ball x={304} y={62} r={29} c="c" /><Line c="l" d="M304 104v40m-14-14 14 16 14-16" />
  </>
);

const Sums = () => times(11, (i) => (
  <g key={i}><Block x={i * 87 + 4} y={H - 22 - i * 19} w={78} h={i * 19 + 40} c={i > 3 && i < 8 ? 'b' : 'a'} /><Block x={i * 87 + 4} y={H - 22 - i * 19} w={78} h={24} r={10} c="c" /></g>
));

const Window = () => (
  <>
    {[...'abcabcbbcadb'].map((letter, i) => <Block key={i} x={i * 80 + 4} y={110} w={72} c={i > 3 && i < 8 ? 'b' : 'a'}>{letter}</Block>)}
    <rect className="frame" x="314" y="92" width="332" height="108" rx="26" /><Line d="M668 146h54m-18-18 20 18-20 18" />
  </>
);

const Stacks = () => [[60, 3], [300, 5], [540, 2], [760, 4]].map(([x, n], s) => times(n, (i) => <Block key={`${s}${i}`} x={x + (i % 2) * 8} y={H - 40 * (i + 1)} w={170} h={35} r={16} c={i === n - 1 ? 'c' : i % 2 ? 'b' : 'a'} />));

const Halves = () => (
  <>
    {times(13, (i) => <Block key={i} x={i * 74 + 2} y={H - 38 - i * 15} w={66} h={i * 15 + 60} c={i === 6 ? 'c' : i < 6 ? 'a faint' : 'a'} />)}
    <Ball x={477} y={70} r={44} c="ring" /><Line c="l thick" d="M508 101l34 32" />
  </>
);

const Chain = () => times(5, (i) => (
  <g key={i}><Block x={i * 194 + 10} y={118 + (i % 2) * 24} w={126} h={82} r={22} c={i === 2 ? 'c' : 'a'}>{[4, 8, 15, 16, 23][i]}</Block>{i < 4 && <Line d={`M${i * 194 + 142} ${159 + (i % 2) * 24}q26 ${i % 2 ? -18 : 18} 50 ${i % 2 ? -24 : 24}`} />}<Ball x={i * 194 + 136} y={159 + (i % 2) * 24} r={10} c="b" /></g>
));

const Sorting = () => (
  <>
    {[2, 5, 1, 4, 7, 3, 8, 6, 9, 10].map((h, i) => <Block key={i} x={i * 96 + 4} y={H - h * 19} w={82} h={h * 19 + 20} c={i === 1 || i === 5 ? 'c' : i > 7 ? 'b' : 'a'} />)}
    <Line d="M141 128C170 10 480 10 521 158m-20-14 21 18 15-22M127 116l14 14 16-14" />
  </>
);

const Branches = () => <Tree nodes={[[480, 36, null, 'c'], [250, 98, 0, 'a'], [710, 98, 0, 'b'], [130, 160, 1, 'a'], [370, 160, 1, 'a'], [590, 160, 2, 'b'], [830, 160, 2, 'a'], [70, 216, 3, 'a'], [190, 216, 3, 'a'], [430, 216, 4, 'a'], [530, 216, 5, 'b'], [770, 216, 6, 'a'], [890, 216, 6, 'a']]} />;
const Letters = () => <Tree r={30} nodes={[[60, 130, null, 'a'], [220, 70, 0, 'b', 'c'], [220, 190, 0, 'a', 'd'], [390, 70, 1, 'b', 'a'], [390, 190, 2, 'a', 'o'], [560, 36, 3, 'c', 't'], [560, 112, 3, 'b', 'r'], [560, 190, 4, 'a', 'g'], [730, 112, 6, 'b', 'd'], [890, 112, 8, 'c', 's']]} />;
const Pile = () => [1, 2, 3, 4].flatMap((n, row) => times(n * 2 - 1, (i) => <Ball key={`${row}${i}`} x={480 + (i - n + 1) * 92} y={38 + row * 58} r={row ? 30 : 34} c={row === 0 ? 'c' : row % 2 ? 'b' : 'a'}>{row === 0 ? 1 : undefined}</Ball>));
const Slots = () => [[20, 0, 260, 'a'], [220, 1, 200, 'b'], [330, 0, 180, 'a'], [470, 1, 250, 'c'], [590, 0, 320, 'a'], [90, 2, 270, 'a'], [410, 2, 130, 'b'], [640, 2, 280, 'a']].map(([x, row, w, c]) => <Block key={`${x}`} x={x} y={42 + row * 66} w={w} h={50} r={25} c={c} />);
const Coins = () => [6, 5, 5, 3, 2, 1, 1].map((n, i) => times(n, (j) => <g key={`${i}${j}`}><Block x={i * 136 + 14} y={H - 34 * (j + 1)} w={112} h={30} r={15} c={j === n - 1 ? 'c' : 'a'} /></g>));

const Queens = () => (
  <>
    {times(48, (i) => <Block key={i} x={(i % 12) * 80} y={Math.floor(i / 12) * 80 - 80} w={80} r={0} c={(i + Math.floor(i / 12)) % 2 ? 'a' : 'a faint'} />)}
    {[[1, 1], [3, 3], [5, 2], [8, 1], [10, 3]].map(([x, y], i) => <path key={i} className={i === 2 ? 'c' : 'b'} d={`M${x * 80 + 14} ${y * 80 - 16}l-4-42 18 16 12-24 12 24 18-16-4 42z`} />)}
  </>
);

const NODES = [[50, 150], [170, 60], [190, 200], [330, 120], [470, 40], [490, 196], [640, 110], [780, 40], [790, 200], [910, 120]];
const EDGES = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [6, 7], [6, 8], [7, 9], [8, 9], [2, 5], [4, 7]];
const join = (pairs) => pairs.map(([p, q]) => `M${NODES[p]}L${NODES[q]}`).join('');
const Network = () => <><Line d={join(EDGES)} />{NODES.map(([x, y], i) => <Ball key={i} x={x} y={y} r={i === 3 ? 38 : 28} c={i === 3 ? 'c' : [1, 2, 4, 5].includes(i) ? 'b' : 'a'} />)}</>;
const Route = () => <><Line d={join(EDGES)} /><Line c="l hot" d={join([[0, 1], [1, 3], [3, 5], [5, 6], [6, 7], [7, 9]])} />{NODES.map(([x, y], i) => <Ball key={i} x={x} y={y} r={i === 0 || i === 9 ? 38 : 26} c={i === 0 || i === 9 ? 'c' : [1, 3, 5, 6, 7].includes(i) ? 'b' : 'a'} />)}</>;

const Islands = () => [[20, 260, 'a'], [320, 200, 'a'], [560, 380, 'a']].map(([x, w, c], n) => (
  <g key={n}><Block x={x} y={86} w={w} h={190} r={80} c={c} />{times([3, 2, 4][n], (i) => <Ball key={i} x={x + 62 + i * 78} y={i % 2 ? 190 : 146} r={26} c={i ? 'b' : 'c'} />)}</g>
));

const Stairs = () => (
  <>
    {times(8, (i) => <Block key={i} x={i * 120 + 2} y={H - 26 - i * 22} w={114} h={i * 22 + 60} r={12} c={i === 7 ? 'b' : 'a'} />)}
    {[0, 1, 3, 5].map((i) => { const n = i ? 2 : 1, x = i * 120 + 60, y = H - 40 - i * 22; return <Line key={i} d={`M${x} ${y}q${n * 60} ${-70 - n * 12} ${n * 120} ${-n * 22}`} />; })}
    {[0, 1, 3, 5, 7].map((i) => <Ball key={i} x={i * 120 + 60} y={H - 44 - i * 22} r={i === 7 ? 20 : 13} c="c" />)}
  </>
);

const Table = () => times(48, (i) => { const x = i % 12, y = Math.floor(i / 12); return <Block key={i} x={x * 80 + 4} y={y * 62 - 6} w={72} h={54} r={12} c={x + y * 2 === 11 ? 'c' : x + y * 2 < 11 ? 'b' : 'a'} />; });
const Switches = () => [1, 0, 1, 1, 0, 0, 1, 0].map((on, i) => <g key={i}><Block x={i * 120 + 14} y={56} w={92} h={164} r={46} c={on ? 'b' : 'a'} /><Ball x={i * 120 + 60} y={on ? 102 : 174} r={36} c={on ? 'c' : 'd'}>{on}</Ball></g>);
const Range = () => <>{times(48, (i) => { const x = i % 12, y = Math.floor(i / 12); return <Block key={i} x={x * 80 + 4} y={y * 62 - 6} w={72} h={54} r={12} c={x > 3 && x < 9 && y > 0 && y < 3 ? 'b' : 'a'} />; })}<rect className="frame" x="316" y="48" width="408" height="134" rx="22" /></>;
const Primes = () => times(24, (i) => <Ball key={i} x={(i % 12) * 80 + 40} y={Math.floor(i / 12) * 88 + 92} r={34} c={[2, 3, 5, 7, 11, 13, 17, 19, 23].includes(i + 2) ? 'c' : 'a'}>{i + 2}</Ball>);
const Match = () => <>{[...'abacababcaba'].map((t, i) => <Block key={i} x={i * 80 + 4} y={52} c={i > 3 && i < 9 ? 'b' : 'a'}>{t}</Block>)}{[...'ababc'].map((t, i) => <Block key={i} x={(i + 4) * 80 + 4} y={142} c="c">{t}</Block>)}</>;
const Drawers = () => times(3, (i) => <g key={i}><Block x={i * 320 + 14} y={40} w={290} h={240} r={26} c="a" />{times(3, (j) => { const open = i === 1 && j === 1; return <g key={j}><Block x={i * 320 + (open ? 14 : 36)} y={62 + j * 60} w={open ? 290 : 246} h={48} r={12} c={open ? 'c' : 'b'} /><Block x={i * 320 + 134} y={82 + j * 60} w={50} h={9} r={5} c="d" /></g>; })}</g>);

// For the pages that are not about one topic
const Trophies = () => [[150, 118, 'b', 2], [480, 172, 'c', 1], [800, 88, 'a', 3]].map(([x, h, c, place]) => (
  <g key={place}><Block x={x - 120} y={H - h + 40} w={240} h={h} r={18} c="a">{place}</Block><path className={c} d={`M${x - 42} ${H - h - 44}h84v20c0 32-18 42-34 44v12h22v14h-60v-14h22v-12c-16-2-34-12-34-44z`} /></g>
));
const Loop = () => <><Line c="l wide" d="M300 200c-190 0-190-130 0-130 150 0 210 130 360 130 190 0 190-130 0-130-150 0-210 130-360 130z" />{[[300, 70, 'c'], [480, 135, 'b'], [660, 200, 'c'], [160, 130, 'a'], [800, 140, 'b']].map(([x, y, c]) => <Ball key={x} x={x} y={y} r={30} c={c} />)}</>;
const Cards = () => [[90, -12, 'a'], [290, 6, 'b'], [480, -4, 'c'], [670, 9, 'a'], [850, -7, 'b']].map(([x, turn, c], i) => <g key={i} transform={`rotate(${turn} ${x} 220)`}><Block x={x - 76} y={60} w={152} h={220} r={24} c={c}>?</Block></g>);
const Pages = () => times(12, (i) => { const x = i % 6, y = Math.floor(i / 6); return <g key={i}><Block x={x * 160 + 8} y={y * 104 + 36} w={144} h={92} r={20} c={i < 5 ? 'b' : i === 5 ? 'c' : 'a'} />{i < 5 && <Line d={`M${x * 160 + 58} ${y * 104 + 82}l16 16 30-32`} />}</g>; });
const People = () => [[130, 'a'], [360, 'b'], [600, 'c'], [830, 'a']].map(([x, c], i) => <g key={x}><path className={c} d={`M${x - 88} 260c0-76 40-100 88-100s88 24 88 100z`} /><Ball x={x} y={104} r={44} c={c} />{i === 1 && <path className="d" d="M430 20h100q18 0 18 18v28q0 18-18 18h-70l-26 22v-22q-20 0-20-18V38q0-18 16-18z" />}</g>);
const Servers = () => <><Line d="M480 90v50M170 190v-50h620v50M480 140v50" /><Block x={390} y={24} w={180} h={70} r={22} c="c" />{[80, 390, 700].map((x, i) => <g key={x}><Block x={x} y={172} w={180} h={90} r={22} c={i === 1 ? 'b' : 'a'} />{times(3, (j) => <Ball key={j} x={x + 34 + j * 26} y={204} r={8} c="d" />)}</g>)}</>;
const Bricks = () => [[0, 3, 'a'], [160, 3, 'b'], [320, 3, 'a'], [480, 3, 'a'], [640, 3, 'b'], [800, 3, 'a'], [80, 2, 'b'], [240, 2, 'a'], [400, 2, 'c'], [560, 2, 'a'], [720, 2, 'b'], [160, 1, 'a'], [480, 1, 'b'], [320, 1, 'a']].map(([x, y, c]) => <Block key={`${x}${y}`} x={x + 4} y={y * 62 - 4} w={152} h={56} r={14} c={c} />);

const ART = {
  hash: Buckets, prefix: Sums, twoptr: Rain, window: Window, stack: Stacks, bsearch: Halves, list: Chain, sort: Sorting, tree: Branches, trie: Letters,
  heap: Pile, interval: Slots, greedy: Coins, backtrack: Queens, graph: Network, uf: Islands, path: Route, dp1: Stairs, dp2: Table, bits: Switches,
  matrix: Range, math: Primes, string: Match, design: Drawers,
  trophies: Trophies, loop: Loop, cards: Cards, pages: Pages, people: People, servers: Servers, bricks: Bricks,
};
const TONES = ['coral', 'sun', 'mint', 'sky', 'pink', 'lilac'];

/** The colour that a topic has everywhere on the site. */
export const toneOf = (pattern) => TONES[Object.keys(ART).indexOf(pattern) % TONES.length] ?? 'sky';

export default function TopicArt({ of: name }) {
  const Drawing = ART[name];
  return <svg className="art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true"><Drawing /></svg>;
}
