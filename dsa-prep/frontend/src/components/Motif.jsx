// One drawing for each month, about the idea of its scientist. It only decorates, so screen readers skip it.
const W = 1200, H = 420;
const times = (n, make) => Array.from({ length: n }, (_, i) => make(i));
/** Looks random, but is the same every time. */
const chance = (i) => (((i * 7919 + 104729) % 6101) * 0.618034) % 1;

const Line = ({ d, hot }) => <path className={hot ? 'mline hot' : 'mline'} d={d} />;
const Dot = ({ x, y, r = 7, hot, open }) => <circle className={`mdot${hot ? ' hot' : ''}${open ? ' open' : ''}`} cx={x} cy={y} r={r} />;
const Cell = ({ x, y, w = 44, h = w, hot, children }) => (
  <g>
    <rect className={hot ? 'mcell hot' : 'mcell'} x={x} y={y} width={w} height={h} rx="6" />
    {children !== undefined && <text className={hot ? 'mtext hot' : 'mtext'} x={x + w / 2} y={y + h / 2 + 7} textAnchor="middle">{children}</text>}
  </g>
);

/** The same word slides along a text until it fits. */
function Letters() {
  const text = 'ABABACABABABCABABADABABABCABA', word = 'ABABC';
  return times(8, (row) => {
    const at = row % 4 === 3 ? 7 : (row % 4) * 2;
    const letters = row % 2 ? word : text;
    return times(row % 2 ? word.length : 25, (i) => (
      <Cell key={`${row}-${i}`} x={(row % 2 ? at + row * 2 + i : i) * 50 - 20} y={row * 54 - 4} hot={row % 2 === 1 && row > 4}>{letters[i % letters.length]}</Cell>
    ));
  });
}

/** One big task is cut into smaller and smaller ones. */
function Parts() {
  const rows = [[2, 150], [4, 120], [8, 96], [16, 52]];
  const at = (row, i) => [((i + 0.5) * W) / rows[row][0], 20 + row * 106];
  return rows.map(([count, width], row) => (
    <g key={count}>
      {row > 0 && <Line d={times(count, (i) => { const [x, y] = at(row, i), [px, py] = at(row - 1, Math.floor(i / 2)); return `M${px} ${py + 56}V${py + 81}H${x}V${y}`; }).join('')} />}
      {times(count, (i) => { const [x, y] = at(row, i); return <Cell key={i} x={x - width / 2} y={y} w={width} h={56} hot={i === [1, 2, 5, 10][row]} />; })}
    </g>
  ));
}

function Lattice() {
  const at = (a, b) => [a * 92 + b * 34 - 160, b * 78 - 10];
  const [x, y] = at(5, 3);
  return (
    <>
      {times(7, (b) => <Line key={`b${b}`} d={`M${at(-1, b)}L${at(16, b)}`} />)}
      {times(17, (a) => <Line key={`a${a}`} d={`M${at(a - 2, 0)}L${at(a - 2, 6)}`} />)}
      {times(17 * 7, (i) => { const [px, py] = at((i % 17) - 1, Math.floor(i / 17)); return <Dot key={i} x={px} y={py} />; })}
      <Line hot d={`M${x} ${y}L${at(6, 3)}M${x} ${y}L${at(5, 2)}`} /><Dot hot x={x} y={y} r={9} />
    </>
  );
}

const NODES = [[60, 90], [170, 40], [150, 190], [290, 110], [260, 270], [90, 320], [400, 40], [430, 210], [380, 350], [560, 110], [590, 290], [700, 40], [730, 190], [720, 360], [860, 110], [880, 290], [1000, 40], [1030, 200], [1010, 360], [1150, 110], [1160, 290]];
const EDGES = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [2, 5], [4, 5], [1, 6], [3, 6], [3, 7], [4, 7], [4, 8], [7, 8], [6, 9], [7, 9], [7, 10], [8, 10], [9, 11], [9, 12], [10, 12], [10, 13], [11, 12], [12, 13], [11, 14], [12, 14], [12, 15], [13, 15], [14, 15], [14, 16], [14, 17], [15, 17], [15, 18], [16, 17], [17, 18], [16, 19], [17, 19], [17, 20], [18, 20]];
const edge = ([a, b]) => `M${NODES[a]}L${NODES[b]}`;

