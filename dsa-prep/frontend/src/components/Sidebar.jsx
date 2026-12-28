import { useEffect, useState } from 'react';
import { useAccount } from '../account.js';
import { LAST_DAY, slotOf, todayOf } from '../plan.js';
import { load, useProgress } from '../progress.js';
import { COLOURS, MODES, useLook } from '../theme.js';
import Icon from './Icon.jsx';

const groups = (today, login) => [
  ['Learn', [['', 'Home', 'home'], [today, 'Today', 'today'], ['start', 'Start here', 'start'], ['days', 'All days', 'days'], ['design', 'System design', 'design']]],
  ['Practise', [['contests', 'Contests', 'contests'], ['drill', 'Guess the pattern', 'drill'], ['revision', 'Revision', 'revision']]],
  ['Settings', [['plan', 'My order', 'plan'], ['account', login ? 'Account' : 'Backup', 'account']]],
];

function Look() {
  const [mode, setMode] = useLook('mode');
  const [colour, setColour] = useLook('colour');
  return (
    <div className="look">
      <label htmlFor="mode">Theme</label>
      <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
        {Object.entries(MODES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select>
      <div className="swatches" role="group" aria-label="Colour">
        {Object.entries(COLOURS).map(([key, name]) => (
          <button key={key} data-colour={key} aria-label={name} title={name} aria-pressed={colour === key} onClick={() => setColour(key)} />
        ))}
      </div>
    </div>
  );
}

/** The menu. On a small screen it is closed until the button is pressed. */
export default function Sidebar({ page, path }) {
  const progress = useProgress();
  const { login } = useAccount();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={open ? 'side open' : 'side'}>
      <div className="sidetop">
        <h1><a href="#/"><b>{LAST_DAY}</b> days to interview ready</a></h1>
        <button className="btn quiet menu" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} />Menu</button>
      </div>
      <div className="sidebody">
        <nav aria-label="Pages">
          {groups(`day/${slotOf(progress, todayOf(progress))}`, login).map(([title, pages]) => (
            <div key={title}>
              <p>{title}</p>
              {pages.map(([to, label, icon]) => (
                <a key={label} href={`#/${to}`} aria-current={page === to ? 'page' : undefined}><Icon name={icon} />{label}</a>
              ))}
            </div>
          ))}
        </nav>
        <Look />
      </div>
      <p className={progress.phase === 'failed' ? 'saved bad' : 'saved'} role="status">
        {progress.message} {progress.phase === 'failed' && <button className="link" onClick={load}>Try again</button>}
      </p>
    </header>
  );
}
