import { lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Stage } from '../three/Stage';
import { Reveal } from '../components/Reveal';
import { CharacterCard } from './Characters';
import { characters, characterById } from '../content/characters';
import { universes } from '../content/universes';
import { titles } from '../content/titles';
import { reducedMotion } from '../lib/device';

const HeroScene = lazy(() => import('../three/HeroScene'));
const DOOMSDAY = new Date('2026-12-18T00:00:00');

export function Countdown({ big = false }: { big?: boolean }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const ms = DOOMSDAY.getTime() - now;
  if (ms <= 0) return <p className={`m-0 ${big ? 'text-[22px]' : ''} text-doom font-semibold`}>Now playing in theaters</p>;
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  return (
    <div className="flex gap-3" role="timer" aria-label={`${d} days ${h} hours until Avengers: Doomsday`}>
      {[[d, 'days'], [h, 'hrs'], [m, 'min'], [s, 'sec']].map(([v, l]) => (
        <div key={l} className={`text-center rounded-xl border border-doom/40 bg-doom/10 ${big ? 'px-4 py-3 min-w-[78px]' : 'px-3 py-2 min-w-[58px]'}`}>
          <div className={`display ${big ? 'text-[48px]' : 'text-[30px]'} tabular-nums`}>{String(v).padStart(2, '0')}</div>
          <div className="text-[12px] text-mute">{l}</div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const hero = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (reducedMotion() || !hero.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hx', { y: 60, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out', delay: 0.2 });
      gsap.to('.hero-copy', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true } });
    }, hero);
    return () => ctx.revert();
  }, []);
  useEffect(() => { ScrollTrigger.refresh(); }, []);
  const featured = ['iron-man', 'captain-america', 'thor', 'spider-man', 'doctor-doom', 'scarlet-witch', 'black-panther', 'wolverine', 'miles-morales', 'loki'].map(id => characterById[id]);
  const recent = titles.filter(t => t.studio === 'MCU').sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
  return (
    <>
      <section ref={hero} className="relative h-[100svh] min-h-[560px] overflow-hidden">
        <Stage className="absolute inset-0" label="A swirling multiverse portal ringed by six orbiting Infinity Stones" camera={{ position: [0, 0, 9], fov: 50 }}
          fallback={<><div className="stars2d" /><div className="portal2d" /></>}>
          <HeroScene />
        </Stage>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(0deg, #0c0809 0%, #0c080900 45%), linear-gradient(90deg, #0c0809cc 0%, #0c080900 60%)' }} />
        <div className="hero-copy relative wrap h-full flex flex-col justify-end pb-[12vh] pointer-events-none">
          <p className="hx text-gold font-semibold m-0">An unofficial fan encyclopedia</p>
          <h1 className="hx text-[clamp(56px,10vw,136px)] m-0 mt-2 max-w-[14ch]">Every universe. <span className="text-red">One codex.</span></h1>
          <p className="hx max-w-[52ch] text-[17px] text-ink/85 mt-4">Eighty-five years of heroes, villains and broken realities, from Earth-616 to the Sacred Timeline. Fly through the multiverse, follow the timeline, and get ready for Doomsday.</p>
          <div className="hx flex flex-wrap gap-3 mt-6 pointer-events-auto">
            <a href="#multiverse" className="btn btn-red">Enter the multiverse</a>
            <a href="#doomsday" className="btn btn-ghost">Avengers: Doomsday</a>
          </div>
        </div>
      </section>

      <section className="wrap py-16 grid gap-6 md:grid-cols-4" aria-label="By the numbers">
        {[[characters.length, 'character profiles'], [universes.length, 'universes mapped'], [titles.length, 'films and series'], ['1939', 'where it all began']].map(([n, l], i) => (
          <Reveal key={String(l)} delay={i * 0.08}><p className="display text-[64px] m-0 text-gold">{n}</p><p className="m-0 text-mute">{l}</p></Reveal>
        ))}
      </section>

      <section className="py-10" aria-labelledby="fh">
        <div className="wrap flex items-end justify-between gap-4 mb-6">
          <Reveal><h2 id="fh" className="text-[clamp(40px,6vw,72px)] m-0">Legends of the multiverse</h2></Reveal>
          <a href="#characters" className="btn btn-ghost shrink-0">All characters</a>
        </div>
        <div className="scroll-x flex gap-4 px-[max(16px,calc((100vw-1240px)/2+32px))] pb-4">
          {featured.map(c => <div key={c.id} className="w-[240px] sm:w-[260px]"><CharacterCard c={c} /></div>)}
        </div>
      </section>

      <section className="wrap py-16 grid gap-10 lg:grid-cols-2 items-center">
        <Reveal>
          <h2 className="text-[clamp(40px,6vw,72px)] m-0">A galaxy of realities</h2>
          <p className="text-mute text-[17px] max-w-[52ch]">Earth-616, the MCU, the Ultimate line, the Spider-Verse, the TVA's Sacred Timeline and Battleworld, each charted as a glowing world you can fly to and read about.</p>
          <a href="#multiverse" className="btn btn-red mt-2">Open the explorer</a>
        </Reveal>
        <Reveal delay={0.1} className="grid grid-cols-2 gap-3">
          {universes.slice(0, 6).map(u => (
            <a key={u.id} href={`#u-${u.id}`} className="panel p-4 no-underline hover:border-gold transition-colors">
              <span className="block size-3 rounded-full mb-3" style={{ background: u.color, boxShadow: `0 0 16px ${u.color}` }} />
              <strong className="block">{u.designation}</strong><span className="text-mute text-[14px]">{u.name}</span>
            </a>
          ))}
        </Reveal>
      </section>

      <section className="py-16 bg-doom/[.06] border-y border-doom/25">
        <div className="wrap grid gap-8 lg:grid-cols-[1.2fr_1fr] items-center">
          <Reveal>
            <p className="text-doom font-semibold m-0">In theaters December 18, 2026</p>
            <h2 className="text-[clamp(48px,8vw,104px)] m-0">Doom is coming.</h2>
            <p className="text-mute text-[17px] max-w-[52ch]">Robert Downey Jr. returns to the MCU as Victor von Doom. See the confirmed cast, the comics to read first and our clearly labeled theories.</p>
            <a href="#doomsday" className="btn mt-2 bg-doom text-black hover:brightness-110">Doomsday spotlight</a>
          </Reveal>
          <Reveal delay={0.1}><Countdown big /></Reveal>
        </div>
      </section>

      <section className="wrap py-16" aria-labelledby="rh">
        <div className="flex items-end justify-between gap-4 mb-6">
          <Reveal><h2 id="rh" className="text-[clamp(40px,6vw,72px)] m-0">Latest from the MCU</h2></Reveal>
          <a href="#movies" className="btn btn-ghost shrink-0">Full watch guide</a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.04}>
              <a href={`#t-${t.id}`} className="panel block p-5 no-underline h-full hover:border-red transition-colors">
                <p className="text-gold text-[13px] m-0">{t.year} · {t.kind}</p>
                <p className="display text-[28px] m-0 mt-1">{t.title}</p>
                <p className="text-mute text-[14px] mb-0">{t.synopsis}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
