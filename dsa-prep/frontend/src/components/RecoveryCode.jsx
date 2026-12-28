import { useState } from 'react';

/** Shows a new recovery code. It can't be shown again, so the user confirms that it is stored. */
export default function RecoveryCode({ code, done }) {
  const [stored, setStored] = useState(false);
  return (
    <section className="card recovery">
      <h2>Save your recovery code</h2>
      <p>If you forget your password, this code is the only way back into your account. The site does not know your email address, and it can&apos;t show the code again.</p>
      <output>{code}</output>
      <p>Write it down, or store it in your password manager.</p>
      <label><input type="checkbox" checked={stored} onChange={(e) => setStored(e.target.checked)} /> I have saved it</label>
      <button className="btn go" disabled={!stored} onClick={done}>Continue</button>
    </section>
  );
}