function Islands() {
  return (
    <>
      {[[165, 170, 175, 185], [500, 200, 120, 190], [810, 190, 130, 200], [1090, 200, 110, 200]].map(([x, y, rx, ry]) => <ellipse key={x} className="mcell" cx={x} cy={y} rx={rx} ry={ry} />)}
      <Line d={EDGES.map(edge).join('')} />
      <Line hot d={[[4, 7], [10, 12], [14, 16]].map(edge).join('')} />
      {NODES.map(([x, y]) => <Dot key={`${x}-${y}`} x={x} y={y} r={10} />)}
    </>
  );
}

function Roads() {
  const way = [5, 4, 7, 9, 12, 14, 17, 19];
  return (
    <>
      <Line d={EDGES.map(edge).join('')} />
      <Line hot d={`M${way.map((n) => NODES[n]).join('L')}`} />
      {NODES.map(([x, y], i) => <Dot key={`${x}-${y}`} x={x} y={y} r={way.includes(i) ? 11 : 8} hot={way.includes(i)} />)}
    </>
  );
}

function Tape() {
  return times(4, (row) => (
    <g key={row}>
      <Line d={`M-20 ${row * 108 + 8}H${W + 20}M-20 ${row * 108 + 76}H${W + 20}`} />
      {times(18, (i) => <Cell key={i} x={i * 70 - 30 - (row % 2) * 30} y={row * 108 + 16} w={62} h={52} hot={i === 4 + row * 4}>{chance(i + row * 31) > 0.6 ? '1' : chance(i + row * 31) > 0.3 ? '0' : ''}</Cell>)}
      <path className="mdot hot" d={`M${(4 + row * 4) * 70 + 1 - (row % 2) * 30} ${row * 108 + 80}l12 18h-24z`} />
    </g>
  ));
}

function Growth() {
  const curve = (f) => `M${times(61, (i) => `${i * 20} ${(H - f(i / 60) * H).toFixed(1)}`).join('L')}`;
  const shapes = [(t) => 0.06 + t * 0.06, (t) => 0.06 + t * 0.28, (t) => 0.06 + t * 0.5, (t) => 0.06 + t * t * 0.95, (t) => 0.06 + t ** 3 * 1.6, (t) => 0.06 + 2 ** (t * 12) / 900];
  return (
    <>
      {times(24, (i) => <Line key={`v${i}`} d={`M${i * 52} 0V${H}`} />)}
      {times(9, (i) => <Line key={`h${i}`} d={`M0 ${i * 52}H${W}`} />)}
      {shapes.map((f, i) => <path key={i} className={i === 1 ? 'mline thick hot' : 'mline thick'} d={curve(f)} />)}
    </>
  );
}

/** A program as a graph: the steps are points, and some jump back. */
function Flow() {
  const boxes = times(24, (i) => [(i % 8) * 158 - 10 + (Math.floor(i / 8) % 2) * 50, Math.floor(i / 8) * 144 + 34]);
  return (
    <>
      {boxes.map(([x, y], i) => (
        <g key={i}>
          <Line d={i % 8 < 7 ? `M${x + 96} ${y + 28}h62` : ''} />
          {i < 16 && i % 3 === 0 && <Line d={`M${x + 48} ${y + 56}C${x + 48} ${y + 100} ${boxes[i + 8][0] + 48} ${y + 100} ${boxes[i + 8][0] + 48} ${boxes[i + 8][1]}`} />}
          {[2, 12, 21].includes(i) && <Line hot={i === 12} d={`M${x + 48} ${y}c0-44-316-44-316 0`} />}
          <Cell x={x} y={y} w={96} h={56} hot={i === 10 || i === 12} />
          <Line d={`M${x + 18} ${y + 22}h${30 + chance(i) * 30}M${x + 18} ${y + 36}h${20 + chance(i + 9) * 34}`} />
        </g>
      ))}
    </>
  );
}

