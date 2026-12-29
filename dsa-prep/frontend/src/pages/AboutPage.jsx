import { useEffect, useState } from 'react';
import { fetchAbout, putAbout } from '../api/site.js';
import Banner from '../components/Banner.jsx';
import Icon from '../components/Icon.jsx';
import { Prose } from '../components/Text.jsx';
import { useAccount } from '../state/account.js';

const LINKS = { linkedin: 'LinkedIn', github: 'GitHub', website: 'Website' };
const FIELDS = [
  ['name', 'Name', { maxLength: 80 }],
  ['headline', 'One line about you', { maxLength: 160, placeholder: 'Software engineer, preparing for interviews' }],
];

function Form({ page, onSaved, onCancel }) {
  const [values, setValues] = useState(page);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const bind = (key) => ({ value: values[key], onChange: (e) => setValues({ ...values, [key]: e.target.value }) });
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    const next = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));
    try {
      await putAbout(next);
      onSaved(next);
    } catch (error) {
      setProblem(error.message);
      setBusy(false);
    }
  };
  return (
    <form className="account card narrow" onSubmit={save}>
      {FIELDS.map(([key, label, rest]) => <label key={key}>{label}<input {...rest} {...bind(key)} /></label>)}
      <label>Your story
        <textarea maxLength={5000} rows={9} {...bind('story')} />
        <small>Who are you, and why did you make this site? An empty line starts a new paragraph.</small>
      </label>
      {Object.entries(LINKS).map(([key, label]) => (
        <label key={key}>{label}<input type="url" maxLength={200} pattern="https://\S+" title="An address that starts with https://" placeholder="https://" {...bind(key)} /></label>
      ))}
      <p className="soft">Leave out what you don&apos;t want to show. When the site is on the internet, everyone can read this page, also without an account.</p>
      <p className="warn" role="alert">{problem}</p>
      <div className="nav">
        <button className="btn go" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

function Profile({ page }) {
  const links = Object.entries(LINKS).filter(([key]) => page[key]);
  return (
    <article className="card profile">
      {page.name && <div className="initial" aria-hidden="true">{[...page.name][0].toUpperCase()}</div>}
      <div>
        <h3>{page.name}</h3>
        <p className="lead">{page.headline}</p>
        <Prose text={page.story} />
        {links.length > 0 && (
          <div className="nav">
            {links.map(([key, label]) => <a key={key} className="btn" href={page[key]} target="_blank" rel="noreferrer">{label}<Icon name="link" /></a>)}
          </div>
        )}
      </div>
    </article>
  );
}

/** The page about the owner of the site, who can edit it right here. It also opens without a login. */
export default function AboutPage() {
  const { loginRequired, email, ownsSite } = useAccount();
  const [page, setPage] = useState(null);
  const [problem, setProblem] = useState(null);
  const [isEditing, setEditing] = useState(false);
  useEffect(() => { fetchAbout().then(setPage, (error) => setProblem(error.message)); }, []);
  const isEmpty = page && !Object.values(page).some(Boolean);
  return (
    <>
      <Banner tone="pink"
        title="About me"
        side={ownsSite && page && !isEditing && !isEmpty && <button className="btn" onClick={() => setEditing(true)}>Edit</button>}
      />
      <main className="band"><div className="in">
        {problem && <p className="warn">{problem}</p>}
        {page && (isEditing
          ? <Form page={page} onCancel={() => setEditing(false)} onSaved={(next) => { setPage(next); setEditing(false); }} />
          : !isEmpty ? <Profile page={page} />
            : (
              <section className="card narrow">
                <p>{ownsSite ? 'Tell your readers who you are. Only you can write this page.' : 'Nothing here yet.'}</p>
                {ownsSite && <p><button className="btn go" onClick={() => setEditing(true)}>Write it now</button></p>}
              </section>
            ))}
        {loginRequired && !email && <p><a href="#/">Back</a></p>}
      </div></main>
    </>
  );
}
