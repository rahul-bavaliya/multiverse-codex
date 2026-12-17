import { useMemo, useState } from 'react';
import { titles } from '../content/titles';
import type { Title } from '../content/types';
import { PageTitle, Reveal } from '../components/Reveal';
import { Poster } from '../components/Art';

type View = 'phase' | 'chrono' | 'other';

function Card({ t }: { t: Title }) {
  return (
    <a href={`#t-${t.id}`} className="panel group block p-5 no-underline h-full hover:border-red transition-colors">
      <Poster t={t} className="w-full aspect-[2/3] object-cover rounded-xl mb-4" />
      <div className="flex justify-between gap-2 text-[13px]"><span className="text-gold">{t.year} · {t.kind === 'film' ? 'Film' : t.kind === 'series' ? 'Series' : 'Special'}</span>{t.chrono && <span className="text-mute">#{t.chrono} in story order</span>}</div>
      <h3 className="display text-[28px] m-0 mt-1">{t.title}</h3>
      <p className="text-mute text-[14px] m-0 mt-1">{t.synopsis}</p>
      <span className="inline-block mt-3 text-[14px] font-semibold text-red group-hover:underline">▶ Trailer and where to watch</span>
    </a>
  );
}

export default function Movies() {
  const [view, setView] = useState<View>('phase');
  const [kind, setKind] = useState<'all' | 'film' | 'series'>('all');
  const filtered = useMemo(() => titles.filter(t => kind === 'all' || (kind === 'film' ? t.kind === 'film' : t.kind !== 'film')), [kind]);
  const groups = useMemo(() => {
    if (view === 'other') {
      const o = filtered.filter(t => t.studio !== 'MCU').sort((a, b) => a.date.localeCompare(b.date));
      return [['Fox X-Men and Fantastic Four', o.filter(t => t.studio === 'Fox')], ['Sony Spider-Man', o.filter(t => t.studio === 'Sony')], ['Spider-Verse animation', o.filter(t => t.studio === 'Sony Animation')], ['Other', o.filter(t => t.studio === 'Other')]] as [string, Title[]][];
    }
    const mcu = filtered.filter(t => t.studio === 'MCU');
    if (view === 'chrono') return [['MCU in story order', mcu.filter(t => t.chrono).sort((a, b) => a.chrono! - b.chrono!)], ['Outside the main timeline', mcu.filter(t => !t.chrono).sort((a, b) => a.date.localeCompare(b.date))]] as [string, Title[]][];
    return [1, 2, 3, 4, 5, 6].map(p => [`Phase ${p} · ${p <= 3 ? 'Infinity Saga' : 'Multiverse Saga'}`, mcu.filter(t => t.phase === p).sort((a, b) => a.date.localeCompare(b.date))]) as [string, Title[]][];
  }, [view, filtered]);
  return (
    <>
      <PageTitle kicker={`${titles.length} films, series and specials`} title="Movies & series">
        Every MCU release by phase or in story order, plus the Fox, Sony and Spider-Verse films. Each one opens with its official trailer and the licensed services that stream it.
      </PageTitle>
      <div className="wrap flex flex-wrap gap-2 mb-8 sticky top-16 z-20 py-3 bg-ground/80 backdrop-blur">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Order">
          {([['phase', 'By phase'], ['chrono', 'Story order'], ['other', 'Beyond the MCU']] as [View, string][]).map(([v, l]) => <button key={v} className="chip" aria-pressed={view === v} onClick={() => setView(v)}>{l}</button>)}
        </div>
        <div className="flex flex-wrap gap-2 ms-auto" role="group" aria-label="Type">
          {(['all', 'film', 'series'] as const).map(k => <button key={k} className="chip capitalize" aria-pressed={kind === k} onClick={() => setKind(k)}>{k === 'all' ? 'All' : k === 'film' ? 'Films' : 'Series'}</button>)}
        </div>
      </div>
      <div className="wrap grid gap-12">
        {groups.filter(([, l]) => l.length).map(([name, list]) => (
          <section key={name} aria-label={name}>
            <h2 className="text-[clamp(32px,5vw,52px)] m-0 mb-4">{name}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{list.map((t, i) => <Reveal key={t.id} delay={(i % 3) * 0.05}><Card t={t} /></Reveal>)}</div>
          </section>
        ))}
      </div>
    </>
  );
}
