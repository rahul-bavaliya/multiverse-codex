import { characterById } from '../content/characters';
import { CharacterCard } from './Characters';
import { PageTitle } from '../components/Reveal';
import { useStore, useTier } from '../lib/store';
import type { Tier } from '../lib/device';

export default function Favorites() {
  const favs = useStore(s => s.favorites).map(id => characterById[id]).filter(Boolean);
  return (
    <>
      <PageTitle kicker="Saved on this device" title="Your favorites">Tap the heart on any character to keep them here.</PageTitle>
      {favs.length ? <ul className="wrap list-none grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))]">{favs.map(c => <li key={c.id}><CharacterCard c={c} /></li>)}</ul>
        : <div className="wrap"><p className="text-mute">No favorites yet.</p><a href="#characters" className="btn btn-red">Browse characters</a></div>}
    </>
  );
}

export function Settings() {
  const tier = useTier(), auto = useStore(s => s.tier), user = useStore(s => s.userTier), setUser = useStore(s => s.setUserTier);
  const opts: [Tier | null, string, string][] = [[null, 'Automatic', `Detected: ${auto}`], ['high', 'High', 'Full bloom, dense stars, sharp pixels'], ['medium', 'Balanced', 'Good for most phones'], ['low', 'Battery saver', 'Fewer particles, no glow'], ['off', '2D only', 'No WebGL, lightest option']];
  return (
    <>
      <PageTitle kicker={`Current: ${tier}`} title="3D quality">The codex picks a level for your device and lowers it automatically if frames start dropping. You can override it here.</PageTitle>
      <div className="wrap grid gap-2 max-w-[640px]" role="radiogroup" aria-label="3D quality">
        {opts.map(([v, l, d]) => (
          <button key={l} role="radio" aria-checked={user === v} onClick={() => setUser(v)} className={`panel p-4 text-left ${user === v ? '!border-gold' : ''}`}>
            <strong className="block">{l}</strong><span className="text-mute text-[14px]">{d}</span>
          </button>
        ))}
      </div>
    </>
  );
}
