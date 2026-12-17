import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { timeline } from '../content/timeline';
import { titles } from '../content/titles';
import { travels } from '../content/travels';
import { characterById } from '../content/characters';
import { universeById } from '../content/universes';
import { PageTitle, Reveal } from '../components/Reveal';
import { reducedMotion } from '../lib/device';

type Mode = 'publication' | 'mcu' | 'release' | 'travels';
const yearOf = (w: string) => { const m = w.match(/\d{4}/); return m ? +m[0] : w.startsWith('Before') || w.startsWith('The Big') ? -1 : 9999; };
const un = (id: string) => universeById[id]?.designation ?? 'Another reality';

export default function Timeline() {
  const [mode, setMode] = useState<Mode>('publication');
  const line = useRef<HTMLDivElement>(null);
  const items = useMemo(() => {
    if (mode === 'release') return titles.filter(t => t.studio === 'MCU').sort((a, b) => a.date.localeCompare(b.date))
      .map(t => ({ year: t.date.slice(0, 7), title: t.title, text: t.synopsis, era: t.phase ? `Phase ${t.phase}` : '', href: `#t-${t.id}` }));
    if (mode === 'travels') return Object.entries(travels).flatMap(([cid, list]) => list.filter(s => s.from !== s.to).map(s => ({ s, c: characterById[cid] })))
      .filter(x => x.c).sort((a, b) => yearOf(a.s.when) - yearOf(b.s.when))
      .map(({ s, c }) => ({ year: s.when, title: `${c.name}: ${un(s.from)} → ${un(s.to)}`, text: s.how, era: s.source === 'comics' ? 'Comics crossings' : 'Screen crossings', href: `#trace-${c.id}` }))
      .sort((a, b) => (a.era === b.era ? 0 : a.era === 'Comics crossings' ? -1 : 1));
    return timeline.filter(e => e.track === mode).sort((a, b) => a.order - b.order).map(e => ({ ...e, href: undefined as string | undefined }));
  }, [mode]);
  useLayoutEffect(() => {
    if (reducedMotion() || !line.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.tl-bar', { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: line.current, start: 'top 70%', end: 'bottom 70%', scrub: true } });
    }, line);
    return () => ctx.revert();
  }, [mode]);
  let lastEra = '';
  return (
    <>
      <PageTitle kicker="From Marvel Comics #1 to Secret Wars" title="Timeline">Switch between Marvel's real-world publishing history, the MCU's in-universe chronology, the MCU in order of release, and every character's jumps between universes.</PageTitle>
      <div className="wrap flex flex-wrap gap-2 mb-10 sticky top-16 z-20 py-3 bg-ground/80 backdrop-blur" role="group" aria-label="Timeline track">
        {([['publication', 'Publishing history'], ['mcu', 'MCU in-universe'], ['release', 'MCU release order'], ['travels', 'Multiverse travels']] as [Mode, string][]).map(([m, l]) =>
          <button key={m} className="chip" aria-pressed={mode === m} onClick={() => setMode(m)}>{l}</button>)}
      </div>
      <div ref={line} className="wrap relative">
        <div className="absolute left-[calc(clamp(16px,4vw,32px)+7px)] md:left-1/2 top-0 bottom-0 w-[2px] bg-line"><div className="tl-bar size-full bg-gradient-to-b from-gold via-red to-doom" /></div>
        <ol className="list-none m-0 p-0 grid gap-6">
          {items.map((e, i) => {
            const showEra = e.era && e.era !== lastEra; lastEra = e.era;
            const right = i % 2 === 1;
            return (
              <li key={mode + i} className="relative">
                {showEra && <p className="display text-[28px] text-gold ps-10 md:ps-0 md:text-center m-0 mb-4">{e.era}</p>}
                <div className={`relative ps-10 md:ps-0 md:w-1/2 ${right ? 'md:ms-auto md:ps-10' : 'md:pe-10 md:text-right'}`}>
                  <span className={`absolute top-6 size-4 rounded-full bg-red ring-4 ring-ground left-0 ${right ? 'md:-left-2' : 'md:left-auto md:-right-2'}`} />
                  <Reveal>
                    {(() => {
                      const inner = <><p className="display text-[34px] text-gold m-0">{e.year}</p><h2 className="text-[28px] m-0">{e.title}</h2><p className="text-mute m-0 mt-1 text-[15px]">{e.text}</p></>;
                      return e.href ? <a href={e.href} className="panel block p-5 no-underline hover:border-gold">{inner}</a> : <div className="panel p-5">{inner}</div>;
                    })()}
                  </Reveal>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
