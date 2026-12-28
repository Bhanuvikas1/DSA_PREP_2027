import Banner from '../components/Banner.jsx';
import MessageForm from '../components/MessageForm.jsx';
import { useAccount } from '../state/account.js';

export default function FeedbackPage() {
  const { loginRequired } = useAccount();
  return (
    <>
      <Banner tone="coral" art="people" title="Feedback"><p>What do you like, what is confusing, and what is missing? Every message helps to make this site better.</p></Banner>
      <main className="band"><div className="in">
        <section className="card narrow">
          <MessageForm target={null} label="Your message" />
          <p className="soft">For a mistake in a lesson or a problem, use <b>Report a mistake</b> at the end of that page. It also sends where you were.</p>
          {loginRequired && <p className="soft">The owner of this site sees your message and your email address, so they can answer you.</p>}
        </section>
      </div></main>
    </>
  );
}
