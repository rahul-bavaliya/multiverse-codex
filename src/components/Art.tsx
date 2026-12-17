import { tmdbArt, tmdbPerson, useAsync, hasTmdb } from '../lib/tmdb';
import { titleById } from '../content/titles';
import type { Character, Title } from '../content/types';

// All pictures are official studio artwork served by TMDB's API (posters, stills, cast photos),
// loaded at runtime when VITE_TMDB_KEY is set. Nothing is copied into the bundle.

/** The film or series that best represents a character: one named after them, else their first listed appearance. */
export function signatureTitle(c: Character): Title | undefined {
  const list = c.films.map(f => titleById[f]).filter(Boolean);
  const words = c.name.replace(/\(.*?\)/g, '').toLowerCase().split(/\s+/).filter(w => w.length > 2 && w !== 'the');
  return list.find(t => words.some(w => t.title.toLowerCase().includes(w))) ?? list[0];
}

const kindOf = (t: Title) => (t.kind === 'series' ? 'tv' : 'movie') as 'tv' | 'movie';

export function useCharacterArt(c: Character, type: 'poster' | 'backdrop') {
  const t = signatureTitle(c);
  return useAsync(() => (t ? tmdbArt(t.title, t.year, kindOf(t), type) : Promise.resolve(null)), [c.id, type]);
}

export function ArtCredit({ c, className = '' }: { c: Character; className?: string }) {
  const t = signatureTitle(c);
  if (!hasTmdb || !t) return null;
  return <p className={`text-[12px] text-mute m-0 ${className}`}>Official artwork from {t.title} ({t.year}), via TMDB.</p>;
}

export function Poster({ t, className = '' }: { t: Title; className?: string }) {
  const src = useAsync(() => tmdbArt(t.title, t.year, kindOf(t), 'poster'), [t.id]);
  if (!hasTmdb || !src) return null;
  return <img src={src} alt={`${t.title} poster`} loading="lazy" className={className} />;
}

export function Backdrop({ t, className = '' }: { t: Title; className?: string }) {
  const src = useAsync(() => tmdbArt(t.title, t.year, kindOf(t), 'backdrop'), [t.id]);
  if (!hasTmdb || !src) return null;
  return <img src={src} alt="" loading="lazy" className={className} />;
}

export function Headshot({ name, fallback = null, className = 'size-12' }: { name: string; fallback?: React.ReactNode; className?: string }) {
  const src = useAsync(() => tmdbPerson(name), [name]);
  if (!hasTmdb || !src) return <>{fallback}</>;
  return <img src={src} alt={name} loading="lazy" className={`${className} rounded-full object-cover object-top border border-line shrink-0`} />;
}
