import { useState } from 'react';
import { comics, readingOrders } from '../content/comics';
import { PageTitle, Reveal } from '../components/Reveal';

export default function Comics() {
  const tags = ['All', ...Array.from(new Set(comics.flatMap(c => c.tags)))];
  const [tag, setTag] = useState('All');
  const list = comics.filter(c => tag === 'All' || c.tags.includes(tag));
  return (
    <>
      <PageTitle kicker="Where the stories started" title="Comics library">Landmark issues and runs, plus reading orders that get you ready for what is coming to the screen.</PageTitle>
      <section className="wrap mb-16" aria-labelledby="ro">
        <h2 id="ro" className="text-[44px] m-0 mb-4">Reading orders</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {readingOrders.map((r, i) => (
            <Reveal key={r.id} delay={(i % 2) * 0.06}>
              <article className={`panel p-6 h-full ${r.id === 'doom' ? '!border-doom/50' : ''}`}>
                <h3 className="text-[32px] m-0" style={{ color: r.id === 'doom' ? 'var(--color-doom)' : undefined }}>{r.title}</h3>
                <p className="text-mute mt-1">{r.blurb}</p>
                <ol className="list-none m-0 p-0 grid gap-2">
                  {r.steps.map((s, n) => <li key={s} className="flex gap-3 items-baseline"><span className="display text-[22px] text-gold w-6 shrink-0">{n + 1}</span><span>{s}</span></li>)}
                </ol>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="wrap" aria-labelledby="ess">
        <h2 id="ess" className="text-[44px] m-0 mb-4">Essential reading</h2>
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter comics">{tags.map(t => <button key={t} className="chip" aria-pressed={tag === t} onClick={() => setTag(t)}>{t}</button>)}</div>
        <ul className="list-none m-0 p-0 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(c => (
            <li key={c.id} className="panel p-5">
              <p className="text-gold text-[13px] m-0">{c.years} · {c.tags.join(', ')}</p>
              <h3 className="text-[28px] m-0 mt-1">{c.title}</h3>
              <p className="text-mute text-[14px] m-0">{c.writer} &amp; {c.artist}</p>
              <p className="text-[15px] mb-0">{c.why}</p>
            </li>
          ))}
        </ul>
        <p className="text-mute text-[14px] mt-6">Read them legally on Marvel Unlimited or from your local comic shop and library.</p>
      </section>
    </>
  );
}
