import { useState } from 'react';
import { changePassword, deleteAccount, logOut, startAgain, useAccount } from '../state/account.js';
import { download, readFile, restore } from '../state/backup.js';
import { useProgress } from '../state/progress.js';
import AccountForm from '../components/AccountForm.jsx';
import Banner from '../components/Banner.jsx';
import ResetProgress from '../components/ResetProgress.jsx';
import { Fold } from '../components/Text.jsx';

function Backup() {
  const progress = useProgress();
  const [items, setItems] = useState(null); // of the chosen file, until the user confirms
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  const save = () => download().catch((error) => setMessage(error.message));
  const choose = async (e) => {
    const [file] = e.target.files;
    e.target.value = '';
    setItems(null);
    setMessage(null);
    if (!file) return;
    try {
      setItems(await readFile(file));
    } catch (error) {
      setMessage(error.message);
    }
  };
  const confirm = async () => {
    setBusy(true);
    try {
      const refused = await restore(items);
      setMessage(refused ? `Loaded. ${refused} ${refused === 1 ? 'entry was' : 'entries were'} skipped, such as contests that you have already taken here.` : 'Your progress was loaded.');
      setItems(null);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="card">
      <h3>Your progress as a file</h3>
      <p>Download everything you have entered, as a backup or to move it to another copy of this site.</p>
      <div className="nav">
        <button className="btn go" disabled={!progress.ready} onClick={save}>Download my progress</button>
        <label className="btn">Load a file<input type="file" accept=".json,application/json" disabled={!progress.ready || busy} onChange={choose} /></label>
      </div>
      {items && (
        <div className="box">
          <p>This file holds {items.length - 1} entries. They replace what you have saved here for the same days and problems.</p>
          <div className="nav">
            <button className="btn go" disabled={busy} onClick={confirm}>{busy ? 'Loading…' : 'Load them'}</button>
            <button className="btn" disabled={busy} onClick={() => setItems(null)}>Cancel</button>
          </div>
        </div>
      )}
      <p role="status">{message}</p>
    </section>
  );
}

function Reset() {
  return (
    <section className="card">
      <h3>Reset progress</h3>
      <p>Start again from zero, with today as day 1. You see exactly what is deleted before anything happens.</p>
      <ResetProgress className="btn danger" />
    </section>
  );
}

function Login({ email }) {
  const { ownsSite } = useAccount();
  const [changed, setChanged] = useState(false);
  const [problem, setProblem] = useState(null);
  const leave = () => logOut().then(startAgain, (error) => setProblem(error.message));
  return (
    <section className="card">
      <h3>Your login</h3>
      <p>You are logged in as <b>{email}</b>.</p>
      <p><button className="btn" onClick={leave}>Log out</button></p>
      {problem && <p className="warn">{problem}</p>}
      <div className="folds">
        <Fold title="Change my password">
          <p>This logs you out everywhere else.</p>
          {changed ? <p role="status">Your password was changed.</p>
            : <AccountForm fields={['password', 'newPassword']} button="Change password" send={async (values) => { await changePassword(values.password, values.newPassword); setChanged(true); }} />}
        </Fold>
        <Fold title="Delete my account">
          <p>This deletes your account and all your progress at once. It can&apos;t be undone, so download your progress first if you want to keep it.</p>
          {ownsSite && <p className="warn">You own this site. After this, nobody can read messages or change the About me page any more.</p>}
          <AccountForm danger fields={['password']} button="Delete my account for ever" send={async (values) => { await deleteAccount(values.password); startAgain(); }} />
        </Fold>
      </div>
      <p><a href="#/privacy">What this site stores about you</a></p>
    </section>
  );
}

/** Backups for everyone, and the login for the site on the internet. */
export default function AccountPage() {
  const { loginRequired, email } = useAccount();
  return (
    <>
      <Banner title={loginRequired ? 'Account' : 'Backup'} />
      <main className="band"><div className="in accounts">
        {loginRequired && <Login email={email} />}
        <Backup />
        <Reset />
      </div></main>
    </>
  );
}
