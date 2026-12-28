import { useState } from 'react';
import { ask, startAgain, useAccount } from '../account.js';
import { isoOf } from '../plan.js';
import AccountForm from './AccountForm.jsx';
import RecoveryCode from './RecoveryCode.jsx';

const FORMS = {
  login: {
    title: 'Log in', fields: ['name', 'password'], button: 'Log in',
    send: ({ name, password }) => ask('/login', { name: name.trim(), password }),
  },
  signup: {
    title: 'Create an account', fields: ['newName', 'newPassword'], button: 'Create account',
    send: ({ newName, newPassword, code }) => ask('', { name: newName.trim(), password: newPassword, code, startDate: isoOf(new Date()) }),
  },
  recover: {
    title: 'Set a new password', fields: ['name', 'recovery', 'newPassword'], button: 'Save new password',
    send: ({ name, recovery, newPassword }) => ask('/recover', { name: name.trim(), recovery, password: newPassword }),
  },
};

/** What someone sees before logging in. */
export default function WelcomePage({ form }) {
  const { codeNeeded } = useAccount();
  const [recovery, setRecovery] = useState(null);
  const open = FORMS[form] ? form : 'login';
  const { title, fields, button, send } = FORMS[open];
  const submit = async (values) => {
    const answer = await send(values);
    if (answer?.recovery) setRecovery(answer.recovery);
    else startAgain();
  };
  return (
    <main className="welcome">
      <div>
        <h1>100 days to interview ready</h1>
        <p>Learn data structures and algorithms from zero, a little every day.</p>
        <ul>
          <li>67 concepts, explained with everyday examples</li>
          <li>More than 200 problems and 29 contests</li>
          <li>System design every week</li>
          <li>A code editor for Java, Python, C#, C and C++</li>
        </ul>
      </div>
      {recovery ? <RecoveryCode code={recovery} done={startAgain} /> : (
        <section className="card">
          <h2>{title}</h2>
          <AccountForm key={open} fields={open === 'signup' && codeNeeded ? [...fields, 'code'] : fields} button={button} send={submit} />
          <nav aria-label="Other ways in">
            {open !== 'login' && <a href="#/login">I have an account</a>}
            {open !== 'signup' && <a href="#/signup">Create an account</a>}
            {open !== 'recover' && <a href="#/recover">I forgot my password</a>}
            <a href="#/privacy">Privacy</a>
          </nav>
        </section>
      )}
    </main>
  );
}
