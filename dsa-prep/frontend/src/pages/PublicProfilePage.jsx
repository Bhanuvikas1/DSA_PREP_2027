import { useEffect, useState } from 'react';
import { fetchPublicProfile } from '../api/profile.js';
import Banner from '../components/Banner.jsx';
import Icon from '../components/Icon.jsx';
import { LAST_DAY, unitOf } from '../domain/plan.js';
import { leetcodeLink, resultsOf } from '../domain/profile.js';
import { useAccount } from '../state/account.js';

function Numbers({ results, unit }) {
  const { solved, problems, levels, points, daysDone, studyDays, longestStreak } = results;
  return (
    <section className="numbers" aria-label="Results">
      <div className="card wide">
        <h2 id="solved"><b>{solved}</b> of {problems} problems solved</h2>
        <div className="meter big" role="progressbar" aria-labelledby="solved" aria-valuemin={0} aria-valuemax={problems} aria-valuenow={solved}>
          <i style={{ width: `${(solved / problems) * 100}%` }} />
        </div>
        <p className="levels">{levels.map((l) => <span key={l.name}>{l.name} <b>{l.solved}</b> / {l.total}</span>)}</p>
      </div>
      <div className="card">
        <h2><b>{points}</b> points</h2>
        <p>From problems and contests</p>
      </div>
      <div className="card">
        <h2><b>{longestStreak}</b> {longestStreak === 1 ? unit : `${unit}s`} in a row</h2>
        <p>Longest streak. {daysDone} of {studyDays} study {unit}s done</p>
      </div>
    </section>
  );
}

function Results({ results, unit }) {
  const { patterns, finishedPatterns, contests } = results;
  return (
    <>
      <Numbers results={results} unit={unit} />
      {patterns.length > 0 && (
        <section className="patterns">
          <h2>Patterns</h2>
          <p className="soft">{finishedPatterns ? `${finishedPatterns} ${finishedPatterns === 1 ? 'pattern' : 'patterns'} with every problem solved` : 'Problems solved in each pattern'}</p>
          <div className="cards">
            {patterns.map((p) => (
              <div key={p.key} className="card pattern">
                <b>{p.name}</b><span>{p.solved} / {p.total}</span>
                <span className="meter"><i style={{ width: `${(p.solved / p.total) * 100}%` }} /></span>
              </div>
            ))}
          </div>
        </section>
      )}
      {contests.length > 0 && (
        <section className="patterns">
          <h2>Contests</h2>
          <p className="soft">Three new problems in 70 minutes, with one attempt</p>
          <div className="cards">
            {contests.map((c) => <div key={c.name} className="card pattern"><b>{c.name}</b><span>{c.score} / 100</span><span className="meter"><i style={{ width: `${c.score}%` }} /></span></div>)}
          </div>
        </section>
      )}
    </>
  );
}

/** What a user shares with others. It also opens without a login. */
export default function PublicProfilePage({ handle }) {
  const { loginRequired, email } = useAccount();
  const [profile, setProfile] = useState(null);
  const [problem, setProblem] = useState(null);
  useEffect(() => { fetchPublicProfile(handle).then(setProfile, (error) => setProblem(error.message)); }, [handle]);
  const isVisitor = loginRequired && !email;
  return (
    <>
      <Banner tone="pink" art="trophies"
        title={profile?.name ?? 'Profile'}
        kicker="Preparing for coding interviews"
        side={profile?.leetcode && <a className="btn go" href={leetcodeLink(profile.leetcode)} target="_blank" rel="noreferrer">LeetCode profile<Icon name="link" /></a>}
      />
      <main className="band"><div className="in">
        {problem && <p className="warn">{problem}</p>}
        {profile && <Results results={resultsOf(profile)} unit={unitOf(profile)} />}
        {isVisitor && (
          <section className="card">
            <h3>Prepare for interviews too</h3>
            <p>This site teaches data structures, algorithms and system design in up to {LAST_DAY} days, a little every day.</p>
            <p><a className="btn" href="#/">See the site</a></p>
          </section>
        )}
      </div></main>
    </>
  );
}
