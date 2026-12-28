// How the number of steps grows with the number of items.
const KINDS = {
  one: ['O(1)', () => 1],
  log: ['O(log n)', (n) => Math.ceil(Math.log2(n))],
  n: ['O(n)', (n) => n],
  nk: ['O(n × k), with k = 100', (n) => n * Math.min(n, 100)],
  nlog: ['O(n log n)', (n) => n * Math.ceil(Math.log2(n))],
  n2: ['O(n²)', (n) => n ** 2],
  n3: ['O(n³)', (n) => n ** 3],
  exp: ['O(2ⁿ)', (n) => 2 ** n],
};
const NAMES = [[1e15, 'quadrillion'], [1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million']];
const STEPS_A_SECOND = 1e8; // a rule of thumb for simple steps

const round = (x) => (x < 10 ? Math.round(x * 10) / 10 : Math.round(x)).toLocaleString('en-GB');
const stepsText = (steps) => {
  const [size, name] = NAMES.find(([s]) => steps >= s) ?? [1];
  return name ? `${round(steps / size)} ${name}` : Math.round(steps).toLocaleString('en-GB');
};
function timeText(steps) {
  const seconds = steps / STEPS_A_SECOND;
  if (seconds < 0.1) return 'at once';
  const [size, unit] = [[31536000, 'year'], [86400, 'day'], [3600, 'hour'], [60, 'minute']].find(([s]) => seconds >= s) ?? [1, 'second'];
  const count = round(seconds / size);
  return `about ${count} ${unit}${count === '1' ? '' : 's'}`;
}

/** A table of steps and waiting time. `columns` are [heading, kind]. */
export default function Growth({ columns }) {
  const kinds = columns.map(([, kind]) => kind);
  const sizes = kinds.includes('exp') ? [10, 20, 40] : kinds.some((k) => ['n2', 'n3'].includes(k)) ? [10, 1000, 100000] : [10, 1000, 1000000];
  return (
    <>
      <div className="table" tabIndex={0}>
        <table className="growth">
          <thead><tr><th>Items</th>{columns.map(([title, kind]) => <th key={title}>{title}<small>{KINDS[kind][0]}</small></th>)}</tr></thead>
          <tbody>
            {sizes.map((n) => (
              <tr key={n}>
                <td>{n.toLocaleString('en-GB')}</td>
                {columns.map(([title, kind]) => {
                  const steps = KINDS[kind][1](n);
                  return <td key={title}><b>{stepsText(steps)}</b> {steps === 1 ? 'step' : 'steps'}<small className={steps / STEPS_A_SECOND > 5 ? 'slow' : undefined}>{timeText(steps)}</small></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="sm">Rough numbers, for a computer that does 100 million simple steps in a second.</p>
    </>
  );
}
