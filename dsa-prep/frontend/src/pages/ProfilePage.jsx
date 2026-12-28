import { useEffect, useState } from 'react';
import { fetchProfile, putProfile } from '../api/profile.js';
import Banner from '../components/Banner.jsx';
import { handleFrom, leetcodeName, profilePath } from '../domain/profile.js';

const NEW = { handle: '', name: '', leetcode: '', isPublic: false };
const addressOf = (handle) => `${window.location.origin}/${profilePath(handle)}`;

function Share({ handle }) {
  const [copied, setCopied] = useState(false);
  const address = addressOf(handle);
  const copy = () => navigator.clipboard.writeText(address).then(() => setCopied(true), () => {});
  return (
    <section className="card share">
      <h3>Your page is public</h3>
      <p>Put this link in your CV, on LinkedIn or on LeetCode. Everyone who has it can open your page, without an account.</p>
      <p className="address">{address}</p>
      <div className="nav">
        <button className="btn go" onClick={copy}>Copy the link</button>
        <a className="btn" href={profilePath(handle)}>See my page</a>
        <span role="status">{copied && 'Copied'}</span>
      </div>
    </section>
  );
}

function Form({ saved, onSaved }) {
  const [values, setValues] = useState(saved ?? NEW);
  const [ownHandle, setOwnHandle] = useState(Boolean(saved)); // until then the address follows the name
  const [state, setState] = useState({});
  const change = (next) => {
    setValues({ ...values, ...next });
    setState({});
  };
  const save = async (e) => {
    e.preventDefault();
    const leetcode = leetcodeName(values.leetcode);
    if (leetcode === null) {
      setState({ problem: 'That is not a LeetCode user name. Paste the link to your profile, or type only the name.' });
      return;
    }
    const next = { ...values, name: values.name.trim(), leetcode };
    setState({ busy: true });
    try {
      await putProfile(next);
      setValues(next);
      setOwnHandle(true);
      setState({ done: true });
      onSaved(next);
    } catch (error) {
      setState({ problem: error.message });
    }
  };
  return (
    <form className="account card" onSubmit={save}>
      <label>Name on your page
        <input required maxLength={60} value={values.name} onChange={(e) => change({ name: e.target.value, ...(!ownHandle && { handle: handleFrom(e.target.value) }) })} />
        <small>It can be a nickname.</small>
      </label>
      <label>Address of your page
        <input
          required minLength={3} maxLength={20} pattern="[a-z0-9]+(-[a-z0-9]+)*" title="Small letters, digits and single hyphens" autoCapitalize="none" spellCheck={false}
          value={values.handle} onChange={(e) => { setOwnHandle(true); change({ handle: e.target.value.toLowerCase() }); }}
        />
        <small className="address">{addressOf(values.handle || 'your-name')}</small>
      </label>
      <label>Your LeetCode profile
        <input maxLength={200} placeholder="https://leetcode.com/u/your-name" autoCapitalize="none" spellCheck={false} value={values.leetcode} onChange={(e) => change({ leetcode: e.target.value })} />
        <small>Paste the link or type your user name. You can leave it empty.</small>
      </label>
      <label className="switch">
        <input type="checkbox" checked={values.isPublic} onChange={(e) => change({ isPublic: e.target.checked })} />
        <span>Make my page public</span>
      </label>
      <p className="warn" role="alert">{state.problem}</p>
      <div className="nav">
        <button className="btn go" disabled={state.busy}>{state.busy ? 'Saving…' : 'Save'}</button>
        <span role="status">{state.done && (values.isPublic ? 'Saved. Your page is public.' : 'Saved. Only you can see this.')}</span>
      </div>
    </form>
  );
}

/** Where a user sets up the page that others can see. */
export default function ProfilePage() {
  const [saved, setSaved] = useState(); // null when there is none yet
  const [problem, setProblem] = useState(null);
  useEffect(() => { fetchProfile().then(setSaved, (error) => setProblem(error.message)); }, []);
  return (
    <>
      <Banner tone="pink" art="people" title="My profile"><p>Show others how far you have come, with a link to your LeetCode profile.</p></Banner>
      <main className="band"><div className="in accounts">
        {problem && <p className="warn">{problem}</p>}
        {saved?.isPublic && <Share key={saved.handle} handle={saved.handle} />}
        {saved !== undefined && <Form saved={saved} onSaved={setSaved} />}
        <section className="card">
          <h3>What others see</h3>
          <ul>
            <li>Your name and the link to LeetCode</li>
            <li>The problems you solved here, by difficulty and by pattern</li>
            <li>Your points, finished days, longest streak and contest scores</li>
          </ul>
          <p>They never see your email address, notes, explanations, code or mistakes. Your page is off until you switch it on, and you can switch it off at any time.</p>
          <p className="soft">This site can&apos;t copy your numbers from LeetCode, because LeetCode does not allow that. Your page shows what you did here, and the link shows the rest.</p>
        </section>
      </div></main>
    </>
  );
}
