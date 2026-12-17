import { useEffect, useState } from 'react';
// Optional: set VITE_TMDB_KEY (TMDB v3 API key) to load official trailers and live "where to watch" providers.
// Without a key, or when the network is blocked, the UI falls back to static official links.
const KEY = import.meta.env.VITE_TMDB_KEY as string | undefined;
const REGION = (import.meta.env.VITE_TMDB_REGION as string | undefined) ?? 'US';

export interface TmdbInfo { trailerKey?: string; providers: { name: string; logo: string }[]; link?: string }
const cache = new Map<string, Promise<TmdbInfo | null>>();

export function tmdbLookup(title: string, year: number, kind: 'movie' | 'tv'): Promise<TmdbInfo | null> {
  if (!KEY) return Promise.resolve(null);
  const k = `${kind}:${title}:${year}`;
  if (!cache.has(k)) cache.set(k, (async () => {
    try {
      const base = 'https://api.themoviedb.org/3';
      const q = await fetch(`${base}/search/${kind}?api_key=${KEY}&query=${encodeURIComponent(title.replace(/\s*\(Season \d+\)/, ''))}&${kind === 'movie' ? 'year' : 'first_air_date_year'}=${year}`).then(r => r.json());
      const id = q.results?.[0]?.id; if (!id) return null;
      const [v, p] = await Promise.all([
        fetch(`${base}/${kind}/${id}/videos?api_key=${KEY}`).then(r => r.json()),
        fetch(`${base}/${kind}/${id}/watch/providers?api_key=${KEY}`).then(r => r.json()),
      ]);
      const trailer = v.results?.find((x: { site: string; type: string; official: boolean }) => x.site === 'YouTube' && x.type === 'Trailer' && x.official) ?? v.results?.find((x: { site: string }) => x.site === 'YouTube');
      const reg = p.results?.[REGION];
      const providers = (reg?.flatrate ?? reg?.rent ?? []).map((x: { provider_name: string; logo_path: string }) => ({ name: x.provider_name, logo: `https://image.tmdb.org/t/p/w92${x.logo_path}` }));
      return { trailerKey: trailer?.key, providers, link: reg?.link };
    } catch { return null; }
  })());
  return cache.get(k)!;
}

// ---- Images (official posters, stills and cast photos served by TMDB) ----
const IMG = 'https://image.tmdb.org/t/p/';
const imgCache = new Map<string, Promise<string | null>>();
function once(key: string, fn: () => Promise<string | null>) { if (!imgCache.has(key)) imgCache.set(key, fn().catch(() => null)); return imgCache.get(key)!; }

export const hasTmdb = !!KEY;

export function tmdbArt(title: string, year: number, kind: 'movie' | 'tv', type: 'poster' | 'backdrop', size = type === 'poster' ? 'w342' : 'w1280') {
  if (!KEY) return Promise.resolve(null);
  return once(`${type}:${kind}:${title}:${year}`, async () => {
    const q = await fetch(`https://api.themoviedb.org/3/search/${kind}?api_key=${KEY}&query=${encodeURIComponent(title.replace(/\s*\(Season \d+\)/, ''))}&${kind === 'movie' ? 'year' : 'first_air_date_year'}=${year}`).then(r => r.json());
    const path = q.results?.[0]?.[type === 'poster' ? 'poster_path' : 'backdrop_path'];
    return path ? IMG + size + path : null;
  });
}

export function tmdbPerson(name: string) {
  if (!KEY) return Promise.resolve(null);
  const clean = name.replace(/\s*\(.*?\)/g, '');
  return once(`person:${clean}`, async () => {
    const q = await fetch(`https://api.themoviedb.org/3/search/person?api_key=${KEY}&query=${encodeURIComponent(clean)}`).then(r => r.json());
    const path = q.results?.[0]?.profile_path;
    return path ? IMG + 'w185' + path : null;
  });
}

export function useAsync<T>(fn: () => Promise<T | null>, deps: unknown[]): T | null {
  const [v, setV] = useState<T | null>(null);
  useEffect(() => { let on = true; setV(null); fn().then(x => on && setV(x)); return () => { on = false; }; }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return v;
}
