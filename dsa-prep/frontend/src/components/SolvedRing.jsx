import { useState } from 'react';

const RADIUS = 45;
const OPENING = 90; // degrees that stay free at the bottom
const GAP = 9; // degrees between two parts, so that their round ends don't touch
const LEAST = 0.08; // the smallest share of a part, so that it can still be pointed at

const pointAt = (degrees) => {
  const angle = ((degrees + 90 + OPENING / 2) * Math.PI) / 180;
  return `${50 + RADIUS * Math.cos(angle)} ${50 + RADIUS * Math.sin(angle)}`;
};
const arc = (from, to) => `M ${pointAt(from)} A ${RADIUS} ${RADIUS} 0 ${to - from > 180 ? 1 : 0} 1 ${pointAt(to)}`;

/** The parts of the ring as { name, solved, total, from, to, reached }, in degrees. A part is as long as its share of the problems. */
function partsOf(levels) {
  const shown = levels.filter((l) => l.total > 0);
  const sizes = shown.map((l) => Math.max(LEAST, l.total / shown.reduce((sum, x) => sum + x.total, 0)));
  const degrees = (360 - OPENING - GAP * (shown.length - 1)) / sizes.reduce((sum, size) => sum + size, 0);
  let from = 0;
  return shown.map((level, i) => {
    const to = from + sizes[i] * degrees;
    const part = { ...level, from, to, reached: from + (to - from) * (level.solved / level.total) };
    from = to + GAP;
    return part;
  });
}

/**
 * The solved problems as a ring, with one part for each difficulty. Pointing at a part or its box shows its numbers in the
 * middle, and pointing at the middle shows all three. `levels` are { name, solved, total }.
 */
export default function SolvedRing({ levels, isReady = true }) {
  const [shown, setShown] = useState(null); // the name of a difficulty, 'all', or null for the sum
  const show = (n) => (isReady ? n : '\u2013');
  const sum = (key) => levels.reduce((total, level) => total + level[key], 0);
  const level = levels.find((l) => l.name === shown);
  const point = (name) => ({ onPointerEnter: () => setShown(name), onClick: () => setShown(name) });
  return (
    <div className="solvedring" onPointerLeave={() => setShown(null)}>
      <div className="ring">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {partsOf(levels).map((part) => (
            <g key={part.name} className={`${part.name}Part${level && level.name !== part.name ? ' faded' : ''}`} {...point(part.name)}>
              <path className="track" d={arc(part.from, part.to)} />
              {isReady && part.solved > 0 && <path className="fill" d={arc(part.from, part.reached)} />}
              <path className="reach" d={arc(part.from, part.to)} />
            </g>
          ))}
        </svg>
        <div className="middle" {...point('all')}>
          {shown === 'all'
            ? levels.map((l) => <small key={l.name}>{l.name} <b>{show(l.solved)}</b>/{l.total}</small>)
            : <><p><b>{show(level ? level.solved : sum('solved'))}</b>/{level ? level.total : sum('total')}</p><small>{level ? `${level.name} solved` : 'Solved'}</small></>}
        </div>
      </div>
      <ul>
        {levels.map((l) => (
          <li key={l.name}>
            <button type="button" className={`${l.name}Part`} aria-pressed={shown === l.name} {...point(l.name)} onFocus={() => setShown(l.name)} onBlur={() => setShown(null)}>
              <span>{l.name}</span><b>{show(l.solved)}/{l.total}</b>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
