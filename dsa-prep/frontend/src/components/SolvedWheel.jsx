import { useState } from 'react';

const INNER = 28;
const OUTER = 50; // the picture is 100 wide
const GAP = 1.2; // between two slices, everywhere the same width

const pointAt = (radius, angle) => `${(50 + radius * Math.sin(angle)).toFixed(2)} ${(50 - radius * Math.cos(angle)).toFixed(2)}`;

/** A slice from the inner circle to `outer`. Slice 0 starts at the top, and the others follow clockwise. */
function slice(index, count, outer) {
  const step = (2 * Math.PI) / count;
  const edge = (radius) => [index * step + GAP / 2 / radius, (index + 1) * step - GAP / 2 / radius];
  const [from, to] = edge(outer);
  const [innerFrom, innerTo] = edge(INNER);
  const isLarge = step > Math.PI ? 1 : 0;
  return `M ${pointAt(outer, from)} A ${outer} ${outer} 0 ${isLarge} 1 ${pointAt(outer, to)} L ${pointAt(INNER, innerTo)} A ${INNER} ${INNER} 0 ${isLarge} 0 ${pointAt(INNER, innerFrom)} Z`;
}

const sumOf = (levels, key) => levels.reduce((sum, level) => sum + level[key], 0);

/**
 * The solved problems as a wheel with one slice for each pattern. A slice fills up from the inside. Pointing at a slice shows
 * its easy, medium and hard problems, and pointing at a difficulty fills the wheel with that one only.
 * `patterns` are { key, name, levels }, and levels are { name, solved, total }.
 */
export default function SolvedWheel({ patterns, levels, isReady = true }) {
  const [shown, setShown] = useState(null); // { pattern } or { level }, by key and name, or null for everything
  const pattern = patterns.find((p) => p.key === shown?.pattern);
  const level = levels.find((l) => l.name === shown?.level);
  const rows = pattern?.levels ?? levels;
  const counted = level ? [level] : rows;
  const show = (n) => (isReady ? n : '\u2013');
  const point = (what) => ({ onPointerEnter: () => setShown(what), onClick: () => setShown(what) });
  return (
    <div className="wheel" onPointerLeave={() => setShown(null)}>
      <div className="disc">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {patterns.map((p, i) => {
            const parts = level ? p.levels.filter((l) => l.name === level.name) : p.levels;
            const share = sumOf(parts, 'solved') / (sumOf(parts, 'total') || 1);
            return (
              <g key={p.key} className={pattern && (pattern === p ? 'picked' : 'faded')} {...point({ pattern: p.key })}>
                <path className="track" d={slice(i, patterns.length, OUTER)} />
                {isReady && share > 0 && <path className="fill" d={slice(i, patterns.length, INNER + (OUTER - INNER) * share)} />}
              </g>
            );
          })}
        </svg>
        <p onPointerEnter={() => setShown(null)}><b>{show(sumOf(counted, 'solved'))}</b><small>of {sumOf(counted, 'total')}</small></p>
      </div>
      <div className="levels">
        <h4>{pattern?.name ?? 'All patterns'}</h4>
        {rows.map((l) => (
          <button key={l.name} type="button" aria-pressed={level?.name === l.name} disabled={!l.total} {...point({ level: l.name })} onFocus={() => setShown({ level: l.name })} onBlur={() => setShown(null)}>
            <span>{l.name}</span><b>{l.total ? `${show(l.solved)} / ${l.total}` : 'None'}</b>
            <span className="meter"><i style={{ width: `${isReady && l.total ? (l.solved / l.total) * 100 : 0}%` }} /></span>
          </button>
        ))}
        <small>Each slice is a pattern. Point at one to see it.</small>
      </div>
    </div>
  );
}
