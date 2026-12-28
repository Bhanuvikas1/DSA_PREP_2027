import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { deleteGroupMessage, fetchGroupMessages, markGroupRead, reportGroupMessage, sendGroupMessage } from '../api/groups.js';
import { MESSAGE_PAGE, findProblems, partsOf, solvedByText, withNewest } from '../domain/groups.js';
import { dayMonth, isoOf } from '../domain/plan.js';
import { aboutProblem, isKnownProblem } from '../domain/problems.js';
import { repeat, showRead } from '../state/groups.js';
import { useProgress } from '../state/progress.js';
import Icon from './Icon.jsx';

const EVERY = 5_000;
const NEAR_END = 120;

const timeOf = (ms) => new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const dayText = (ms) => {
  const date = new Date(ms);
  return isoOf(date) === isoOf(new Date()) ? 'Today' : dayMonth(date);
};

function SharedProblem({ id, members }) {
  const progress = useProgress();
  if (!isKnownProblem(id)) return null;
  const { title, difficulty, href } = aboutProblem(progress, id);
  return (
    <div className="shared">
      <a href={href}>{title}</a>
      <p><b className={`level ${difficulty}`}>{difficulty}</b> {solvedByText(members, id)}</p>
    </div>
  );
}

function Message({ message, members, isMine, canDelete, onDelete, onReport }) {
  const [asking, setAsking] = useState(null); // 'delete' or 'report'
  const [reported, setReported] = useState(false);
  const act = () => {
    setAsking(null);
    if (asking === 'delete') onDelete(message);
    else onReport(message).then((ok) => setReported(ok));
  };
  return (
    <li className={isMine ? 'mine' : undefined}>
      <p className="who"><b>{isMine ? 'You' : message.author ?? 'Former member'}</b> {timeOf(message.sentAt)}</p>
      <div className="bubble">
        {partsOf(message.text).map((part, i) => (
          part.kind === 'code' ? <pre key={i} tabIndex={0}>{part.text}</pre>
            : part.kind === 'link' ? <a key={i} href={part.text} target="_blank" rel="noopener noreferrer nofollow">{part.text}</a>
              : <span key={i}>{part.text}</span>
        ))}
        {message.problemId && <SharedProblem id={message.problemId} members={members} />}
      </div>
      <p className="acts">
        {asking ? (
          <>
            {asking === 'delete' ? 'Delete it for everyone?' : 'Send a copy to the owner of the site?'}
            <button className="link" onClick={act}>{asking === 'delete' ? 'Delete' : 'Report'}</button>
            <button className="link" onClick={() => setAsking(null)}>Cancel</button>
          </>
        ) : (
          <>
            {canDelete && <button className="link" onClick={() => setAsking('delete')}>Delete</button>}
            {!isMine && !reported && <button className="link" onClick={() => setAsking('report')}>Report</button>}
            {reported && <span role="status">Reported. Thank you.</span>}
          </>
        )}
      </p>
    </li>
  );
}

/** Finds a problem of the site to send with the message. */
function ProblemPicker({ onPick }) {
  const [search, setSearch] = useState('');
  const found = findProblems(search);
  return (
    <div className="picker">
      <input type="search" autoFocus value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name or number, such as two sum or 560" aria-label="Find a problem" />
      {found.map((p) => <button type="button" key={p.id} onClick={() => onPick(p)}><b>{p.title}</b><span className={`level ${p.difficulty}`}>{p.difficulty}</span></button>)}
      {search.trim() && !found.length && <p className="soft">No problem on this site has that name or number.</p>}
    </div>
  );
}

