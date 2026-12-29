import Banner from '../components/Banner.jsx';

export default function PrivacyPage() {
  return (
    <>
      <Banner tone="sky" title="Privacy" />
      <main className="band"><div className="in">
        <article className="card reading">
          <h3>What this site stores about you</h3>
          <ul>
            <li>Your email address. It is your login, and the site sends codes to it when you create your account or forget your password.</li>
            <li>Your password, in a form that can&apos;t be turned back into the original.</li>
            <li>What you enter here: finished days and problems, notes, explanations, programs and contest results.</li>
            <li>The days on which you opened the site.</li>
            <li>The owner of the site can see a list of all accounts: your email address, when you joined, your last visit, and how many problems and days you have finished.</li>
            <li>If you set up a profile: your name, the address of your page and your LeetCode user name. When you make the page public, everyone can see these and your results: solved problems, points, finished days, streak and contest scores.</li>
            <li>If you join a study group: the name you choose there and your messages. The members of the group see both, and also your results: solved problems, points, finished days, streak and contest scores. A message that someone reports is copied to the owner of the site, together with your email address.</li>
            <li>If you add a community problem: the problem, its tests, your solution and the name you choose for it. The owner of the site sees them with that name, and everyone can see them after the owner has approved them.</li>
            <li>The messages you send with Feedback or Report a mistake. The owner of the site reads them together with your email address.</li>
          </ul>
          <h3>What it does not do</h3>
          <ul>
            <li>It does not send you advertising, and other users never see your email address.</li>
            <li>It has no ads and no trackers, and it does not sell your data. Only the company that delivers the emails (Resend) gets your email address, and the hosting company stores the data.</li>
            <li>It uses one cookie, which only keeps you logged in for 30 days.</li>
          </ul>
          <h3>Your rights over your data</h3>
          <p>On the Account page you can download everything, or delete your account. Deleting removes your data at once. Only a published community problem stays, without your name. Copies in the backups disappear after about two weeks.</p>
          <p>The person who runs the server can technically read what you enter, so don&apos;t write secrets into your notes.</p>
          <p><a href="#/">Back</a></p>
        </article>
      </div></main>
    </>
  );
}
