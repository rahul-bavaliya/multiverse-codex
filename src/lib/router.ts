import { useEffect, useState } from 'react';

// Plain #name routes (e.g. #characters, #c-iron-man) so links work when the site is embedded or hosted anywhere.
export type Route = { page: string; id?: string; trace?: string };
const prefixes: Record<string, string> = { c: 'character', u: 'multiverse', t: 'movies' };

export function parse(hash: string): Route {
  const h = hash.replace(/^#/, '') || 'home';
  const tr = h.match(/^trace-(.+)$/);
  if (tr) return { page: 'multiverse', trace: tr[1] };
  const m = h.match(/^([cut])-(.+)$/);
  if (m) return { page: prefixes[m[1]], id: m[2] };
  return { page: h };
}

export function useRoute(): Route {
  const [r, setR] = useState(() => parse(location.hash));
  useEffect(() => { const f = () => setR(parse(location.hash)); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  return r;
}

export const go = (hash: string) => { location.hash = hash; };
