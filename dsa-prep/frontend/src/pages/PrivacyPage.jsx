import Banner from '../components/Banner.jsx';

export default function PrivacyPage() {
  return (
    <>
      <Banner title="Privacy" />
      <main className="band"><div className="in">
        <article className="card reading">
          <h3>What this site stores about you</h3>
          <ul>
            <li>The name you chose. It does not have to be your real name.</li>
            <li>Your password and your recovery code, in a form that can&apos;t be turned back into the original.</li>
            <li>What you enter here: finished days and problems, notes, explanations, programs and contest results.</li>
            <li>The messages you send with Feedback or Report a mistake. The owner of the site reads them together with your name.</li>
          </ul>
          <h3>What it does not do</h3>
          <ul>
            <li>It does not ask for your email address.</li>
            <li>It has no ads and no trackers, and it does not share your data with anyone.</li>
            <li>It uses one cookie, which only keeps you logged in for 30 days.</li>
          </ul>
          <h3>Your rights over your data</h3>
          <p>On the Account page you can download everything, or delete your account. Deleting removes your data at once. Copies in the backups disappear after about two weeks.</p>
          <p>The person who runs the server can technically read what you enter, so don&apos;t write secrets into your notes.</p>
          <p><a href="#/">Back</a></p>
        </article>
      </div></main>
    </>
  );
}
