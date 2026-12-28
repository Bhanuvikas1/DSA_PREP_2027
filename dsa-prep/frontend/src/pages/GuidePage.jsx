import { useEffect } from 'react';
import sizes from '../guide/sizes.json';
import { chaptersOf } from '../domain/guide.js';
import { useProgress } from '../state/progress.js';
import { startTour } from '../state/tour.js';
import Banner from '../components/Banner.jsx';
import Icon from '../components/Icon.jsx';

const PICTURES = import.meta.glob('../guide/*.webp', { eager: true, import: 'default' });

/** The size is known before the picture arrives, so the page does not jump. */
const Picture = ({ id, alt }) => <img src={PICTURES[`../guide/${id}.webp`]} width={sizes[id][0]} height={sizes[id][1]} alt={alt} />;

const linkTo = (chapter, feature) => `#/guide/${chapter.path}${feature ? `/${feature.id}` : ''}`;

/** The way of learning in five steps, as [title, text, chapter, feature]. */
const ROUTINE = [
  ['Learn the idea', 'Read the lesson of the day. It starts from zero.', 'learn', 'concept'],
  ['Solve problems', 'Explain your idea, write the code, and test it.', 'solve', 'editor'],
  ['Rate yourself', 'Say how confident you feel, from 1 to 5.', 'solve', 'rate'],
  ['Repeat', 'Problems come back before you forget them.', 'remember', 'revision'],
  ['Prove it', 'Take the contest at the end of each topic.', 'contests', 'contest'],
];

function Overview({ chapters }) {
  return (
    <>
      <section>
        <h2>How it works</h2>
        <ol className="routine">
          {ROUTINE.map(([title, text, chapter, feature]) => (
            <li key={title}><a className="card" href={`#/guide/${chapter}/${feature}`}><b>{title}</b><span>{text}</span></a></li>
          ))}
        </ol>
      </section>
      <section>
        <h2>Everything you can do here</h2>
        <div className="cards chapters">
          {chapters.map((chapter) => (
            <div className="card" key={chapter.path}>
              <Picture id={chapter.features[0].id} alt="" />
              <h3><a href={linkTo(chapter)}>{chapter.title}</a></h3>
              <ul>{chapter.features.map((f) => <li key={f.id}><a href={linkTo(chapter, f)}>{f.title}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Feature({ feature }) {
  const { id, title, text, steps, tip, alt, href, link } = feature;
  return (
    <section className="card feature" id={`guide-${id}`}>
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
        {steps.length === 1 && <p>{steps[0]}</p>}
        {steps.length > 1 && <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>}
        {tip && <p className="hint"><b>Good to know:</b> {tip}</p>}
        <a className="btn" href={href}>{link}<Icon name="next" /></a>
      </div>
      <Picture id={id} alt={alt} />
    </section>
  );
}

function Chapter({ chapter, before, next, feature }) {
  useEffect(() => {
    if (feature) document.getElementById(`guide-${feature}`)?.scrollIntoView();
  }, [chapter.path, feature]);
  return (
    <>
      <p className="lead">{chapter.intro}</p>
      {chapter.features.map((f) => <Feature key={f.id} feature={f} />)}
      <div className="stepnav">
        <a className="btn" href={before ? linkTo(before) : '#/guide'}><Icon name="back" />{before?.title ?? 'Overview'}</a>
        {next ? <a className="btn go" href={linkTo(next)}>Next: {next.title}<Icon name="next" /></a> : <a className="btn go" href="#/">Start learning<Icon name="next" /></a>}
      </div>
    </>
  );
}

/** Everything the site offers, with a picture of each part. `path` is a chapter, and `feature` the part of it to show first. */
export default function GuidePage({ path, feature }) {
  const progress = useProgress();
  const chapters = chaptersOf(progress);
  const at = chapters.findIndex((c) => c.path === path);
  const tabs = [
    { href: '#/guide', label: 'Overview', open: at < 0 },
    ...chapters.map((c, i) => ({ href: linkTo(c), label: c.title, open: i === at })),
  ];
  return (
    <>
      <Banner tone="sun"
        title="Site guide" tabs={tabs} tabsLabel="Chapters of the guide"
        side={<button className="btn go" disabled={!progress.ready} onClick={startTour}><Icon name="play" />Start the tour</button>}
      >
        <p>Every part of the site, with a picture and how to use it. Or take the tour and see it live.</p>
      </Banner>
      <main className="band" key={at}><div className="in guidepage">
        {at < 0 ? <Overview chapters={chapters} /> : <Chapter chapter={chapters[at]} before={chapters[at - 1]} next={chapters[at + 1]} feature={feature} />}
      </div></main>
    </>
  );
}
