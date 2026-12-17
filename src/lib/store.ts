import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { detectTier, type Tier } from './device';

interface State {
  favorites: string[]; toggleFav: (id: string) => void;
  tier: Tier; setTier: (t: Tier) => void; userTier: Tier | null; setUserTier: (t: Tier | null) => void;
  spoilers: boolean; setSpoilers: (v: boolean) => void;
  searchOpen: boolean; setSearchOpen: (v: boolean) => void;
}

const safeStorage = createJSONStorage(() => {
  try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return localStorage; }
  catch { const m = new Map<string, string>(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: k => void m.delete(k) }; }
});

export const useStore = create<State>()(persist((set, get) => ({
  favorites: [], toggleFav: id => set({ favorites: get().favorites.includes(id) ? get().favorites.filter(f => f !== id) : [...get().favorites, id] }),
  tier: detectTier(), setTier: tier => set({ tier }),
  userTier: null, setUserTier: userTier => set({ userTier }),
  spoilers: false, setSpoilers: spoilers => set({ spoilers }),
  searchOpen: false, setSearchOpen: searchOpen => set({ searchOpen }),
}), { name: 'multiverse-codex', storage: safeStorage, partialize: s => ({ favorites: s.favorites, spoilers: s.spoilers, userTier: s.userTier }) }));

export const useTier = () => useStore(s => s.userTier ?? s.tier);
