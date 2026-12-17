import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useTier } from '../lib/store';
import { tierConfig } from '../lib/device';

const portalVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const portalFrag = /* glsl */ `
uniform float uTime; varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec2 p = vUv*2.-1.; float r = length(p); float a = atan(p.y, p.x + 1e-4);
  float swirl = a + 3.0/(r+0.25) - uTime*0.6;
  float n = noise(vec2(swirl*1.6, r*6. - uTime*1.2)) * 0.6 + noise(vec2(swirl*4., r*14.))*0.4;
  float ring = smoothstep(0.95, 0.78, r) * smoothstep(0.42, 0.7, r);
  float rim = smoothstep(0.03, 0.0, abs(r-0.8)) * 1.6;
  vec3 gold = vec3(1.0,0.72,0.25), red = vec3(0.95,0.18,0.15), violet = vec3(0.45,0.15,0.75);
  vec3 col = mix(violet, red, n); col = mix(col, gold, pow(n,3.)*1.4);
  float core = smoothstep(0.6, 0.0, r) * 0.35;
  float alpha = ring*n*1.2 + rim + core*n;
  vec3 outc = max(col*(1.2+rim) + vec3(core*0.4,core*0.1,core*0.6), 0.0);
  gl_FragColor = vec4(min(outc, vec3(4.0)), clamp(alpha,0.,1.));
}`;

function Portal() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame(({ clock, pointer }) => {
    if (mat.current) mat.current.uniforms.uTime.value = clock.elapsedTime;
    if (group.current) {
      const s = Math.min(window.scrollY / innerHeight, 1.2);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.25, 0.05);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.15, 0.05);
      group.current.position.z = -s * 3; group.current.scale.setScalar(1 + s * 0.4);
    }
  });
  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[7, 7]} />
        <shaderMaterial ref={mat} vertexShader={portalVert} fragmentShader={portalFrag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[2.8, 0.025, 16, 160]} />
        <meshBasicMaterial color="#ffcf70" toneMapped={false} />
      </mesh>
    </group>
  );
}

const STONES = [
  { name: 'Space', color: '#3d7dff' }, { name: 'Mind', color: '#ffd23f' }, { name: 'Reality', color: '#ff2d2d' },
  { name: 'Power', color: '#b04dff' }, { name: 'Time', color: '#2bd96b' }, { name: 'Soul', color: '#ff8a1f' },
];

function Stones() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (g.current) g.current.rotation.z += dt * 0.12; });
  return (
    <group ref={g} rotation={[1.15, 0, 0]}>
      {STONES.map((s, i) => {
        const a = (i / STONES.length) * Math.PI * 2, R = 4.1;
        return (
          <Float key={s.name} speed={2} floatIntensity={0.6} rotationIntensity={1.5}>
            <mesh position={[Math.cos(a) * R, Math.sin(a) * R, 0]}>
              <octahedronGeometry args={[0.26, 0]} />
              <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={2.4} roughness={0.15} metalness={0.4} toneMapped={false} />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

export default function HeroScene() {
  const tier = useTier();
  const cfg = tierConfig[tier];
  return (
    <>
      <color attach="background" args={['#0c0809']} />
      <fog attach="fog" args={['#0c0809', 12, 40]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 3]} intensity={30} color="#ff6b4a" />
      <Stars radius={60} depth={40} count={cfg.stars} factor={3} saturation={0.4} fade speed={0.6} />
      <Sparkles count={Math.round(cfg.particles / 6)} scale={[12, 8, 6]} size={2.2} speed={0.35} color="#f2c14e" />
      <Portal />
      <Stones />
      {cfg.bloom && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={tier === 'high' ? 1.1 : 0.8} luminanceThreshold={0.2} mipmapBlur />
          <Vignette darkness={0.7} offset={0.25} />
        </EffectComposer>
      )}
    </>
  );
}
