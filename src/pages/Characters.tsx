import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { characters } from '../content/characters';
import { teams } from '../content/teams';
import type { Character } from '../content/types';
import { Emblem } from '../components/Emblem';
import { Tilt } from '../components/Tilt';
import { PageTitle } from '../components/Reveal';
import { useStore } from '../lib/store';
import { useCharacterArt } from '../components/Art';

export function FavButton({ id, name }: { id: string; name: string }) {
  const fav = useStore(s => s.favorites.includes(id)), toggle = useStore(s => s.toggleFav);
  return (
    <button onClick={e => { e.preventDefault(); e.stopPropagation(); toggle(id); }} aria-pressed={fav} aria-label={fav ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      className="size-11 shrink-0 grid place-items-center rounded-full bg-black/40 backdrop-blur border border-white/10 hover:border-red">
      <svg width="18" height="18" viewBox="0 0 24 24" fill={fav ? '#e23636' : 'none'} stroke={fav ? '#e23636' : '#fff'} strokeWidth="2" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" /></svg>
    </button>
  );
}

export function CharacterCard({ c }: { c: Character }) {
  const art = useCharacterArt(c, 'poster');
  return (
    <Tilt className="h-full">
      <a href={`#c-${c.id}`} className="group relative block h-full overflow-hidden rounded-[20px] border border-line no-underline"
        style={{ background: `radial-gradient(circle at var(--gx,50%) var(--gy,30%), ${c.color}40, transparent 60%), linear-gradient(180deg, #1d1416, #120c0e)` }}>
        <div className="absolute top-3 right-3 z-10"><FavButton id={c.id} name={c.name} /></div>
        {art ? (
          <div className="relative aspect-[4/5] overflow-hidden">
            <img src={art} alt={`${c.name}: official poster`} loading="lazy" className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 45%, #120c0e 98%), linear-gradient(0deg, ${c.color}22, transparent)` }} />
            <div className="absolute left-4 bottom-2"><Emblem name={c.name} color={c.color} size={44} /></div>
          </div>
        ) : (
          <div className="grid place-items-center pt-8 pb-4 transition-transform duration-500 group-hover:scale-110 aspect-[4/5] content-center" style={{ transform: 'translateZ(40px)' }}>
            <Emblem name={c.name} color={c.color} size={128} />
          </div>
        )}
        <div className="p-5 pt-2">
          <p className="text-[12px] m-0 font-semibold" style={{ color: c.alignment === 'villain' ? '#ff6b6b' : c.alignment === 'antihero' ? '#f2c14e' : '#7fd1a0' }}>
            {c.alignment === 'antihero' ? 'Antihero' : c.alignment === 'villain' ? 'Villain' : 'Hero'} · {c.first.year}
          </p>
          <h3 className="text-[30px] m-0">{c.name}</h3>
          <p className="text-mute text-[14px] m-0">{c.realName}</p>
          <p className="text-[14px] mt-3 mb-0 text-ink/80 line-clamp-2">{c.tagline}</p>
        </div>
      </a>
    </Tilt>
  );
}

export default function Characters() {
  const [align, setAlign] = useState<string>('all');
  const [team, setTeam] = useState<string>('all');
  const [sort, setSort] = useState<'name' | 'year'>('name');
  const [q, setQ] = useState('');
  const list = useMemo(() => characters
    .filter(c => align === 'all' || c.alignment === align)
    .filter(c => team === 'all' || c.teams.includes(team))
    .filter(c => !q || `${c.name} ${c.realName}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : a.first.year - b.first.year)), [align, team, sort, q]);
  return (
    <>
      <PageTitle kicker={`${characters.length} profiles`} title="Characters">Heroes, villains and everyone in between. Filter by side or team, tap a card for origins, power ratings, portrayals and variants.</PageTitle>
      <div className="wrap grid gap-4 mb-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by side">
          {['all', 'hero', 'antihero', 'villain'].map(a => <button key={a} className="chip capitalize" aria-pressed={align === a} onClick={() => setAlign(a)}>{({ all: 'Everyone', hero: 'Heroes', antihero: 'Antiheroes', villain: 'Villains' } as Record<string, string>)[a]}</button>)}
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="flex items-center gap-2 text-[14px] text-mute">Team
            <select value={team} onChange={e => setTeam(e.target.value)} className="bg-panel border border-line rounded-full px-3 h-11 text-ink text-[16px]">
              <option value="all">All teams</option>{teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 text-[14px] text-mute">Sort
            <select value={sort} onChange={e => setSort(e.target.value as 'name' | 'year')} className="bg-panel border border-line rounded-full px-3 h-11 text-ink text-[16px]">
              <option value="name">A to Z</option><option value="year">First appearance</option>
            </select>
          </label>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Filter by name" aria-label="Filter by name" className="bg-panel border border-line rounded-full px-4 h-11 text-[16px] flex-1 min-w-[180px]" />
        </div>
      </div>
      <motion.ul layout className="wrap list-none grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))]">
        <AnimatePresence>
          {list.map(c => (
            <motion.li key={c.id} layout initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .95 }}><CharacterCard c={c} /></motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {!list.length && <p className="wrap text-mute">No one matches those filters.</p>}
    </>
  );
}
