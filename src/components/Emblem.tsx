// Original geometric emblems generated from a character's name and color. No official logos are used.
const shapes = ['hex', 'diamond', 'shield', 'star', 'circle'] as const;
function hash(s: string) { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); }
const initials = (n: string) => n.replace(/\(.*?\)/g, '').split(/[\s-]+/).filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join('') || n[0];

export function Emblem({ name, color, size = 120 }: { name: string; color: string; size?: number }) {
  const h = hash(name), shape = shapes[h % shapes.length], rot = (h % 4) * 15, rays = 6 + (h % 6);
  const path = {
    hex: 'M50 4 L90 27 L90 73 L50 96 L10 73 L10 27 Z',
    diamond: 'M50 2 L96 50 L50 98 L4 50 Z',
    shield: 'M50 4 L92 16 L86 62 Q78 86 50 97 Q22 86 14 62 L8 16 Z',
    star: Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 22 : 47, a = (i / 10) * Math.PI * 2 - Math.PI / 2; return `${i ? 'L' : 'M'}${50 + Math.cos(a) * r} ${50 + Math.sin(a) * r}`; }).join(' ') + 'Z',
    circle: 'M50 4 A46 46 0 1 1 49.9 4 Z',
  }[shape];
  const id = `g${h}`;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={color} /><stop offset="1" stopColor="#0c0809" /></linearGradient>
      </defs>
      <g transform={`rotate(${shape === 'circle' || shape === 'star' ? rot : 0} 50 50)`}>
        {Array.from({ length: rays }, (_, i) => (
          <line key={i} x1="50" y1="50" x2={50 + Math.cos((i / rays) * Math.PI * 2) * 49} y2={50 + Math.sin((i / rays) * Math.PI * 2) * 49} stroke={color} strokeOpacity=".18" strokeWidth="1" />
        ))}
        <path d={path} fill={`url(#${id})`} stroke={color} strokeWidth="2.5" />
        <path d={path} fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="1" transform="translate(50 50) scale(.78) translate(-50 -50)" />
      </g>
      <text x="50" y="50" dy=".35em" textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize={initials(name).length > 1 ? 34 : 42} fill="#fff">{initials(name)}</text>
    </svg>
  );
}
