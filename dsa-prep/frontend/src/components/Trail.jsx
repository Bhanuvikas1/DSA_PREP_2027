import { useMemo } from 'react';
import { DAYS, dateOf, idAt, nameOfDay, rawToday, shortDate, slotName, slotOf, todayOf } from '../domain/plan.js';
import { lessonsIn } from '../domain/schedule.js';
import { scientistLink, scientistOf } from '../domain/scientists.js';
import { useProgress } from '../state/progress.js';
import { initialsOf, portraitOf } from './Portrait.jsx';

const TOP = 92, BOTTOM = 432, CENTRE = 390, TURNS = 6;
const reach = (y) => 16 + ((y - TOP) / (BOTTOM - TOP)) * 296;

/** The stops: a zigzag up the mountain, cut into equal steps. */
function stopsFor(count) {
  const line = Array.from({ length: 6001 }, (_, i) => {
    const t = i / 6000;
    const y = BOTTOM - (BOTTOM - TOP) * t;
    return [CENTRE - reach(y) * Math.cos(Math.PI * TURNS * t), y];
  });
  const far = [0];
  for (let i = 1; i < line.length; i++) far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  let i = 0;
  return Array.from({ length: count }, (_, stop) => {
    const goal = (far[far.length - 1] * stop) / (count - 1);
    while (i < line.length - 1 && far[i] < goal) i++;
    return line[i];
  });
}
const path = (points) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');

const TREES = [[62, 458, 30], [96, 466, 40], [30, 468, 38], [662, 462, 36], [700, 468, 46], [738, 460, 30], [628, 470, 26]];
const Tree = ([x, y, h]) => (
  <g key={x}>
    <path className="tree" d={`M${x} ${y - h}l${h * 0.3} ${h}h${-h * 0.6}z`} />
    <path className="treelit" d={`M${x} ${y - h}l${h * 0.3} ${h}h${-h * 0.3}z`} />
  </g>
);

/** In the colours of the month, the scientist of the month looks out of the sun. */
function Sun() {
  const scientist = scientistOf();
  const picture = portraitOf(scientist);
  return (
    <>
      <circle className="sun" cx="610" cy="106" r="80" />
      <a className="monthly" href={scientistLink(scientist)} tabIndex={-1}>
        <title>{`The scientist of ${scientist.month}: ${scientist.name}`}</title>
        <clipPath id="sunface"><circle cx="610" cy="106" r="74" /></clipPath>
        {picture
          ? <image href={picture} x="536" y="32" width="148" height="148" preserveAspectRatio="xMidYMin slice" clipPath="url(#sunface)" />
          : <><circle className="medal" cx="610" cy="106" r="70" /><text className="monogram" x="610" y="125" textAnchor="middle">{initialsOf(scientist)}</text></>}
      </a>
    </>
  );
}

/** The plan as a trail to the top of a mountain. The calendar on All days has the same links for the keyboard. */
export default function Trail() {
  const progress = useProgress();
  const today = slotOf(progress, todayOf(progress));
  const count = lessonsIn(progress);
  const stops = useMemo(() => stopsFor(count), [count]);
  const [x, y] = stops[today - 1];
  const label = rawToday(progress) < 1 ? `${slotName(progress, 1)} starts here` : slotName(progress, today);
  const width = label.length * 8.2 + 24;
  const left = Math.min(760 - width - 6, Math.max(6, x - width / 2));
  return (
    <svg className="trail" viewBox="0 0 760 480" role="img" aria-label={`A mountain trail with ${count} stops. You are at ${label.toLowerCase()}.`}>
      <Sun />
      <path className="far" d="M-110 470 90 240l60 46 104-120 96 104 90-70 120 96 84-86 180 260z" />
      <path className="near" d="M-420 470q230-10 420-70 120-60 250-34t250-6 260 0q200 50 460 110z" />
      <path className="rock" d="M390 34 334 104l-22 10-60 92-30 14-78 112-34 16-72 122h704l-74-120-30-18-70-106-34-14-58-90-24-12z" />
      <path className="lit" d="M390 34l56 74 24 12 58 90 34 14 70 106 30 18 74 120H420l34-86-46-62 40-78-36-52 20-46z" />
      <path className="snow" d="M390 34 334 104l24-6 14 16 20-14 18 18 16-14 20 4z" />
      <path className="ground" d="M-1400 462q800-22 1400-10 190-22 380-8t380 0q500-10 1400 14v30h-4960z" />
      {TREES.map(Tree)}
      <path className="way" d={path(stops)} />
      <path className="walked" d={path(stops.slice(0, today))} />
      {stops.map(([cx, cy], i) => {
        const slot = i + 1;
        const id = idAt(progress, slot);
        const done = Boolean(progress.days[id]?.done);
        return (
          <a key={slot} href={`#/day/${slot}`} tabIndex={-1}>
            <title>{`${nameOfDay(progress, id)}, ${shortDate(dateOf(progress, id))}: ${DAYS[id].title}${done ? ', done' : ''}`}</title>
            <circle className="hit" cx={cx} cy={cy} r="10" />
            <circle className={done ? 'stop done' : 'stop'} cx={cx} cy={cy} r={DAYS[id].kind === 'rest' ? 3 : 5} />
          </a>
        );
      })}
      <path className="pole" d="M390 92V22" />
      <path className="flag" d="M391 22h40l-10 11 10 11h-40z" />
      <a href={`#/day/${today}`} tabIndex={-1}>
        <circle className="here" cx={x} cy={y} r="11" />
        <rect className="tag" x={left} y={y - 48} width={width} height="28" rx="14" />
        <text x={left + width / 2} y={y - 29} textAnchor="middle">{label}</text>
      </a>
    </svg>
  );
}
