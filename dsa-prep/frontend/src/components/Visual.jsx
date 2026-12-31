import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { RunningCode } from './Text.jsx';

// A picture is a list of rows such as ['numbers', '*4^left 7 ~2']. A star marks the item we look at,
// a ~ an item that is finished, and ^ adds a small label. Rows named tree, grid, graph and vars have their own shape.
// Any other row with a semicolon is a grid with its name above.

const cellOf = (text) => {
  const [, mark, value, label] = /^([*~]?)(.*?)(?:\^(.+))?$/.exec(text);
  return { value: value === '_' ? '' : value, label, look: mark === '*' ? 'now' : mark === '~' ? 'past' : '' };
};
const words = (body) => body.split(' ').filter(Boolean);
const plain = (text) => text.replaceAll('_', ' ').replaceAll(',', ' ');

const Cells = ({ body }) => (
  <div className="cells">
    {words(body).map((word, i) => {
      if (word === '→') return <span key={i} className="arrow">→</span>;
      const { value, label, look } = cellOf(word);
      return <span key={i} className={`cell ${look}`}><b>{value}</b>{label && <small>{plain(label)}</small>}</span>;
    })}
  </div>
);

const Grid = ({ body }) => (
  <div className="cells gridrows">
    {body.split(';').map((row, r) => (
      <div key={r}>{words(row).map((word, i) => {
        const { value, look } = cellOf(word);
        return <span key={i} className={`cell ${look}`}><b>{value === '.' ? '' : value}</b></span>;
      })}</div>
    ))}
  </div>
);

const Node = ({ x, y, cell }) => (
  <g className={`node ${cell.look}`}>
    <circle cx={x} cy={y} r="21" />
    <text x={x} y={y + 5}>{cell.value}</text>
    {cell.label && <text className="note" x={x} y={y + 38}>{cell.label.replaceAll('_', ' ').replace(',', ', ')}</text>}
  </g>
);

/** The places from left to right, as an in-order walk meets them. */
const inOrder = (cells, i = 0) => (cells[i] && cells[i].value !== '.' ? [...inOrder(cells, 2 * i + 1), i, ...inOrder(cells, 2 * i + 2)] : []);

/** A binary tree, level by level, with a dot for each empty place. Deep trees with many empty places are drawn closer together. */
function Tree({ body }) {
  const cells = words(body).map(cellOf);
  const levels = Math.floor(Math.log2(cells.length)) + 1;
  const order = inOrder(cells), wide = Math.max(260, 2 ** (levels - 1) * 78), close = order.length * 50 + 20;
  const tight = levels > 3 && close < wide, width = tight ? close : wide;
  const place = (i) => {
    const level = Math.floor(Math.log2(i + 1)), first = 2 ** level - 1;
    return { x: tight ? order.indexOf(i) * 50 + 35 : ((i - first + 0.5) / 2 ** level) * width, y: 28 + level * 80 };
  };
  const real = cells.map((cell, i) => ({ cell, i, ...place(i) })).filter((n) => n.cell.value !== '.');
  return (
    <svg className="drawn" style={{ maxWidth: width * 1.25 }} viewBox={`0 0 ${width} ${levels * 80}`} role="img" aria-label={`A tree: ${body}`}>
      {real.filter((n) => n.i > 0).map((n) => {
        const up = place(Math.floor((n.i - 1) / 2));
        return <line key={n.i} x1={up.x} y1={up.y} x2={n.x} y2={n.y} />;
      })}
      {real.map((n) => <Node key={n.i} {...n} />)}
    </svg>
  );
}

