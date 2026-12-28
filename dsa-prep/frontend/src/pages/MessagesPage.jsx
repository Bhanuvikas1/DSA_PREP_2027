import { useEffect, useState } from 'react';
import { deleteGroupMessage } from '../api/groups.js';
import { deleteMessage, fetchMessages, markMessage } from '../api/site.js';
import Banner from '../components/Banner.jsx';
import { Paged } from '../components/Pager.jsx';
import { longDate } from '../domain/plan.js';
import { aboutTarget } from '../domain/targets.js';
import { useAccount } from '../state/account.js';
import { useProgress } from '../state/progress.js';

/** Lets the owner remove a reported message from the chat of a group they are not in. */
function Reported({ message: { groupId, messageId } }) {
  const [note, setNote] = useState(null);
  const remove = () => deleteGroupMessage(groupId, messageId).then(() => setNote('The message is gone from the group.'), (error) => setNote(error.message));
  return note ? <p role="status">{note}</p> : <button className="link" onClick={remove}>Delete this message from the group</button>;
}

function Message({ message, onMark, onDelete }) {
  const target = aboutTarget(useProgress(), message.target);
  const [sure, setSure] = useState(false);
  return (
    <article className="card message">
      <p className="soft">{message.sender ?? 'You'}, {longDate(new Date(message.sentAt))}</p>
      <h3>{target?.href ? <a href={target.href}>{target.title}</a> : target?.title ?? 'Feedback'}</h3>
      <p className="written">{message.message}</p>
      {target?.groupMessage && <Reported message={target.groupMessage} />}
      <div className="nav">
        <button className="btn" onClick={() => onMark(message)}>{message.isDone ? 'Open it again' : 'Mark as done'}</button>
        {sure
          ? <><button className="btn danger" onClick={() => onDelete(message)}>Delete for ever</button><button className="btn" onClick={() => setSure(false)}>Keep it</button></>
          : <button className="link" onClick={() => setSure(true)}>Delete</button>}
      </div>
    </article>
  );
}

function List() {
  const [messages, setMessages] = useState(null);
  const [showDone, setShowDone] = useState(false);
  const [problem, setProblem] = useState(null);
  useEffect(() => { fetchMessages().then(setMessages, (error) => setProblem(error.message)); }, []);
  const change = (action, next) => action.then(() => { setProblem(null); setMessages(next); }, (error) => setProblem(error.message));
  const mark = (m) => change(markMessage(m.id, !m.isDone), (all) => all.map((x) => (x.id === m.id ? { ...x, isDone: !m.isDone } : x)));
  const remove = (m) => change(deleteMessage(m.id), (all) => all.filter((x) => x.id !== m.id));
  const shown = (messages ?? []).filter((m) => m.isDone === showDone);
  return (
    <>
      {problem && <p className="warn" role="alert">{problem}</p>}
      {messages && (
        <>
          <div className="seg" role="group" aria-label="Which messages">
            {[false, true].map((done) => (
              <button key={String(done)} aria-pressed={showDone === done} onClick={() => setShowDone(done)}>{done ? 'Done' : 'New'}, {messages.filter((m) => m.isDone === done).length}</button>
            ))}
          </div>
          <Paged key={String(showDone)} items={shown} size={8} label="Messages">
            {(page) => <div className="stack">{page.map((m) => <Message key={m.id} message={m} onMark={mark} onDelete={remove} />)}</div>}
          </Paged>
          {!shown.length && <p className="card">{showDone ? 'Nothing is marked as done yet.' : 'No new messages.'}</p>}
        </>
      )}
    </>
  );
}

/** What users wrote with Feedback and Report a mistake. The server only gives it to the owner of the site. */
export default function MessagesPage() {
  const { ownsSite } = useAccount();
  return (
    <>
      <Banner tone="sun" title="Messages"><p>Feedback and reported mistakes. Only you, the owner of this site, can see this page.</p></Banner>
      <main className="band"><div className="in messages">{ownsSite ? <List /> : <p className="card">This page is for the owner of the site.</p>}</div></main>
    </>
  );
}
