import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../lib/store';
import { fuse } from '../lib/search';

export function SearchModal() {
  const open = useStore(s => s.searchOpen), setOpen = useStore(s => s.setSearchOpen);
  const [q, setQ] = useState(''); const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => (q.trim() ? fuse.search(q, { limit: 12 }).map(r => r.item) : []), [q]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(true); } if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [setOpen]);
  useEffect(() => { if (open) { setQ(''); setI(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);
  const pick = (href: string) => { location.hash = href.slice(1); setOpen(false); };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div role="dialog" aria-modal="true" aria-label="Search the codex" className="panel w-full max-w-[640px] overflow-hidden" initial={{ y: -20, scale: .98 }} animate={{ y: 0, scale: 1 }} onClick={e => e.stopPropagation()}>
            <label className="sr-only" htmlFor="q">Search</label>
            <input id="q" ref={input} value={q} onChange={e => { setQ(e.target.value); setI(0); }} placeholder="Search heroes, films, universes, comics…" autoComplete="off"
              onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); setI(x => Math.min(x + 1, hits.length - 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setI(x => Math.max(x - 1, 0)); } if (e.key === 'Enter' && hits[i]) pick(hits[i].href); }}
              className="w-full bg-transparent px-5 py-4 text-[17px] outline-none border-b border-line" role="combobox" aria-expanded={hits.length > 0} aria-controls="hits" />
            <ul id="hits" role="listbox" className="list-none m-0 p-2 max-h-[55vh] overflow-y-auto">
              {hits.map((h, n) => (
                <li key={h.kind + h.label} role="option" aria-selected={n === i}>
                  <button onClick={() => pick(h.href)} onMouseEnter={() => setI(n)} className={`w-full text-left flex gap-3 items-start p-3 rounded-xl ${n === i ? 'bg-white/10' : ''}`}>
                    <span className="mt-1.5 size-2.5 rounded-full shrink-0" style={{ background: h.color }} />
                    <span className="min-w-0"><span className="block font-semibold">{h.label} <span className="text-mute text-[12px] font-normal ms-1">{h.kind}</span></span><span className="block text-mute text-[13px] truncate">{h.sub}</span></span>
                  </button>
                </li>
              ))}
              {q && !hits.length && <li className="p-4 text-mute">Nothing in this universe matches “{q}”.</li>}
              {!q && <li className="p-4 text-mute text-[14px]">Try “Doom”, “Earth-838”, “Spider” or “Phase 3”. Press Ctrl K anywhere to open search.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
