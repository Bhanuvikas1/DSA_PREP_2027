import { useState } from 'react';

const FIELDS = {
  name: { label: 'Name', autoComplete: 'username' },
  newName: { label: 'Name', autoComplete: 'username', note: '3 to 30 letters or digits. It does not have to be your real name.' },
  password: { label: 'Password', type: 'password', autoComplete: 'current-password' },
  newPassword: { label: 'New password', type: 'password', autoComplete: 'new-password', note: 'At least 10 characters.' },
  recoveryCode: { label: 'Recovery code', autoComplete: 'off' },
  invitationCode: { label: 'Invitation code', autoComplete: 'off', note: 'You get it from the person who runs this site.' },
};

/** A form for account questions. `send` gets the values and may throw an error with a message for the user. */
export default function AccountForm({ fields, button, send, danger }) {
  const [values, setValues] = useState({});
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setProblem(null);
    try {
      await send(values);
    } catch (error) {
      setProblem(error.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <form className="account" onSubmit={submit}>
      {fields.map((key) => {
        const { label, note, ...rest } = FIELDS[key];
        return (
          <label key={key}>{label}
            <input required {...rest} value={values[key] ?? ''} onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
            {note && <small>{note}</small>}
          </label>
        );
      })}
      <p className="warn" role="alert">{problem}</p>
      <button className={danger ? 'btn danger' : 'btn go'} disabled={busy}>{busy ? 'One moment…' : button}</button>
    </form>
  );
}
