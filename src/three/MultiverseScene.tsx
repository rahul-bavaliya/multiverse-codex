import { useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, Stars, Line, QuadraticBezierLine } from '@react-three/drei';
import type { Stop } from '../content/travels';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OC } from 'three-stdlib';
import { universes } from '../content/universes';
import { useTier } from '../lib/store';
import { tierConfig } from '../lib/device';

export const positions: Record<string, THREE.Vector3> = (() => {
  const out: Record<string, THREE.Vector3> = {};
  const rest = universes.filter(u => u.id !== 'sacred-timeline');
  out['sacred-timeline'] = new THREE.Vector3(0, 0, 0);
  rest.forEach((u, i) => {
    const t = i / rest.length, arm = i % 2, a = t * Math.PI * 3.2 + arm * Math.PI, r = 3 + t * 9;
    out[u.id] = new THREE.Vector3(Math.cos(a) * r, Math.sin(i * 1.7) * 1.4, Math.sin(a) * r);
  });
  out.other = new THREE.Vector3(15, 3, -15);
  return out;
})();

/** Animated arcs showing one character's crossings, with a comet that flies each leg in order. */
function Trace({ stops, color, active }: { stops: Stop[]; color: string; active: number }) {
  const legs = useMemo(() => stops.map((s, i) => {
    const a = positions[s.from] ?? positions.other, b = positions[s.to] ?? positions.other;
    if (s.from === s.to) {
      const loop = new THREE.CatmullRomCurve3([a.clone().add(new THREE.Vector3(-0.4, 0.3, 0)), a.clone().add(new THREE.Vector3(-1.2, 2.2, 0)), a.clone().add(new THREE.Vector3(1.2, 2.2, 0)), a.clone().add(new THREE.Vector3(0.4, 0.3, 0))]);
      return { curve: loop, start: a, end: a, mid: null as THREE.Vector3 | null, i };
    }
    const mid = a.clone().add(b).multiplyScalar(0.5).add(new THREE.Vector3(0, 2.5 + a.distanceTo(b) * 0.25 + (i % 3) * 0.6, 0));
    return { curve: new THREE.QuadraticBezierCurve3(a, mid, b), start: a, end: b, mid, i };
  }), [stops]);
  const comet = useRef<THREE.Mesh>(null);
  const lines = useRef<(THREE.Object3D | null)[]>([]);
  useFrame(({ clock }) => {
    const leg = legs[active]; if (!leg || !comet.current) return;
    const t = (clock.elapsedTime % 2.4) / 2.4;
    comet.current.position.copy(leg.curve.getPoint(t));
    lines.current.forEach(l => { const m = (l as unknown as { material?: { dashOffset: number } })?.material; if (m) m.dashOffset -= 0.02; });
  });
  return (
    <group>
      {legs.map(l => {
        const on = l.i === active, col = on ? '#ffffff' : color;
        return l.mid
          ? <QuadraticBezierLine key={l.i} ref={el => { lines.current[l.i] = el as unknown as THREE.Object3D; }} start={l.start} end={l.end} mid={l.mid} color={col} lineWidth={on ? 3.5 : 2} dashed dashSize={0.5} gapSize={0.25} transparent opacity={on ? 1 : 0.55} />
          : <Line key={l.i} ref={el => { lines.current[l.i] = el as unknown as THREE.Object3D; }} points={l.curve.getPoints(30)} color={col} lineWidth={on ? 3.5 : 2} dashed dashSize={0.4} gapSize={0.2} transparent opacity={on ? 1 : 0.55} />;
      })}
      <mesh ref={comet}><sphereGeometry args={[0.18, 16, 16]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh>
    </group>
  );
}

function Galaxy({ count }: { count: number }) {
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3), c = new Float32Array(count * 3);
    const inner = new THREE.Color('#ffcf70'), outer = new THREE.Color('#7b1fa2'), mid = new THREE.Color('#e23636');
    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 0.6) * 16, arm = (i % 3) * (Math.PI * 2 / 3), spin = r * 0.45;
      const rnd = () => (Math.random() - 0.5) * Math.pow(Math.random(), 2) * 2.4;
      p.set([Math.cos(arm + spin) * r + rnd(), rnd() * 0.5, Math.sin(arm + spin) * r + rnd()], i * 3);
      const col = r < 6 ? inner.clone().lerp(mid, r / 6) : mid.clone().lerp(outer, (r - 6) / 10);
      c.set([col.r, col.g, col.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return g;
  }, [count]);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.02; });
  return <points ref={ref} geometry={geo}><pointsMaterial size={0.06} vertexColors transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation /></points>;
}

