import { useEffect, useState } from 'react';
import { useAccount } from '../state/account.js';
import { LAST_DAY, slotOf, todayOf } from '../domain/plan.js';
import { useCommunity } from '../state/community.js';
import { useGroups } from '../state/groups.js';
import { load, useProgress } from '../state/progress.js';
import { COLOURS, MODES, colourOf, useLook } from '../state/theme.js';
import { scientistLink, scientistOf } from '../domain/scientists.js';
import Icon from './Icon.jsx';
import Portrait from './Portrait.jsx';

const groups = (today, { loginRequired, ownsSite }) => [
  ['Learn', [['', 'Home', 'home'], [today, 'Today', 'today'], ['start', 'Start here', 'start'], ['days', 'All days', 'days'], ['design', 'System design', 'design']]],
  ['Practise', [['contests', 'Contests', 'contests'], ['drill', 'Guess the pattern', 'drill'], ['revision', 'Revision', 'revision'], ['solved', 'Solved problems', 'solved'], ['community', 'Community problems', 'community']]],
  ...(loginRequired ? [['Together', [['groups', 'Study groups', 'groups']]]] : []),
  ['Settings', [['plan', 'My plan', 'plan'], ...(loginRequired ? [['profile', 'My profile', 'profile']] : []), ['account', loginRequired ? 'Account' : 'Backup', 'account']]],
  ['This site', [['guide', 'Site guide', 'article'], ['feedback', 'Feedback', 'feedback'], ...(ownsSite ? [['messages', 'Messages', 'messages'], ['statistics', 'Statistics', 'statistics']] : []), ['about', 'About me', 'about']]],
];

function Look() {
  const [mode, setMode] = useLook('mode');
  const [colour, setColour] = useLook('colour');
  const scientist = scientistOf();
  return (
    <div className="look">
      <label htmlFor="mode">Theme</label>
      <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
        {Object.entries(MODES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select>
      <div className="swatches" role="group" aria-label="Colour">
        {Object.entries(COLOURS).map(([key, name]) => (
          <button key={key} data-colour={key === 'month' ? colourOf(scientist) : key} aria-label={name} title={name} aria-pressed={colour === key} onClick={() => setColour(key)} />
        ))}
      </div>
      <a className="ofmonth" href={scientistLink(scientist)}><Portrait scientist={scientist} /><span>{scientist.month}<b>{scientist.name}</b></span></a>
    </div>
  );
}

const News = ({ of: [count, what] = [0] }) => count > 0 && <b className="badge" aria-label={`${count} ${what}`}>{count > 99 ? '99+' : count}</b>;

/** The menu. On a small screen it is closed until the button is pressed. */
export default function Sidebar({ page, path }) {
  const progress = useProgress();
  const account = useAccount();
  const news = {
    groups: [(useGroups() ?? []).reduce((sum, g) => sum + g.unreadCount, 0), 'unread messages'],
    community: [useCommunity().waiting.length, 'problems wait for you'],
  };
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={open ? 'side open' : 'side'}>
      <div className="sidetop">
        <h1><a href="#/"><b>{LAST_DAY}</b> days to interview ready</a></h1>
        <button className="btn quiet menu" data-tour="menu" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} />Menu</button>
      </div>
      <div className="sidebody">
        <nav aria-label="Pages" data-tour="menu">
          {groups(`day/${slotOf(progress, todayOf(progress))}`, account).map(([title, pages]) => (
            <div key={title}>
              <p>{title}</p>
              {pages.map(([to, label, icon]) => (
                <a key={label} href={`#/${to}`} aria-current={page === to ? 'page' : undefined}><Icon name={icon} />{label}<News of={news[to]} /></a>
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
