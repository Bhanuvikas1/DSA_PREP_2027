import Banner from '../components/Banner.jsx';
import PlanSettings from '../components/PlanSettings.jsx';

/** Everything the user can set. `opensOrder` shows the topics at once. */
export default function SettingsPage({ opensOrder }) {
  return (
    <>
      <Banner title="Settings"><p>Fit the plan to your time, and choose how the site looks. Nothing in the plan changes until you save it.</p></Banner>
      <main className="band"><div className="in"><PlanSettings key={opensOrder ? 'order' : 'plan'} opensOrder={opensOrder} /></div></main>
    </>
  );
}
