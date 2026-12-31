import { useEffect, useState } from 'react';
import { fetchProfile } from '../api/profile.js';
import {
  dayLink, dayMonth, daysSinceStart, endOf, hasEnded, longDate, nameOfDay, todayOf, todoOf, totals, unitOf,
} from '../domain/plan.js';
import { greetingAt, stagesOf } from '../domain/road.js';
import { lessonsIn } from '../domain/schedule.js';
import { contentsOf } from '../domain/setup.js';
import { useAccount } from '../state/account.js';
import { useProgress } from '../state/progress.js';
import Icon from './Icon.jsx';

const NAMED = 2; // patterns of a stage that are written out

/** The name from the profile of the user. It is '' when they have not given one, and null until that is known. */
function useName() {
  const { loginRequired } = useAccount();
  const [name, setName] = useState(null);
  useEffect(() => { if (loginRequired) fetchProfile().then((profile) => setName(profile?.name ?? ''), () => {}); }, [loginRequired]);
  return name;
}

/** The big button: what to do now. */
function Now({ day }) {
  const progress = useProgress();
  const tasks = todoOf(progress, day);
  const left = tasks.filter((item) => !item.done);
  const name = nameOfDay(progress, day).toLowerCase();
  if (progress.days[day]?.done || !left.length || daysSinceStart(progress) < 0 || hasEnded(progress)) return <a className="btn" href={dayLink(progress, day)}>Open {name}</a>;
  return <a className="btn go" href={dayLink(progress, day, left[0].tab)}>{left.length < tasks.length ? 'Continue' : 'Start'} {name}<Icon name="next" /></a>;
}

/** One or two sentences: the goal for someone new, and for everyone else what comes next. */
function textFor(progress, stage, isNew) {
  const since = daysSinceStart(progress);
  const starts = since < 0 ? ` It starts ${since === -1 ? 'tomorrow' : `in ${-since} days`}.` : '';
  if (isNew) {
    const { taught, design } = contentsOf(progress);
    return `Your plan has ${taught.length} patterns, ${totals(progress).problems} problems${design ? ` and ${design} system design sessions` : ''}, a little every day.${starts} First choose your dates and your time.`;
  }
  if (since < 0) return `Your plan is ready.${starts}`;
  if (hasEnded(progress)) return `Your plan ended on ${longDate(endOf(progress))}. Choose new dates under Settings to go on.`;
  const left = stage.total - stage.done;
  const next = left ? `${left} more ${left === 1 ? 'lesson' : 'lessons'}, and stage ${stage.number} is done.` : `Stage ${stage.number} is done. Well done.`;
  return `You are at ${nameOfDay(progress, todayOf(progress)).toLowerCase()} of ${lessonsIn(progress)}. ${next}`;
}

function Stage({ stage }) {
  const { number, patterns, total, done, isCurrent, ends, href } = stage;
  const more = patterns.length - NAMED;
  const isDone = done === total;
  return (
    <li className={isCurrent ? 'current' : undefined} aria-current={isCurrent ? 'step' : undefined}>
      <a href={href} aria-label={`Stage ${number}: ${done} of ${total} done`}>
        <span className="meter"><i style={{ width: `${(done / total) * 100}%` }} /></span>
        <small>Stage {number}{isCurrent && ', you are here'}{isDone && <Icon name="check" />}</small>
        <b>{patterns.slice(0, NAMED).join(', ') || 'Mock interviews and review'}</b>
        <span className="more">{more > 0 && `and ${more} more, `}until {dayMonth(ends).replace(' ', '\u00a0')}</span>
      </a>
    </li>
  );
}

/** The top of Home: a greeting, what comes next, and the road to the last day. */
export default function Welcome({ isNew }) {
  const progress = useProgress();
  const name = useName();
  const stages = stagesOf(progress);
  const stage = stages.find((s) => s.isCurrent) ?? stages.at(-1);
  const greeting = isNew ? 'Welcome' : greetingAt(new Date().getHours());
  return (
    <div className="banner welcomehome" data-tour="road">
      <div className="in">
        <div className="bannerhd">
          <div>
            <h2>{greeting}{name && `, ${name}`}</h2>
            <p>
              {progress.ready && textFor(progress, stage, isNew)}
              {isNew && <> New to DSA? <a href="#/start">Start with the basics</a>.</>}
              {!isNew && name === '' && <> <a href="#/profile">Add your name</a></>}
            </p>
          </div>
          <div className="side">
            {isNew && <a className="btn go" href="#/plan"><Icon name="settings" />Set up your plan</a>}
            {isNew ? <a className="btn" href={dayLink(progress, todayOf(progress))}>Open {nameOfDay(progress, todayOf(progress)).toLowerCase()}</a> : <Now day={todayOf(progress)} />}
          </div>
        </div>
        <ol className="road" aria-label={`Your ${lessonsIn(progress)} ${unitOf(progress)}s in five stages`}>{stages.map((s) => <Stage key={s.number} stage={s} />)}</ol>
      </div>
    </div>
  );
}
