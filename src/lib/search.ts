import Fuse from 'fuse.js';
import { characters } from '../content/characters';
import { titles } from '../content/titles';
import { universes } from '../content/universes';
import { comics } from '../content/comics';
import { teams } from '../content/teams';

export interface Hit { kind: string; label: string; sub: string; href: string; color: string }
const docs: Hit[] = [
  ...characters.map(c => ({ kind: 'Character', label: c.name, sub: `${c.realName} · ${c.tagline}`, href: `#c-${c.id}`, color: c.color })),
  ...titles.map(t => ({ kind: t.kind === 'film' ? 'Film' : 'Series', label: t.title, sub: `${t.year} · ${t.synopsis}`, href: `#t-${t.id}`, color: '#f2c14e' })),
  ...universes.map(u => ({ kind: 'Universe', label: `${u.designation}: ${u.name}`, sub: u.summary, href: `#u-${u.id}`, color: u.color })),
  ...teams.map(t => ({ kind: 'Team', label: t.name, sub: t.summary, href: '#teams', color: t.color })),
  ...comics.map(c => ({ kind: 'Comic', label: c.title, sub: `${c.years} · ${c.writer} & ${c.artist}`, href: '#comics', color: '#e23636' })),
];
export const fuse = new Fuse(docs, { keys: [{ name: 'label', weight: 3 }, 'sub'], threshold: 0.35, ignoreLocation: true });
