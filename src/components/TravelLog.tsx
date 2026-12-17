import { motion, useReducedMotion } from 'framer-motion';
import { travels } from '../content/travels';
import { universeById } from '../content/universes';
import type { Character } from '../content/types';

const name = (id: string) => universeById[id]?.designation ?? (id === 'other' ? 'Another reality' : id);

/** A route map of every crossing a character has made, drawn as arcs between universes on a ring, plus the written log. */
export function TravelLog({ c }: { c: Character }) {
  const stops = travels[c.id] ?? [];
  const reduce = useReducedMotion();
  const places = Array.from(new Set([c.universes[0], ...stops.flatMap(s => [s.from, s.to])].filter(Boolean)));
  const W = 360, H = 260, cx = W / 2, cy = H / 2, R = Math.min(105, 40 + places.length * 12);
  const pos = Object.fromEntries(places.map((p, i) => {
    const a = (i / places.length) * Math.PI * 2 - Math.PI / 2;
    return [p, places.length === 1 ? [cx, cy] : [cx + Math.cos(a) * R * 1.3, cy + Math.sin(a) * R]];
  })) as Record<string, [number, number]>;
  const color = (id: string) => universeById[id]?.color ?? '#9e9e9e';
  const arc = (from: string, to: string, i: number) => {
    const [x1, y1] = pos[from], [x2, y2] = pos[to];
    if (from === to) return `M${x1 - 6} ${y1 - 8} C ${x1 - 40} ${y1 - 60}, ${x1 + 40} ${y1 - 60}, ${x1 + 6} ${y1 - 8}`;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, bend = 30 + (i % 3) * 14;
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    return `M${x1} ${y1} Q ${mx - (dy / len) * bend} ${my + (dx / len) * bend} ${x2} ${y2}`;
  };
  return (
    <section className="panel p-6" aria-labelledby="tl-h">
      <h2 id="tl-h" className="text-[36px] m-0">Multiverse travel log</h2>
      {stops.length === 0 ? (
        <p className="text-mute m-0 mt-2">No recorded crossings yet. {c.name} has stayed in {c.universes.filter(u => universeById[u]).map(name).join(', ') || 'one reality'} so far.</p>
      ) : (
        <>
          <p className="text-mute text-[14px] mt-1">{stops.length} crossing{stops.length > 1 ? 's' : ''} across {places.length} realit{places.length > 1 ? 'ies' : 'y'}. Loops mark time travel inside one universe.</p>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-h-[300px]" role="img" aria-label={`Route map: ${stops.map(s => `${name(s.from)} to ${name(s.to)}`).join('; ')}`}>
            <defs>
              <marker id={`ar-${c.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill={c.color} /></marker>
            </defs>
            {stops.map((s, i) => (
              <motion.path key={i} d={arc(s.from, s.to, i)} fill="none" stroke={c.color} strokeWidth="2" strokeOpacity=".85" markerEnd={`url(#ar-${c.id})`}
                strokeDasharray={s.source === 'comics' ? '5 4' : undefined}
                initial={reduce ? false : { pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.35 }} />
            ))}
            {places.map(p => {
              const [x, y] = pos[p];
              return (
                <g key={p}>
                  <circle cx={x} cy={y} r="9" fill={color(p)} style={{ filter: `drop-shadow(0 0 6px ${color(p)})` }} />
                  <text x={x} y={y + 24} textAnchor="middle" fill="#e8ddd5" fontSize="11">{name(p)}</text>
                </g>
              );
            })}
          </svg>
          <ol className="list-none m-0 p-0 grid gap-3 mt-2">
            {stops.map((s, i) => (
              <li key={i} className="grid grid-cols-[28px_1fr] gap-3">
                <span className="display text-[24px] text-gold leading-none pt-1">{i + 1}</span>
                <div>
                  <p className="m-0 text-[14px] flex flex-wrap items-center gap-x-2">
                    <a href={`#u-${s.from}`} className="no-underline font-semibold" style={{ color: color(s.from) }}>{name(s.from)}</a>
                    <span aria-label="to">→</span>
                    <a href={`#u-${s.to}`} className="no-underline font-semibold" style={{ color: color(s.to) }}>{name(s.to)}</a>
                    <span className="text-mute">· {s.when} · {s.source === 'comics' ? 'Comics' : 'Screen'}</span>
                  </p>
                  <p className="m-0 mt-0.5 text-[15px]">{s.how}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
            <p className="text-mute text-[12px] m-0">Solid lines: films and series. Dashed lines: comics.</p>
            <a href={`#trace-${c.id}`} className="btn btn-red">See it on the 3D multiverse map</a>
          </div>
        </>
      )}
    </section>
  );
}
