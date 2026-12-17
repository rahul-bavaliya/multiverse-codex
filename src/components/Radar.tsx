import type { Stats } from '../content/types';
const keys: (keyof Stats)[] = ['strength', 'speed', 'intellect', 'durability', 'energy', 'combat'];

export function Radar({ stats, color }: { stats: Stats; color: string }) {
  const pt = (i: number, v: number) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2, r = (v / 7) * 80; return [100 + Math.cos(a) * r, 100 + Math.sin(a) * r]; };
  const poly = keys.map((k, i) => pt(i, stats[k]).join(',')).join(' ');
  return (
    <figure className="m-0">
      <svg viewBox="-30 -10 260 220" className="w-full max-w-[340px]" role="img" aria-label={`Power ratings: ${keys.map(k => `${k} ${stats[k]} of 7`).join(', ')}`}>
        {[1, 2, 3, 4, 5, 6, 7].map(l => <polygon key={l} points={keys.map((_, i) => pt(i, l).join(',')).join(' ')} fill="none" stroke="#ffffff" strokeOpacity={l === 7 ? 0.25 : 0.08} />)}
        {keys.map((_, i) => { const [x, y] = pt(i, 7); return <line key={i} x1="100" y1="100" x2={x} y2={y} stroke="#fff" strokeOpacity=".08" />; })}
        <polygon points={poly} fill={color} fillOpacity=".35" stroke={color} strokeWidth="2" style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
        {keys.map((k, i) => { const [x, y] = pt(i, 8.6); return <text key={k} x={x} y={y} dy=".35em" textAnchor="middle" fill="#d8ccc4" fontSize="11" style={{ textTransform: 'capitalize' }}>{k} {stats[k]}</text>; })}
      </svg>
    </figure>
  );
}
