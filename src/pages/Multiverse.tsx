import { lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Stage } from '../three/Stage';
import { universes, universeById } from '../content/universes';
import { characters, characterById } from '../content/characters';
import { titles } from '../content/titles';
import { travels } from '../content/travels';

const MultiverseScene = lazy(() => import('../three/MultiverseScene'));

const travelers = characters.filter(c => (travels[c.id] ?? []).length > 0).sort((a, b) => a.name.localeCompare(b.name));
const uname = (id: string) => universeById[id]?.designation ?? 'Another reality';

export default function Multiverse({ id, trace }: { id?: string; trace?: string }) {
  const tc = trace ? characterById[trace] : undefined;
  const stops = tc ? travels[tc.id] ?? [] : [];
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => { setActive(0); setAuto(true); }, [trace]);
  useEffect(() => {
    if (!stops.length || !auto) return;
    const t = setInterval(() => setActive(a => (a + 1) % stops.length), 2400);
    return () => clearInterval(t);
  }, [stops.length, auto]);
  const selected = id && universeById[id] ? id : null;
  const u = selected && !tc ? universeById[selected] : null;
  const select = (x: string | null) => { location.hash = x ? `u-${x}` : 'multiverse'; };
  const residents = u ? characters.filter(c => c.universes.includes(u.id)) : [];
  const visitors = u ? characters.filter(c => (travels[c.id] ?? []).some(s => s.to === u.id && s.from !== u.id)) : [];
  const works = u ? titles.filter(t => t.universe === u.id) : [];
  return (
    <section className="relative h-[100svh] min-h-[600px] overflow-hidden" aria-labelledby="mvh">
      <Stage className="absolute inset-0" label="Interactive 3D galaxy of universes. Use the list to choose a universe." camera={{ position: [0, 9, 20], fov: 55 }}
        fallback={<div className="stars2d" />}>
        <MultiverseScene selected={tc ? null : selected} onSelect={select} trace={tc ? stops : undefined} traceColor={tc?.color} active={active} />
      </Stage>
      <div className="pointer-events-none absolute inset-0 flex flex-col" style={{ background: 'linear-gradient(180deg, #0c0809ee 0%, #0c080900 30%), linear-gradient(90deg, #0c0809bb 0%, #0c080900 28%)' }}>
        <div className="wrap pt-24">
          <h1 id="mvh" className="text-[clamp(44px,7vw,88px)] m-0">The Multiverse</h1>
          <p className="text-mute max-w-[46ch] m-0 hidden sm:block">Drag to orbit, pinch or scroll to zoom, tap a world to fly there. Every branch grows from the Sacred Timeline at the center.</p>
          <label className="pointer-events-auto mt-3 inline-flex items-center gap-2 text-[14px] text-mute">Trace a traveler
            <select value={trace ?? ''} onChange={e => { location.hash = e.target.value ? `trace-${e.target.value}` : 'multiverse'; }} className="bg-panel border border-line rounded-full px-3 h-11 text-ink text-[16px] max-w-[220px]">
              <option value="">None</option>{travelers.map(c => <option key={c.id} value={c.id}>{c.name} ({travels[c.id].length})</option>)}
            </select>
          </label>
        </div>
        <nav aria-label="Universes" className="pointer-events-auto mt-auto mb-4 scroll-x flex gap-2 px-4 pb-1 lg:hidden">
          {universes.map(x => <button key={x.id} className="chip bg-ground/70 backdrop-blur" aria-pressed={selected === x.id} onClick={() => select(x.id)}>{x.designation}</button>)}
        </nav>
      </div>
      <nav aria-label="Universes" className="hidden lg:block absolute left-[max(16px,calc((100vw-1240px)/2+32px))] top-[330px] bottom-8 w-[220px] overflow-y-auto pointer-events-auto">
        <ul className="list-none m-0 p-0 grid gap-1">
          {universes.map(x => (
            <li key={x.id}><button onClick={() => select(x.id)} aria-current={selected === x.id} className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-xl text-[14px] ${selected === x.id ? 'bg-white/10 text-ink' : 'text-mute hover:text-ink'}`}>
              <span className="size-2.5 rounded-full shrink-0" style={{ background: x.color, boxShadow: `0 0 10px ${x.color}` }} />{x.designation}</button></li>
          ))}
        </ul>
      </nav>
      <AnimatePresence>
        {tc && (
          <motion.aside key={'tr-' + tc.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
            className="absolute z-10 right-3 left-3 bottom-16 lg:left-auto lg:bottom-auto lg:top-24 lg:right-[max(16px,calc((100vw-1240px)/2+32px))] lg:w-[400px] max-h-[50vh] lg:max-h-[calc(100svh-130px)] overflow-y-auto panel !bg-ground/85 backdrop-blur-md p-6">
            <div className="flex justify-between items-start gap-3">
              <div><p className="m-0 font-semibold" style={{ color: tc.color }}>Travel history · {stops.length} crossings</p><h2 className="text-[36px] m-0">{tc.name}</h2></div>
              <button className="btn btn-ghost !px-3 shrink-0" onClick={() => { location.hash = 'multiverse'; }} aria-label="Stop tracing">✕</button>
            </div>
            <div className="flex gap-2 my-3">
              <button className="chip" aria-pressed={auto} onClick={() => setAuto(a => !a)}>{auto ? 'Pause' : 'Play'}</button>
              <a href={`#c-${tc.id}`} className="chip no-underline">Full profile</a>
            </div>
            <ol className="list-none m-0 p-0 grid gap-2" aria-live="polite">
              {stops.map((s, i) => (
                <li key={i}>
                  <button onClick={() => { setAuto(false); setActive(i); }} aria-current={i === active}
                    className={`w-full text-left rounded-xl p-3 border transition-colors ${i === active ? 'border-gold bg-white/5' : 'border-transparent'}`}>
                    <span className="text-[13px] text-mute">{i + 1}. {s.when} · {s.source === 'comics' ? 'Comics' : 'Screen'}</span>
                    <span className="block font-semibold text-[14px]"><span style={{ color: universeById[s.from]?.color }}>{uname(s.from)}</span> → <span style={{ color: universeById[s.to]?.color }}>{uname(s.to)}</span></span>
                    {i === active && <span className="block text-[14px] mt-1">{s.how}</span>}
                  </button>
                </li>
              ))}
            </ol>
          </motion.aside>
        )}
        {u && (
          <motion.aside key={u.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
            className="absolute z-10 right-3 left-3 bottom-16 lg:left-auto lg:bottom-auto lg:top-24 lg:right-[max(16px,calc((100vw-1240px)/2+32px))] lg:w-[400px] max-h-[55vh] lg:max-h-[calc(100svh-130px)] overflow-y-auto panel !bg-ground/85 backdrop-blur-md p-6"
            aria-live="polite">
            <div className="flex justify-between items-start gap-3">
              <div><p className="m-0 font-semibold" style={{ color: u.color }}>{u.designation} · {u.kind}</p><h2 className="text-[36px] m-0">{u.name}</h2></div>
              <button className="btn btn-ghost !px-3 shrink-0" onClick={() => select(null)} aria-label="Close">✕</button>
            </div>
            <p className="text-[15px]">{u.summary}</p>
            <p className="text-[14px] text-mute"><strong className="text-ink">Status:</strong> {u.status}</p>
            <h3 className="text-[22px] mb-1">Key stories</h3>
            <ul className="m-0 ps-5 text-[14px]">{u.notable.map(n => <li key={n}>{n}</li>)}</ul>
            {residents.length > 0 && <><h3 className="text-[22px] mb-2">Residents</h3><div className="flex flex-wrap gap-2">{residents.slice(0, 18).map(c => <a key={c.id} href={`#c-${c.id}`} className="chip no-underline">{c.name}</a>)}</div></>}
            {visitors.length > 0 && <><h3 className="text-[22px] mb-2">Visitors from other realities</h3><div className="flex flex-wrap gap-2">{visitors.map(c => <a key={c.id} href={`#c-${c.id}`} className="chip no-underline" style={{ borderColor: c.color }}>{c.name}</a>)}</div></>}
            {works.length > 0 && <><h3 className="text-[22px] mb-2">On screen</h3><div className="flex flex-wrap gap-2">{works.slice(0, 12).map(t => <a key={t.id} href={`#t-${t.id}`} className="chip no-underline">{t.title}</a>)}</div></>}
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  );
}
