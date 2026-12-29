import { useEffect, useRef, useState } from 'react';
import { useAccount } from '../state/account.js';
import { pointsOf } from '../domain/contests.js';
import { slotOf, streak, todayOf, totals, unitOf } from '../domain/plan.js';
import { scientistLink, scientistOf } from '../domain/scientists.js';
import { useCommunity } from '../state/community.js';
import { useGroups } from '../state/groups.js';
import { load, useProgress } from '../state/progress.js';
import { COLOURS, MODES, colourOf, useLook } from '../state/theme.js';
import Icon from './Icon.jsx';
import Portrait from './Portrait.jsx';

/** The menu as { title, icon, pages }, where a page is [address, name, icon, what it is for]. One page opens without a list. */
const sectionsOf = (today, { loginRequired, ownsSite }) => [
  { title: 'Home', icon: 'home', pages: [['', 'Home', 'home']] },
  {
    title: 'Learn', icon: 'article', pages: [
      [today, 'Today', 'today', 'The lesson of today'], ['start', 'Start here', 'start', 'The basics, from zero'],
      ['days', 'All days', 'days', 'Your whole plan'], ['design', 'System design', 'design', 'How large systems work'],
    ],
  },
  {
    title: 'Practise', icon: 'contests', pages: [
      ['contests', 'Contests', 'contests', 'Three problems, 70 minutes'], ['drill', 'Guess the pattern', 'drill', 'A five-minute game'],
      ['revision', 'Revision', 'revision', 'Problems to solve again'], ['solved', 'Solved problems', 'solved', 'Your code and your ideas'],
      ['community', 'Community problems', 'community', 'Written by other users'],
    ],
  },
  ...(loginRequired ? [{ title: 'Friends', icon: 'groups', pages: [['groups', 'Study groups', 'groups']] }] : []),
  {
    title: 'You', icon: 'account', pages: [
      ['plan', 'My plan', 'plan', 'Your days and hours'], ...(loginRequired ? [['profile', 'My profile', 'profile', 'Share your progress']] : []),
      ['account', loginRequired ? 'Account' : 'Backup', 'account', 'Your data'], ['guide', 'Site guide', 'article', 'Every feature, with pictures'],
      ['feedback', 'Feedback', 'feedback', 'Tell us what you think'], ['about', 'About me', 'about', 'Who made this site'],
      ...(ownsSite ? [['messages', 'Messages', 'messages', 'From your users'], ['statistics', 'Statistics', 'statistics', 'Users and server']] : []),
    ],
  },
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

function Score() {
  const progress = useProgress();
  if (!progress.ready) return null;
  const { solved, problems } = totals(progress);
  const { current } = streak(progress);
  const unit = unitOf(progress);
  return (
    <p className="score">
      <span><b>{current}</b> {current === 1 ? unit : `${unit}s`} in a row</span><span><b>{pointsOf(progress).total}</b> points</span><span><b>{solved}</b> of {problems} solved</span>
    </p>
  );
}

function Section({ section, page, news, isOpen, toggle }) {
  const { title, icon, pages } = section;
  const isHere = pages.some(([to]) => to === (page ?? ''));
  if (pages.length === 1) return <a className="tab" href={`#/${pages[0][0]}`} aria-current={isHere ? 'page' : undefined}><Icon name={icon} />{title}<News of={news[pages[0][0]]} /></a>;
  const waiting = pages.reduce((sum, [to]) => sum + (news[to]?.[0] ?? 0), 0);
  return (
    <div className="section">
      <button className={isHere ? 'tab here' : 'tab'} aria-expanded={isOpen} onClick={toggle}><Icon name={icon} />{title}{!isOpen && <News of={[waiting, 'new']} />}</button>
      {isOpen && (
        <div className="sheet">
          {pages.map(([to, label, picture, about]) => (
            <a key={to} href={`#/${to}`} aria-current={page === to ? 'page' : undefined}><Icon name={picture} /><span><b>{label}</b><small>{about}</small></span><News of={news[to]} /></a>
          ))}
          {title === 'You' && <Look />}
        </div>
      )}
    </div>
  );
}

/** The menu: a bar at the top of the page, or at the bottom of a small screen. */
export default function TopBar({ page, path }) {
  const progress = useProgress();
  const account = useAccount();
  const news = {
    groups: [(useGroups() ?? []).reduce((sum, g) => sum + g.unreadCount, 0), 'unread messages'],
    community: [useCommunity().waiting.length, 'problems wait for you'],
  };
  const [open, setOpen] = useState(null);
  const menu = useRef(null);
  useEffect(() => setOpen(null), [path]);
  useEffect(() => {
    if (!open) return undefined;
    const onPress = (event) => { if (!menu.current.contains(event.target)) setOpen(null); };
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      menu.current.querySelector('[aria-expanded=true]')?.focus();
      setOpen(null);
    };
    document.addEventListener('pointerdown', onPress);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPress);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return (
    <header className="top">
      <div className="topbar">
        <h1><a href="#/" aria-label="dsa100, home">dsa<b>100</b></a></h1>
        <nav ref={menu} aria-label="Pages" data-tour="menu">
          {sectionsOf(`day/${slotOf(progress, todayOf(progress))}`, account).map((section) => (
            <Section key={section.title} section={section} page={page} news={news} isOpen={open === section.title} toggle={() => setOpen(open === section.title ? null : section.title)} />
          ))}
        </nav>
        <Score />
      </div>
      <p className={progress.phase === 'failed' ? 'saved bad' : 'saved'} role="status">
        {progress.message} {progress.phase === 'failed' && <button className="link" onClick={load}>Try again</button>}
      </p>
    </header>
  );
}
