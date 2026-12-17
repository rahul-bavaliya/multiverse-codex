import { lazy, Suspense, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRoute, type Route } from './lib/router';
import { Nav, Footer } from './components/Nav';
import { SearchModal } from './components/SearchModal';
import { SmoothScroll } from './components/SmoothScroll';
import { TitleModal } from './components/TitleModal';
import Home from './pages/Home';

const Multiverse = lazy(() => import('./pages/Multiverse'));
const Timeline = lazy(() => import('./pages/Timeline'));
const Characters = lazy(() => import('./pages/Characters'));
const CharacterDetail = lazy(() => import('./pages/CharacterDetail'));
const Teams = lazy(() => import('./pages/Teams'));
const Comics = lazy(() => import('./pages/Comics'));
const Movies = lazy(() => import('./pages/Movies'));
const Doomsday = lazy(() => import('./pages/Doomsday'));
const Favorites = lazy(() => import('./pages/Favorites'));
const Settings = lazy(() => import('./pages/Favorites').then(m => ({ default: m.Settings })));

const titlesFor: Record<string, string> = { home: 'Multiverse Codex', multiverse: 'The Multiverse', timeline: 'Timeline', characters: 'Characters', teams: 'Teams', comics: 'Comics', movies: 'Movies & series', doomsday: 'Avengers: Doomsday', favorites: 'Favorites', settings: '3D quality' };

function Page({ r }: { r: Route }) {
  switch (r.page) {
    case 'multiverse': return <Multiverse id={r.id} trace={r.trace} />;
    case 'timeline': return <Timeline />;
    case 'characters': return <Characters />;
    case 'character': return <CharacterDetail id={r.id!} />;
    case 'teams': return <Teams />;
    case 'comics': return <Comics />;
    case 'movies': return <Movies />;
    case 'doomsday': return <Doomsday />;
    case 'favorites': return <Favorites />;
    case 'settings': return <Settings />;
    default: return <Home />;
  }
}

export default function App() {
  const route = useRoute();
  const isModal = route.page === 'movies' && !!route.id;
  const base = useRef<Route>({ page: 'movies' });
  if (!isModal) base.current = route;
  const shown = isModal ? base.current : route;
  const key = shown.page + (shown.page === 'multiverse' ? '' : shown.id ?? '');
  useEffect(() => { if (!isModal) window.scrollTo(0, 0); }, [key, isModal]);
  useEffect(() => { document.title = route.page === 'character' ? `${route.id?.replace(/-/g, ' ')} · Multiverse Codex` : `${titlesFor[shown.page] ?? 'Multiverse Codex'} · Multiverse Codex`; }, [route, shown.page]);
  const closeModal = () => { location.hash = base.current.page === 'movies' ? 'movies' : base.current.id ? `${({ character: 'c', multiverse: 'u' } as Record<string, string>)[base.current.page]}-${base.current.id}` : base.current.page; };
  return (
    <div className="grain min-h-screen">
      <a href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] btn btn-red">Skip to content</a>
      <SmoothScroll />
      <Nav page={shown.page} />
      <main id="main" tabIndex={-1} className="outline-none">
        <AnimatePresence mode="wait">
          <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <Suspense fallback={<div className="h-screen grid place-items-center text-mute">Opening a portal…</div>}><Page r={shown} /></Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      {shown.page !== 'multiverse' && <Footer />}
      <SearchModal />
      <AnimatePresence>{isModal && <TitleModal key={route.id} id={route.id!} onClose={closeModal} />}</AnimatePresence>
    </div>
  );
}
