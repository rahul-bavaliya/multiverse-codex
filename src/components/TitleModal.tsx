import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { titleById, trailerUrl, watchUrl, disneyUrl } from '../content/titles';
import { characters } from '../content/characters';
import { universeById } from '../content/universes';
import { useStore } from '../lib/store';
import { tmdbLookup, type TmdbInfo } from '../lib/tmdb';
import { Backdrop } from './Art';

export function TitleModal({ id, onClose }: { id: string; onClose: () => void }) {
  const t = titleById[id];
  const spoilers = useStore(s => s.spoilers), setSpoilers = useStore(s => s.setSpoilers);
  const [info, setInfo] = useState<TmdbInfo | null>(null);
  const [play, setPlay] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => { setPlay(false); setInfo(null); if (t) tmdbLookup(t.title, t.year, t.kind === 'series' ? 'tv' : 'movie').then(setInfo); closeBtn.current?.focus(); }, [t]);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [onClose]);
  if (!t) return null;
  const featured = characters.filter(c => c.films.includes(t.id));
  const isDisney = t.service.includes('Disney');
  return (
    <motion.div className="fixed inset-0 z-[65] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}>
      <motion.article role="dialog" aria-modal="true" aria-labelledby="tt" className="panel w-full max-w-[760px] max-h-[92vh] overflow-y-auto rounded-b-none sm:rounded-[20px]"
        initial={{ y: 40 }} animate={{ y: 0 }} onClick={e => e.stopPropagation()}>
        <div className="relative aspect-video bg-black rounded-t-[20px] overflow-hidden">
          {play && info?.trailerKey ? (
            <iframe className="absolute inset-0 size-full" src={`https://www.youtube-nocookie.com/embed/${info.trailerKey}?autoplay=1`} title={`${t.title} official trailer`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <div className="absolute inset-0 grid place-items-center" style={{ background: `radial-gradient(circle at 50% 40%, ${universeById[t.universe]?.color ?? '#e23636'}55, #0c0809 70%)` }}>
              <Backdrop t={t} className="absolute inset-0 size-full object-cover" />
              <p className="display relative text-[clamp(32px,6vw,56px)] text-center px-6 m-0 [text-shadow:0_2px_20px_#000]">{t.title}</p>
            </div>
          )}
          <button ref={closeBtn} onClick={onClose} className="btn btn-ghost !px-3 absolute top-3 right-3" aria-label="Close">✕</button>
        </div>
        <div className="p-5 sm:p-7 grid gap-5">
          <div>
            <p className="text-gold text-[14px] m-0">{t.year} · {t.kind === 'film' ? 'Film' : t.kind === 'series' ? 'Series' : 'Special'} · {t.studio}{t.phase ? ` · Phase ${t.phase}` : ''}</p>
            <h2 id="tt" className="text-[40px] mt-1 mb-2">{t.title}</h2>
            <p className="m-0 text-[17px]">{t.synopsis}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {info?.trailerKey
              ? <button className="btn btn-red" onClick={() => setPlay(true)}>▶ Watch trailer</button>
              : <a className="btn btn-red" href={trailerUrl(t)} target="_blank" rel="noopener noreferrer">▶ Watch official trailer</a>}
            {isDisney && <a className="btn btn-ghost" href={disneyUrl(t)} target="_blank" rel="noopener noreferrer">Open on Disney+</a>}
            <a className="btn btn-ghost" href={info?.link ?? watchUrl(t)} target="_blank" rel="noopener noreferrer">Where to watch</a>
          </div>
          <p className="text-mute text-[14px] m-0">Usually streaming on: {info?.providers.length ? info.providers.map(p => p.name).join(', ') : t.service}. Availability varies by region.</p>
          <div className="rounded-2xl border border-line p-4">
            <div className="flex items-center justify-between gap-3">
              <strong>Spoilers</strong>
              <button className="chip" aria-pressed={spoilers} onClick={() => setSpoilers(!spoilers)}>{spoilers ? 'Hide' : 'Reveal'}</button>
            </div>
            <p className={`mt-2 mb-0 transition ${spoilers ? '' : 'blur-md select-none'}`} aria-hidden={!spoilers}>{t.spoiler}</p>
          </div>
          <div><h3 className="text-[24px] m-0 mb-2">Cast</h3><p className="m-0 text-mute">{t.cast.join(' · ')}</p></div>
          {featured.length > 0 && (
            <div>
              <h3 className="text-[24px] m-0 mb-2">Characters in this codex</h3>
              <div className="flex flex-wrap gap-2">{featured.map(c => <a key={c.id} href={`#c-${c.id}`} className="chip no-underline" style={{ borderColor: c.color }}>{c.name}</a>)}</div>
            </div>
          )}
        </div>
      </motion.article>
    </motion.div>
  );
}