function Composer({ onSend }) {
  const [text, setText] = useState('');
  const [problem, setProblem] = useState(null);
  const [picking, setPicking] = useState(false);
  const [busy, setBusy] = useState(false);
  const field = useRef(null);
  const send = async (e) => {
    e?.preventDefault();
    if (busy || (!text.trim() && !problem)) return;
    setBusy(true);
    if (await onSend(text, problem?.id)) {
      setText('');
      setProblem(null);
    }
    setBusy(false);
    field.current?.focus();
  };
  const addCode = () => {
    const start = `${text}${text && !text.endsWith('\n') ? '\n' : ''}\`\`\`\n`;
    setText(`${start}\n\`\`\``);
    requestAnimationFrame(() => { field.current.focus(); field.current.setSelectionRange(start.length, start.length); });
  };
  const onKeyDown = (e) => {
    const isInCode = (text.slice(0, e.target.selectionStart).match(/```/g) ?? []).length % 2 === 1;
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && !isInCode && window.matchMedia('(hover: hover)').matches) send(e);
  };
  return (
    <form className="composer" onSubmit={send}>
      {picking && <ProblemPicker onPick={(p) => { setProblem(p); setPicking(false); field.current.focus(); }} />}
      {problem && <p className="chosen"><Icon name="code" /><b>{problem.title}</b><button type="button" className="link" onClick={() => setProblem(null)}>Remove</button></p>}
      <textarea ref={field} rows={2} maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKeyDown} placeholder="Write to your group" aria-label="Your message" />
      <div className="nav">
        <button className="btn go" disabled={busy || (!text.trim() && !problem)}>Send</button>
        <button type="button" className="btn" aria-expanded={picking} onClick={() => setPicking(!picking)}>Share a problem</button>
        <button type="button" className="btn" onClick={addCode}>Add code</button>
      </div>
    </form>
  );
}

/** The chat of a group. It asks for new messages every few seconds while the page is visible. */
export default function GroupChat({ group }) {
  const [messages, setMessages] = useState(null);
  const [hasOlder, setHasOlder] = useState(false);
  const [problem, setProblem] = useState(null);
  const list = useRef(null);
  const keep = useRef({ isAtEnd: true }); // where the list was before new messages came
  const me = group.members.find((m) => m.isMe);
  const { id } = group;

  useEffect(() => {
    let isCurrent = true;
    let isFirst = true;
    const stop = repeat(() => fetchGroupMessages(id).then((page) => {
      if (!isCurrent) return;
      setProblem(null);
      setMessages((old) => withNewest(old ?? [], page));
      if (isFirst || page.length < MESSAGE_PAGE) setHasOlder(page.length === MESSAGE_PAGE);
      isFirst = false;
    }, (error) => isCurrent && setProblem(error.message)), EVERY);
    return () => { isCurrent = false; stop(); };
  }, [id]);

  const newest = messages?.at(-1)?.id;
  useEffect(() => {
    if (newest) markGroupRead(id, newest).then(() => showRead(id), () => {});
  }, [id, newest]);

  // Stay at the newest message, unless the reader has scrolled up. Older messages must not move what they are reading.
  useLayoutEffect(() => {
    const box = list.current;
    if (!box) return;
    if (keep.current.fromEnd !== undefined) box.scrollTop = box.scrollHeight - keep.current.fromEnd;
    else if (keep.current.isAtEnd) box.scrollTop = box.scrollHeight;
    delete keep.current.fromEnd;
  }, [messages]);

  const loadOlder = () => fetchGroupMessages(id, messages[0].id).then((page) => {
    keep.current.fromEnd = list.current.scrollHeight - list.current.scrollTop;
    setMessages((old) => [...page, ...old]);
    setHasOlder(page.length === MESSAGE_PAGE);
  }, (error) => setProblem(error.message));

  const attempt = (action) => action.then(() => { setProblem(null); return true; }, (error) => { setProblem(error.message); return false; });
  const send = async (text, problemId) => {
    const isSent = await attempt(sendGroupMessage(id, text, problemId));
    if (isSent) {
      keep.current.isAtEnd = true;
      const page = await fetchGroupMessages(id).catch(() => null); // otherwise the next look shows it
      if (page) setMessages((old) => withNewest(old ?? [], page));
    }
    return isSent;
  };
  const remove = async (m) => {
    if (await attempt(deleteGroupMessage(id, m.id))) setMessages((all) => all.filter((x) => x.id !== m.id));
  };

  return (
    <section className="card chat">
      <div
        className="talk" ref={list} tabIndex={0} aria-label="Messages"
        onScroll={(e) => { const box = e.currentTarget; keep.current.isAtEnd = box.scrollHeight - box.scrollTop - box.clientHeight < NEAR_END; }}
      >
        {hasOlder && <button className="btn" onClick={loadOlder}>Show older messages</button>}
        {messages?.length === 0 && <p className="empty">No messages yet. Say hello, or share a problem that you want to solve together.</p>}
        <ol>
          {messages?.map((m, i) => {
            const day = dayText(m.sentAt);
            return [
              (i === 0 || dayText(messages[i - 1].sentAt) !== day) && <li className="date" key={`day ${m.id}`}>{day}</li>,
              <Message
                key={m.id} message={m} members={group.members} isMine={m.memberId === me.memberId} canDelete={me.isAdmin || m.memberId === me.memberId}
                onDelete={remove} onReport={(message) => attempt(reportGroupMessage(id, message.id))}
              />,
            ];
          })}
        </ol>
      </div>
      {problem && <p className="warn" role="alert">{problem}</p>}
      <Composer onSend={send} />
    </section>
  );
}
