import { useCallback, useEffect, useState } from 'react';
import { createGroup, fetchGroup, fetchInvitation, joinGroup } from '../api/groups.js';
import { fetchProfile } from '../api/profile.js';
import Banner from '../components/Banner.jsx';
import GroupChat from '../components/GroupChat.jsx';
import GroupMembers from '../components/GroupMembers.jsx';
import { groupLink } from '../domain/groups.js';
import { loadGroups, repeat, useGroups } from '../state/groups.js';

const EVERY = 30_000;
const membersText = (n) => `${n} ${n === 1 ? 'member' : 'members'}`;

/** Asks for the name that the group sees. `send` returns { id }, the group that opens next. */
function NameForm({ withGroupName, button, send }) {
  const [groupName, setGroupName] = useState('');
  const [name, setName] = useState('');
  const [state, setState] = useState({});
  useEffect(() => { fetchProfile().then((profile) => setName((typed) => typed || profile?.name.slice(0, 40) || ''), () => {}); }, []);
  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true });
    try {
      const { id } = await send(name.trim(), groupName.trim());
      loadGroups();
      window.location.hash = groupLink(id, withGroupName ? 'members' : '');
    } catch (error) {
      setState({ problem: error.message });
    }
  };
  return (
    <form className="account" onSubmit={submit}>
      {withGroupName && (
        <label>Name of the group
          <input required maxLength={60} value={groupName} onChange={(e) => setGroupName(e.target.value)} placeholder="Such as Interview friends" />
        </label>
      )}
      <label>Your name in the group
        <input required maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
        <small>The others see this name, never your email address.</small>
      </label>
      <p className="warn" role="alert">{state.problem}</p>
      <button className="btn go" disabled={state.busy || !name.trim()}>{state.busy ? 'One moment…' : button}</button>
    </form>
  );
}

const WhatOthersSee = () => (
  <p className="soft">Everyone in a group sees your solved problems, points, finished days, streak and contest scores. They never see your notes, code or email address.</p>
);

function List() {
  const groups = useGroups();
  useEffect(() => { loadGroups(); }, []);
  return (
    <>
      <Banner tone="lilac" art="people" title="Study groups"><p>Learn with friends: see each other&apos;s progress, share problems and talk about them.</p></Banner>
      <main className="band"><div className="in groups">
        <div className="stack">
          {groups === null && <p>Loading…</p>}
          {groups?.map((g) => (
            <a className="card group" key={g.id} href={groupLink(g.id)}>
              <b>{g.name}</b><span>{membersText(g.memberCount)}</span>
              {g.unreadCount > 0 && <span className="badge">{g.unreadCount} new</span>}
            </a>
          ))}
          {groups?.length === 0 && (
            <section className="card share">
              <h3>You are not in a group yet</h3>
              <p>Create one here and send the link to your friends. If a friend has a group already, ask for their link and open it.</p>
            </section>
          )}
        </div>
        <section className="card share">
          <h3>Create a group</h3>
          <NameForm withGroupName button="Create the group" send={(name, groupName) => createGroup(groupName, name)} />
          <WhatOthersSee />
        </section>
      </div></main>
    </>
  );
}

function Problem({ title, text }) {
  return (
    <>
      <Banner tone="lilac" art="people" title={title} />
      <main className="band"><div className="in"><div className="card share"><p>{text}</p><a className="btn" href="#/groups">See my groups</a></div></div></main>
    </>
  );
}

function Group({ id, tab }) {
  const [group, setGroup] = useState(null);
  const [problem, setProblem] = useState(null);
  const refresh = useCallback(() => fetchGroup(id).then((next) => { setGroup(next); setProblem(null); }, setProblem), [id]);
  useEffect(() => repeat(refresh, EVERY), [refresh]);
  if (problem && (!group || problem.status === 404)) return <Problem title="Study groups" text={problem.message} />;
  if (!group) return <Banner tone="lilac" art="people" title="Study groups" />;
  const isMembers = tab === 'members';
  return (
    <>
      <Banner tone="lilac" art="people"
        title={group.name} kicker="Study group" tabsLabel={group.name}
        side={<a className="btn" href="#/groups">All groups</a>}
        tabs={[{ href: groupLink(id), label: 'Chat', open: !isMembers }, { href: groupLink(id, 'members'), label: `Members, ${group.members.length}`, open: isMembers }]}
      />
      <main className="band"><div className="in">{isMembers ? <GroupMembers group={group} onChange={refresh} /> : <GroupChat group={group} />}</div></main>
    </>
  );
}

/** Where the link of an invitation leads. */
export function JoinPage({ code }) {
  const [invitation, setInvitation] = useState(null);
  const [problem, setProblem] = useState(null);
  useEffect(() => { fetchInvitation(code).then(setInvitation, (error) => setProblem(error.message)); }, [code]);
  if (problem) return <Problem title="Invitation" text={problem} />;
  if (!invitation) return <Banner tone="lilac" art="people" title="Invitation" />;
  const { groupId, name, memberCount, isMember } = invitation;
  return (
    <>
      <Banner tone="lilac" art="people" title={name} kicker="You are invited to a study group"><p>{membersText(memberCount)}</p></Banner>
      <main className="band"><div className="in"><section className="card share narrow">
        {isMember
          ? <><p>You are already in this group.</p><a className="btn go" href={groupLink(groupId)}>Open the group</a></>
          : <><NameForm button="Join the group" send={(memberName) => joinGroup(code, memberName)} /><WhatOthersSee /></>}
      </section></div></main>
    </>
  );
}

export default function GroupsPage({ id, tab }) {
  return /^\d+$/.test(id ?? '') ? <Group key={id} id={Number(id)} tab={tab} /> : <List />;
}
