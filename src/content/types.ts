export type Alignment = 'hero' | 'villain' | 'antihero';
export interface Stats { strength: number; speed: number; intellect: number; durability: number; energy: number; combat: number }
export interface Portrayal { actor: string; universe: string; years: string }
export interface Character {
  id: string; name: string; realName: string; alignment: Alignment;
  teams: string[]; home: string; universes: string[];
  first: { issue: string; year: number }; creators: string;
  color: string; tagline: string; origin: string; arcs: string[];
  powers: string[]; stats: Stats; portrayals: Portrayal[];
  variants: string[]; allies: string[]; foes: string[]; films: string[];
}
export interface Universe {
  id: string; designation: string; name: string; kind: 'comics' | 'film' | 'animation' | 'tv' | 'nexus';
  color: string; summary: string; notable: string[]; status: string;
}
export interface TimelineEvent { year: string; title: string; text: string; track: 'publication' | 'mcu'; era: string; order: number }
export interface Title {
  id: string; title: string; year: number; date: string; kind: 'film' | 'series' | 'special';
  studio: 'MCU' | 'Sony' | 'Fox' | 'Sony Animation' | 'Other'; phase?: number; saga?: string;
  synopsis: string; spoiler: string; cast: string[]; universe: string; service: string; chrono?: number;
}
export interface Team { id: string; name: string; founded: string; color: string; summary: string; members: string[]; base: string }
export interface Comic { id: string; title: string; years: string; writer: string; artist: string; why: string; tags: string[] }
export interface ReadingOrder { id: string; title: string; blurb: string; steps: string[] }