/** Points and lines, "A B ; A-B:4 B>C". The first point is on the left, and its neighbours follow in columns. */
function Graph({ body }) {
  // The third part is optional: the points of each column, such as `A,B C D`.
  const [points, lines, fixed] = body.split(';').map(words);
  const cells = points.map(cellOf);
  const names = cells.map((c) => c.value);
  const edges = lines.map((line) => {
    const [, from, kind, to, cost] = /^(.+?)([->])(.+?)(?::(.+))?$/.exec(line);
    return { from, to, cost, directed: kind === '>' };
  }).filter((e) => names.includes(e.from) && names.includes(e.to));
  const column = { [names[0]]: 0 };
  for (const name of Object.keys(column).concat(names)) {
    for (const { from, to } of edges) {
      if (from === name && name in column) column[to] ??= column[name] + 1;
      if (to === name && name in column) column[from] ??= column[name] + 1;
    }
  }
  const columns = fixed ? fixed.map((c) => c.split(',')) : [...new Set(names.map((n) => column[n] ?? 0))].sort((a, b) => a - b).map((c) => names.filter((n) => (column[n] ?? 0) === c));
  const tallest = Math.max(...columns.map((c) => c.length));
  const width = columns.length * 120, height = Math.max(110, tallest * 100);
  const at = Object.fromEntries(columns.flatMap((c, x) => c.map((name, y) => [name, [60 + x * 120, ((y + 0.5) / c.length) * height]])));
  return (
    <svg className="drawn" style={{ maxWidth: width * 1.25 }} viewBox={`0 0 ${width} ${height + 10}`} role="img" aria-label={`Points and connections: ${body}`}>
      <defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0l10 5-10 5z" /></marker></defs>
      {edges.map(({ from, to, cost, directed }) => {
        const [x1, y1] = at[from], [x2, y2] = at[to];
        const far = Math.hypot(x2 - x1, y2 - y1), dx = ((x2 - x1) / far) * 23, dy = ((y2 - y1) / far) * 23;
        return (
          <g key={from + to}>
            <line x1={x1 + dx} y1={y1 + dy} x2={x2 - dx} y2={y2 - dy} markerEnd={directed ? 'url(#tip)' : undefined} />
            {cost && <text className="cost" x={(x1 + x2) / 2 + dy / 1.6} y={(y1 + y2) / 2 - dx / 1.6 + 5}>{cost}</text>}
          </g>
        );
      })}
      {cells.map((cell) => <Node key={cell.value} x={at[cell.value][0]} y={at[cell.value][1]} cell={cell} />)}
    </svg>
  );
}

const Vars = ({ body }) => (
  <div className="vars">
    {words(body).map((word) => {
      const [name, ...value] = word.split('=');
      return <span key={word}>{plain(name)} <b>{plain(value.join(' = '))}</b></span>;
    })}
  </div>
);

const SHAPES = { tree: Tree, grid: Grid, graph: Graph, vars: Vars };

export const Rows = ({ rows }) => rows.map(([name, body], i) => {
  const Shape = SHAPES[name] ?? (body.includes(';') ? Grid : Cells);
  return <div className="vrow" key={name + i}>{!SHAPES[name] && <p>{name}</p>}<Shape body={body} /></div>;
});

/** An example that the reader clicks through, one picture at a time. With `code`, it also marks the `lines` of each frame. */
export default function Visual({ frames, code }) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = frames.length - 1;
  useEffect(() => {
    if (!playing) return undefined;
    if (at === last) { setPlaying(false); return undefined; }
    const timer = setTimeout(() => setAt(at + 1), 3500);
    return () => clearTimeout(timer);
  }, [playing, at, last]);
  const go = (to) => { setPlaying(false); setAt(to); };
  const { say, rows, lines } = frames[at];
  return (
    <div className="visual">
      {code && <RunningCode code={code} now={lines} />}
      <div className="stage"><Rows rows={rows} /></div>
      <p className="say" aria-live="polite"><b>{at + 1}/{frames.length}</b>{say}</p>
      <div className="nav">
        <button className="btn" disabled={at === 0} onClick={() => go(at - 1)}><Icon name="back" />Back</button>
        <button className="btn go" disabled={at === last} onClick={() => go(at + 1)}>Next step<Icon name="next" /></button>
        <button className="btn quiet" onClick={() => { if (at === last) setAt(0); setPlaying(!playing); }}>
          <Icon name={playing ? 'pause' : 'play'} />{playing ? 'Stop' : 'Play'}
        </button>
      </div>
    </div>
  );
}
