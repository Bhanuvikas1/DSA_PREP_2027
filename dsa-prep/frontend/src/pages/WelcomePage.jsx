import { useState } from 'react';
import { logIn, resetPassword, sendEmailCode, signUp, startAgain, useAccount } from '../state/account.js';
import { isoOf } from '../domain/plan.js';
import AccountForm from '../components/AccountForm.jsx';
import TopicArt from '../components/TopicArt.jsx';

// Two of the forms send an email first (askForCode), and then ask for the code in it (codeFields).
const FORMS = {
  login: {
    title: 'Log in', fields: ['email', 'password'], button: 'Log in',
    send: ({ email, password }) => logIn(email, password),
  },
  signup: {
    title: 'Create an account', fields: ['email', 'newPassword'], button: 'Continue',
    askForCode: ({ email, invitationCode }) => sendEmailCode(email, 'SIGN_UP', invitationCode),
    codeFields: ['code'], codeButton: 'Create account',
    send: ({ email, code, newPassword, invitationCode }) => signUp(email, code, newPassword, invitationCode, isoOf(new Date())),
  },
  recover: {
    title: 'Set a new password', fields: ['email'], button: 'Send me a code',
    askForCode: ({ email }) => sendEmailCode(email, 'PASSWORD_RESET'),
    codeFields: ['code', 'newPassword'], codeButton: 'Save new password',
    send: ({ email, code, newPassword }) => resetPassword(email, code, newPassword),
  },
};

function CodeStep({ form, values, back }) {
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  const sendAgain = async () => {
    setBusy(true);
    try {
      await form.askForCode(values);
      setMessage('We sent a new email. Only the newest code works.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <h2>Check your email</h2>
      <p>{form === FORMS.recover ? <>If <b>{values.email}</b> has an account, we sent a code to it.</> : <>We sent an email to <b>{values.email}</b>.</>} It can take a minute. If you don&apos;t see it, look in your spam folder.</p>
      <AccountForm fields={form.codeFields} button={form.codeButton} send={async (more) => { await form.send({ ...values, ...more }); startAgain(); }} />
      <p role="status">{message}</p>
      <div className="nav">
        <button className="btn" disabled={busy} onClick={sendAgain}>Send a new code</button>
        <button className="btn" onClick={back}>Change the address</button>
      </div>
    </>
  );
}

function Entry({ form }) {
  const { invitationRequired } = useAccount();
  const [values, setValues] = useState(null); // of the first step, once the email is on its way
  if (values) return <CodeStep form={form} values={values} back={() => setValues(null)} />;
  const submit = async (given) => {
    const trimmed = { ...given, email: given.email.trim() };
    if (form.askForCode) {
      await form.askForCode(trimmed);
      setValues(trimmed);
    } else {
      await form.send(trimmed);
      startAgain();
    }
  };
  return (
    <>
      <h2>{form.title}</h2>
      <AccountForm fields={form === FORMS.signup && invitationRequired ? [...form.fields, 'invitationCode'] : form.fields} button={form.button} send={submit} />
    </>
  );
}

/** What someone sees before logging in. */
export default function WelcomePage({ form, isInvited }) {
  const open = FORMS[form] ? form : 'login';
  const { invitationRequired } = useAccount();
  return (
    <main className="welcome">
      <div className="hero">
        <p className="logo">dsa100</p>
        <h1>100 days to interview ready</h1>
        <p>Learn data structures and algorithms from zero, a little every day.</p>
        <ul>
          <li>67 concepts, explained with everyday examples</li>
          <li>More than 200 problems and 29 contests</li>
          <li>System design sessions</li>
          <li>A plan that fits your time, from 30 minutes a day</li>
          <li>A code editor for Java, Python, C#, C and C++</li>
        </ul>
        <TopicArt of="twoptr" />
      </div>
      <section className="card">
        {isInvited && <p className="sent">A friend invited you to a study group. Log in or create an account first, and the invitation opens by itself.{invitationRequired && ' For a new account you also need the invitation code of this site.'}</p>}
        <Entry key={open} form={FORMS[open]} />
        <nav aria-label="Other ways in">
          {open !== 'login' && <a href="#/login">I have an account</a>}
          {open !== 'signup' && <a href="#/signup">Create an account</a>}
          {open !== 'recover' && <a href="#/recover">I forgot my password</a>}
          <a href="#/about">About me</a>
          <a href="#/privacy">Privacy</a>
        </nav>
      </section>
    </main>
  );
}
