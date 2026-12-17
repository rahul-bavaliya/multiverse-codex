import { useEffect, useState } from 'react';
import { useStore } from '../lib/store';
import { characters } from '../content/characters';
import { hasTmdb } from '../lib/tmdb';

export const links = [
  ['multiverse', 'Multiverse'], ['timeline', 'Timeline'], ['characters', 'Characters'], ['teams', 'Teams'],
  ['comics', 'Comics'], ['movies', 'Movies & Series'], ['doomsday', 'Doomsday'],
] as const;

export function Nav({ page }: { page: string }) {
  const setSearchOpen = useStore(s => s.setSearchOpen);
  const favs = useStore(s => s.favorites.length);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => setOpen(false), [page]);
  const random = () => { location.hash = `c-${characters[Math.floor(Math.random() * characters.length)].id}`; };
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid || open || page === 'multiverse' ? 'bg-ground/85 backdrop-blur-md border-b border-line' : ''}`}>
      <nav className="wrap flex h-16 items-center gap-3" aria-label="Main">
        <a href="#home" className="display text-[28px] tracking-wide no-underline flex items-center gap-2" aria-label="Multiverse Codex home">
          <svg width="26" height="26" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#e23636" strokeWidth="10" /><circle cx="50" cy="50" r="18" fill="#f2c14e" /></svg>
          Multiverse<span className="text-red">Codex</span>
        </a>
        <ul className="hidden xl:flex ms-4 gap-0 list-none p-0 m-0">
          {links.map(([h, l]) => (
            <li key={h}><a href={`#${h}`} aria-current={page === h ? 'page' : undefined}
              className={`px-3 py-2 rounded-full text-[14px] whitespace-nowrap no-underline ${page === h ? 'text-ink bg-white/10' : 'text-mute hover:text-ink'} ${h === 'doomsday' ? '!text-doom' : ''}`}>{l}</a></li>
          ))}
        </ul>
        <div className="ms-auto flex items-center gap-2">
          <button className="btn btn-ghost !px-3" onClick={() => setSearchOpen(true)} aria-label="Search (Ctrl K)">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <span className="hidden sm:inline text-mute text-[13px]">Search</span>
          </button>
          <button className="btn btn-ghost !px-3 hidden sm:inline-flex 2xl:inline-flex xl:hidden whitespace-nowrap" onClick={random} title="Random hero">Random hero</button>
          <a href="#favorites" className="btn btn-ghost !px-3" aria-label={`Favorites (${favs})`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={favs ? '#e23636' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" /></svg>
            <span className="text-[13px]">{favs}</span>
          </a>
          <button className="btn btn-ghost !px-3 xl:hidden" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(o => !o)} aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mnav" className="xl:hidden wrap list-none pb-4 m-0 grid grid-cols-2 gap-2">
          {links.map(([h, l]) => <li key={h}><a href={`#${h}`} className="block panel px-4 py-3 no-underline">{l}</a></li>)}
          <li><button className="w-full panel px-4 py-3 text-left" onClick={random}>Random hero</button></li>
        </ul>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="wrap py-12 grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="display text-[32px] m-0">Multiverse<span className="text-red">Codex</span></p>
          <p className="text-mute text-[14px] max-w-[60ch] mt-3">
            Unofficial fan project. Not affiliated with, endorsed or sponsored by Marvel, Disney or Sony. All characters and titles are trademarks of their owners.
            Descriptions are original summaries, and emblems are original artwork. Official posters, stills and cast photos are loaded from TMDB and remain the property of their studios. Watch links point only to official trailers and licensed services.
          </p>
          {hasTmdb && <p className="text-mute text-[13px] mt-2">Posters, stills and cast photos come from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.</p>}
        </div>
        <ul className="list-none p-0 m-0 grid gap-2 text-[14px]">{links.slice(0, 4).map(([h, l]) => <li key={h}><a href={`#${h}`} className="text-mute hover:text-ink no-underline">{l}</a></li>)}</ul>
        <ul className="list-none p-0 m-0 grid gap-2 text-[14px]">{links.slice(4).map(([h, l]) => <li key={h}><a href={`#${h}`} className="text-mute hover:text-ink no-underline">{l}</a></li>)}<li><a href="#settings" className="text-mute hover:text-ink no-underline">3D quality</a></li></ul>
      </div>
    </footer>
  );
}