function Dice() {
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  return times(33, (i) => {
    const hot = [13, 20].includes(i);
    return (
      <g key={i} transform={`translate(${(i % 11) * 115 + 25 + Math.floor(i / 11) * 24} ${Math.floor(i / 11) * 140 + 66}) rotate(${Math.round(chance(i) * 70 - 35)})`}>
        <rect className={hot ? 'mcell hot' : 'mcell'} x="-36" y="-36" width="72" height="72" rx="14" />
        {PIPS[1 + Math.floor(chance(i + 50) * 6)].map(([x, y]) => <Dot key={`${x}${y}`} x={x * 19} y={y * 19} r={6} hot={hot} />)}
      </g>
    );
  });
}

function Pairs() {
  const at = (i) => i * 100 + 50;
  const pairs = [1, 0, 3, 2, 5, 4, 6, 8, 7, 10, 9, 11];
  return [0, 1].map((row) => (
    <g key={row} transform={`translate(${row * 40 - 20} ${row * 210})`}>
      <Line d={times(12, (i) => [i - 1, i, i + 1, i + 2].filter((j) => j >= 0 && j < 12).map((j) => `M${at(i)} 45L${at(j)} 165`).join('')).join('')} />
      <Line hot d={pairs.map((j, i) => (i + row * 3) % 4 === 1 ? `M${at(i)} 45L${at(j)} 165` : '').join('')} />
      {times(12, (i) => <g key={i}><Dot x={at(i)} y={45} r={13} /><rect className="mdot" x={at(i) - 12} y={153} width="24" height="24" rx="5" /></g>)}
    </g>
  ));
}

function Boxes() {
  return times(18, (i) => {
    const x = (i % 6) * 208 - 30 + (Math.floor(i / 6) % 2) * 60, y = Math.floor(i / 6) * 142 + 14, hot = i === 8;
    return (
      <g key={i}>
        <Line d={`M${x + 150} ${y + 54}h58`} />
        <rect className={hot ? 'mcell hot' : 'mcell'} x={x} y={y} width="150" height="108" rx="14" />
        <Line hot={hot} d={`M${x} ${y + 32}h150`} />
        {times(3, (j) => <Dot key={j} x={x + 20 + j * 18} y={y + 17} r={5} hot={hot} />)}
        <Dot x={x + 150} y={y + 54} r={8} hot={hot} /><Dot x={x} y={y + 54} r={8} hot={hot} />
        <Line d={`M${x + 28} ${y + 56}h70M${x + 28} ${y + 78}h94`} />
      </g>
    );
  });
}

function Cards() {
  return times(8, (i) => {
    const x = (i % 4) * 318 - 40 + Math.floor(i / 4) * 70, y = Math.floor(i / 4) * 214 + 14;
    return (
      <g key={i}>
        <path className="mcell" d={`M${x + 26} ${y}h264v190h-290v-164z`} />
        {times(65, (j) => {
          const column = j % 13, row = Math.floor(j / 13), punched = chance(j + i * 65) > 0.62;
          return <rect key={j} className={punched ? (column === 6 && i === 2 ? 'mdot hot' : 'mdot') : 'mhole'} x={x + 18 + column * 20} y={y + 34 + row * 29} width="9" height="18" rx="2" />;
        })}
      </g>
    );
  });
}

const DRAWINGS = [Letters, Parts, Lattice, Islands, Roads, Tape, Growth, Flow, Dice, Pairs, Boxes, Cards];

export default function Motif({ scientist }) {
  const Drawing = DRAWINGS[scientist.number - 1];
  return <svg className="motif" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Drawing /></svg>;
}
