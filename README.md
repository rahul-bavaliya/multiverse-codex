# Multiverse Codex

An unofficial, fan-made 3D encyclopedia of the Marvel multiverse: universes, a dual timeline, 54 character profiles, teams, comic reading orders, every MCU film and series (plus Fox, Sony and Spider-Verse films), and an Avengers: Doomsday spotlight.

> Unofficial fan project. Not affiliated with Marvel, Disney or Sony. All text is original summary writing; emblems are generated original artwork. Watch buttons link only to official trailers and licensed streaming services.

## Stack

React 19 + TypeScript + Vite · React Three Fiber, drei, postprocessing (3D) · GSAP + ScrollTrigger, Framer Motion, Lenis (motion) · Tailwind CSS v4 · Zustand (favorites, settings) · Fuse.js (search).

## Run it

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # static, code-split site in dist/
npm run build:single   # one self-contained index.html in dist-single/
```

Deploy `dist/` to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages). Routing uses plain `#hash` links, so no server rewrites are needed.

### Optional: live trailers and "where to watch"

Create `.env.local` with a free [TMDB](https://www.themoviedb.org/settings/api) v3 key:

```
VITE_TMDB_KEY=your_key
VITE_TMDB_REGION=US
```

With a key, the site shows official artwork served by TMDB: posters on character cards and film cards, film backdrops on profiles and title pages, and actor headshots in each character's portrayals. Title modals also play the official YouTube trailer inline and list current streaming providers for your region. Without a key, characters show their original emblems and watch buttons link to the official trailer search, Disney+ and JustWatch. Images are hotlinked from TMDB at runtime and never copied into the repo; keep the TMDB attribution in the footer.

## Structure

```
src/content/     typed data: characters, universes, timeline, titles, teams, comics
src/three/       Stage (device-aware Canvas), HeroScene (portal + Infinity Stones), MultiverseScene (galaxy explorer)
src/pages/       Home, Multiverse, Timeline, Characters, CharacterDetail, Teams, Comics, Movies, Doomsday, Favorites/Settings
src/components/  Nav, SearchModal (Ctrl/Cmd K), TitleModal, Emblem, Radar, Tilt, Reveal, SmoothScroll
src/lib/         store, device tiering, hash router, search index, TMDB client
```

## Device friendliness

- A quality tier (high, medium, low, 2D) is picked from cores, memory and pointer type, then lowered at runtime by `PerformanceMonitor` if frames drop. Users can override it at `#settings`.
- No WebGL, or "2D only": CSS starfield and portal fallback. `prefers-reduced-motion` turns off smooth scroll, parallax and looping animation.
- Canvases pause when scrolled off-screen. Pages are lazy-loaded, and three.js ships in its own chunk.
- Keyboard: skip link, visible focus, Ctrl/Cmd K search with arrow keys, Escape closes dialogs. Multiverse universes are also listed as buttons for screen readers.

## Adding content

Add an entry to the arrays in `src/content/*.ts`. Types live in `src/content/types.ts`; characters link to films by title id and to universes by universe id.

## Deploy

**Vercel:** import the repo (framework preset: Vite), add `VITE_TMDB_KEY` under Settings → Environment Variables, deploy.
**Netlify:** import the repo (`netlify.toml` sets the build), add `VITE_TMDB_KEY` under Site configuration → Environment variables, deploy.
