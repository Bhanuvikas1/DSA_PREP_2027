import { useState } from 'react';
import { removeMember, renewInviteCode } from '../api/groups.js';
import { inviteLink, standings } from '../domain/groups.js';
import { unitOf } from '../domain/plan.js';
import { loadGroups } from '../state/groups.js';
import { useAccount } from '../state/account.js';

function Invite({ group, isAdmin, onChange, onProblem }) {
  const { invitationRequired } = useAccount();
  const [note, setNote] = useState(null);
  const address = `${window.location.origin}/${inviteLink(group.inviteCode)}`;
  const copy = () => navigator.clipboard.writeText(address).then(() => setNote('Copied'), () => {});
  const renew = () => renewInviteCode(group.id).then(() => { setNote('The old link no longer works.'); onChange(); }, (error) => onProblem(error.message));
  return (
    <section className="card share">
      <h3>Invite your friends</h3>
      <p>Send them this link. Whoever has it can join the group, so share it only with people you know.</p>
      <p className="address">{address}</p>
      <div className="nav">
        <button className="btn go" onClick={copy}>Copy the link</button>
        {isAdmin && <button className="btn" onClick={renew}>Make a new link</button>}
        <span role="status">{note}</span>
      </div>
      {invitationRequired && <p className="soft">Friends without an account here also need the invitation code of this site to sign up.</p>}
    </section>
  );
}

function Member({ member, place, canRemove, onRemove }) {
  const [sure, setSure] = useState(false);
  const unit = unitOf(member.results);
  return (
    <li className={member.isMe ? 'me' : undefined}>
      <b className="place">{place}</b>
      <p><b>{member.name}</b>{member.isMe && ' (you)'}{member.isAdmin && <span className="soft">, admin</span>}</p>
      <dl>
        <div><dt>Points</dt><dd>{member.points}</dd></div>
        <div><dt>Solved</dt><dd>{member.solvedIds.size}</dd></div>
        <div><dt>{unit === 'day' ? 'Days' : 'Lessons'} done</dt><dd>{member.daysDone}</dd></div>
        <div><dt>Best streak</dt><dd>{member.longestStreak}</dd></div>
      </dl>
      {canRemove && (sure
        ? <div className="nav"><button className="btn danger" onClick={() => onRemove(member)}>Remove {member.name}</button><button className="btn" onClick={() => setSure(false)}>Cancel</button></div>
        : <button className="link" onClick={() => setSure(true)}>Remove</button>)}
    </li>
  );
}

/** The members with their results, the invitation and the way out. */
export default function GroupMembers({ group, onChange }) {
  const [problem, setProblem] = useState(null);
  const [leaving, setLeaving] = useState(false);
  const me = group.members.find((m) => m.isMe);
  const remove = (member) => removeMember(group.id, member.memberId).then(() => {
    loadGroups();
    if (member.isMe) window.location.hash = '#/groups';
    else onChange();
  }, (error) => setProblem(error.message));
  return (
    <div className="stack">
      {problem && <p className="warn" role="alert">{problem}</p>}
      <ol className="members card">
        {standings(group.members).map((m, i) => (
          <Member key={m.memberId} member={m} place={i + 1} canRemove={me.isAdmin && !m.isMe} onRemove={remove} />
        ))}
      </ol>
      <Invite group={group} isAdmin={me.isAdmin} onChange={onChange} onProblem={setProblem} />
      <section className="card share">
        <h3>Leave the group</h3>
        <p>The others no longer see your results. {group.members.length === 1 ? 'You are the only member, so the group and its messages are deleted.' : 'Your messages stay in the chat, so delete them first if you want them gone.'}</p>
        {leaving
          ? <div className="nav"><button className="btn danger" onClick={() => remove(me)}>Leave {group.name}</button><button className="btn" onClick={() => setLeaving(false)}>Stay</button></div>
          : <button className="btn" onClick={() => setLeaving(true)}>Leave</button>}
      </section>
    </div>
  );
}
