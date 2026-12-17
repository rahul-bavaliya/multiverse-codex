import { characterById } from '../content/characters';
import { universeById } from '../content/universes';
import { titleById } from '../content/titles';
import { teams } from '../content/teams';
import { Emblem } from '../components/Emblem';
import { Radar } from '../components/Radar';
import { Reveal } from '../components/Reveal';
import { FavButton } from './Characters';
import { TravelLog } from '../components/TravelLog';
import { useCharacterArt, ArtCredit, Headshot, Backdrop } from '../components/Art';

export default function CharacterDetail({ id }: { id: string }) {
  const c = characterById[id];
  const art = useCharacterArt(c ?? characterById['iron-man'], 'poster');
  if (!c) return <div className="wrap pt-36"><h1 className="text-[64px]">Lost in the Void</h1><p className="text-mute">That character isn't in this codex yet. <a href="#characters">Back to all characters</a></p></div>;
  const link = (ids: string[]) => ids.filter(x => characterById[x]).map(x => characterById[x]);
  const films = c.films.map(f => titleById[f]).filter(Boolean).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <article>
      <header className="relative overflow-hidden pt-28 pb-14" style={{ background: `radial-gradient(ellipse at 75% 40%, ${c.color}55, transparent 60%)` }}>
        {films.length > 0 && <Backdrop t={films[films.length - 1]} className="absolute inset-0 size-full object-cover opacity-25 [mask-image:linear-gradient(180deg,#000,transparent)]" />}
        <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr] items-center">
          <Reveal>
            <a href="#characters" className="text-mute text-[14px] no-underline">← All characters</a>
            <p className="font-semibold mt-6 mb-1" style={{ color: c.color }}>{c.alignment === 'antihero' ? 'Antihero' : c.alignment === 'villain' ? 'Villain' : 'Hero'} · {c.home}</p>
            <h1 className="text-[clamp(56px,10vw,128px)] m-0">{c.name}</h1>
            <p className="text-[20px] m-0 text-ink/85">{c.realName}</p>
            <p className="text-[18px] text-mute max-w-[50ch]">{c.tagline}</p>
            <div className="flex items-center gap-3"><FavButton id={c.id} name={c.name} /><span className="text-mute text-[14px]">First appeared in <strong className="text-ink">{c.first.issue}</strong> ({c.first.year}) · Created by {c.creators}</span></div>
          </Reveal>
          <Reveal delay={0.1} className="grid place-items-center">
            {art ? (
              <figure className="m-0 w-full max-w-[360px]">
                <div className="relative rounded-[24px] overflow-hidden border border-line" style={{ boxShadow: `0 30px 80px -20px ${c.color}88` }}>
                  <img src={art} alt={`${c.name}: official poster`} className="w-full aspect-[2/3] object-cover" />
                  <div className="absolute right-3 bottom-3"><Emblem name={c.name} color={c.color} size={64} /></div>
                </div>
                <figcaption className="mt-2"><ArtCredit c={c} /></figcaption>
              </figure>
            ) : <div className="animate-[spin_40s_linear_infinite] motion-reduce:animate-none"><Emblem name={c.name} color={c.color} size={260} /></div>}
          </Reveal>
        </div>
      </header>
      <div className="wrap grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="grid gap-6">
          <Reveal className="panel p-6"><h2 className="text-[36px] m-0 mb-2">Origin</h2><p className="m-0 text-[17px]">{c.origin}</p></Reveal>
          <Reveal><TravelLog c={c} /></Reveal>
          <Reveal className="panel p-6"><h2 className="text-[36px] m-0 mb-3">Defining stories</h2>
            <ol className="m-0 ps-5 grid gap-2">{c.arcs.map(a => <li key={a}>{a}</li>)}</ol></Reveal>
          <Reveal className="panel p-6"><h2 className="text-[36px] m-0 mb-3">Portrayals</h2>
            <ul className="list-none m-0 p-0 grid gap-2">{c.portrayals.map(p => <li key={p.actor + p.universe} className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2"><span className="flex items-center gap-3"><Headshot name={p.actor} /><strong>{p.actor}</strong></span><span className="text-mute">{p.universe} · {p.years}</span></li>)}</ul></Reveal>
          {films.length > 0 && <Reveal className="panel p-6"><h2 className="text-[36px] m-0 mb-3">Screen appearances</h2>
            <div className="flex flex-wrap gap-2">{films.map(t => <a key={t.id} href={`#t-${t.id}`} className="chip no-underline">{t.title} <span className="ms-1 opacity-60">{t.year}</span></a>)}</div></Reveal>}
        </div>
        <aside className="grid gap-6 content-start">
          <Reveal className="panel p-6"><h2 className="text-[36px] m-0">Power ratings</h2><p className="text-mute text-[13px] mt-0">Fan ratings on a 1 to 7 scale.</p><Radar stats={c.stats} color={c.color} /></Reveal>
          <Reveal className="panel p-6"><h2 className="text-[28px] m-0 mb-2">Powers and gear</h2><ul className="m-0 ps-5">{c.powers.map(p => <li key={p}>{p}</li>)}</ul></Reveal>
          <Reveal className="panel p-6 grid gap-4">
            <div><h2 className="text-[28px] m-0 mb-2">Universes</h2><div className="flex flex-wrap gap-2">{c.universes.filter(u => universeById[u]).map(u => <a key={u} href={`#u-${u}`} className="chip no-underline" style={{ borderColor: universeById[u].color }}>{universeById[u].designation}</a>)}</div></div>
            {c.teams.some(t => teams.find(x => x.id === t)) && <div><h2 className="text-[28px] m-0 mb-2">Teams</h2><div className="flex flex-wrap gap-2">{teams.filter(t => c.teams.includes(t.id)).map(t => <a key={t.id} href="#teams" className="chip no-underline">{t.name}</a>)}</div></div>}
            {c.variants.length > 0 && <div><h2 className="text-[28px] m-0 mb-2">Variants</h2><p className="m-0 text-mute">{c.variants.join(' · ')}</p></div>}
            {link(c.allies).length > 0 && <div><h2 className="text-[28px] m-0 mb-2">Allies</h2><div className="flex flex-wrap gap-2">{link(c.allies).map(a => <a key={a.id} href={`#c-${a.id}`} className="chip no-underline">{a.name}</a>)}</div></div>}
            {link(c.foes).length > 0 && <div><h2 className="text-[28px] m-0 mb-2">Foes</h2><div className="flex flex-wrap gap-2">{link(c.foes).map(a => <a key={a.id} href={`#c-${a.id}`} className="chip no-underline">{a.name}</a>)}</div></div>}
          </Reveal>
        </aside>
      </div>
    </article>
  );
}