function Node({ id, selected, onSelect }: { id: string; selected: boolean; onSelect: (id: string) => void }) {
  const u = universes.find(x => x.id === id)!;
  const ref = useRef<THREE.Mesh>(null);
  const [hover, setHover] = useState(false);
  const pos = positions[id];
  const size = id === 'sacred-timeline' ? 0.45 : id === 'earth-616' || id === 'earth-199999' ? 0.32 : 0.22;
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const s = (selected ? 1.5 : hover ? 1.25 : 1) * (1 + Math.sin(clock.elapsedTime * 2 + pos.x) * 0.05);
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.15);
  });
  return (
    <group position={pos}>
      <mesh ref={ref} onClick={e => { e.stopPropagation(); onSelect(id); }}
        onPointerOver={e => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = ''; }}>
        <icosahedronGeometry args={[size, 2]} />
        <meshStandardMaterial color={u.color} emissive={u.color} emissiveIntensity={selected ? 3 : 1.6} toneMapped={false} roughness={0.3} />
      </mesh>
      <mesh scale={size * 2.4} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.95, 1, 48]} /><meshBasicMaterial color={u.color} transparent opacity={0.35} side={THREE.DoubleSide} /></mesh>
      <Html center position={[0, size + 0.45, 0]} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        <div style={{ whiteSpace: 'nowrap', font: `600 ${selected ? 15 : 12}px Inter Variable, system-ui`, color: selected ? '#fff' : '#e8ddd5', textShadow: '0 0 6px #000, 0 0 2px #000', opacity: selected || hover ? 1 : 0.8 }}>
          {u.designation}
        </div>
      </Html>
    </group>
  );
}

function Rig({ selected }: { selected: string | null }) {
  const controls = useRef<OC>(null);
  const { camera } = useThree();
  const goal = useRef({ cam: new THREE.Vector3(0, 9, 20), target: new THREE.Vector3() });
  const moving = useRef(true);
  useMemo(() => {
    const p = selected ? positions[selected] : null;
    goal.current.target = p ? p.clone() : new THREE.Vector3();
    // Look down at the chosen world from above and slightly outside, so nothing sits between camera and node.
    const out = p && p.length() > 0.1 ? p.clone().setY(0).normalize().multiplyScalar(4.5) : new THREE.Vector3(0, 0, 5);
    goal.current.cam = p ? p.clone().add(out).add(new THREE.Vector3(0, 4.5, 0)) : new THREE.Vector3(0, 9, 20);
    moving.current = true;
  }, [selected]);
  useFrame(() => {
    const c = controls.current; if (!c) return;
    if (moving.current) {
      camera.position.lerp(goal.current.cam, 0.06); c.target.lerp(goal.current.target, 0.08);
      if (camera.position.distanceTo(goal.current.cam) < 0.05) moving.current = false;
    }
    c.update();
  });
  return <OrbitControls ref={controls} enablePan={false} minDistance={3} maxDistance={34} autoRotate={!selected} autoRotateSpeed={0.35} enableDamping onStart={() => (moving.current = false)} />;
}

export default function MultiverseScene({ selected, onSelect, trace, traceColor = '#f2c14e', active = 0 }: { selected: string | null; onSelect: (id: string | null) => void; trace?: Stop[]; traceColor?: string; active?: number }) {
  const tier = useTier();
  const cfg = tierConfig[tier];
  return (
    <>
      <color attach="background" args={['#0c0809']} />
      <ambientLight intensity={0.5} />
      <Stars radius={80} depth={30} count={Math.round(cfg.stars / 2)} factor={3} fade />
      <Galaxy count={cfg.particles * 6} />
      {universes.filter(u => u.id !== 'sacred-timeline').map(u => (
        <Line key={u.id} points={[positions['sacred-timeline'], positions[u.id]]} color={u.color} lineWidth={1} transparent opacity={trace ? 0.08 : selected === u.id ? 0.9 : 0.22} />
      ))}
      <group onPointerMissed={() => onSelect(null)}>
        {universes.map(u => <Node key={u.id} id={u.id} selected={selected === u.id} onSelect={onSelect} />)}
      </group>
      {trace && trace.length > 0 && <Trace stops={trace} color={traceColor} active={active} />}
      <Rig selected={selected} />
      {cfg.bloom && <EffectComposer multisampling={0}><Bloom intensity={0.9} luminanceThreshold={0.25} mipmapBlur /></EffectComposer>}
    </>
  );
}
