import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { useStore, useTier } from '../lib/store';
import { tierConfig, reducedMotion, type Tier } from '../lib/device';

const down: Record<Tier, Tier> = { high: 'medium', medium: 'low', low: 'low', off: 'off' };

/** Canvas wrapper: scales quality to the device, pauses when off-screen, and shows a 2D fallback when 3D is off. */
export function Stage({ children, fallback, camera, className = '', label }: {
  children: ReactNode; fallback: ReactNode; camera?: { position: [number, number, number]; fov?: number }; className?: string; label: string;
}) {
  const tier = useTier();
  const setTier = useStore(s => s.setTier);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' });
    io.observe(ref.current); return () => io.disconnect();
  }, []);
  if (tier === 'off') return <div className={className} role="img" aria-label={label}>{fallback}</div>;
  const cfg = tierConfig[tier];
  return (
    <div ref={ref} className={className} role="img" aria-label={label}>
      <Canvas dpr={cfg.dpr} frameloop={visible && !reducedMotion() ? 'always' : 'demand'} camera={{ position: camera?.position ?? [0, 0, 8], fov: camera?.fov ?? 55 }}
        gl={{ antialias: tier === 'high', powerPreference: 'high-performance', alpha: false }}
        onCreated={({ gl }) => gl.setClearColor('#0c0809')}>
        <PerformanceMonitor onDecline={() => setTier(down[tier])} flipflops={2} />
        <AdaptiveDpr pixelated />
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
