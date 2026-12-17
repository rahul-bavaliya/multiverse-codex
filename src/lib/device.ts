export type Tier = 'high' | 'medium' | 'low' | 'off';

export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function hasWebGL(): boolean {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

/** Rough first guess at a device's 3D budget; PerformanceMonitor refines it at runtime. */
export function detectTier(): Tier {
  if (typeof window === 'undefined' || !hasWebGL()) return 'off';
  if (reducedMotion()) return 'low';
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 4, mem = nav.deviceMemory ?? 4;
  const mobile = /Android|iPhone|iPad|Mobile/i.test(nav.userAgent) || matchMedia('(pointer: coarse)').matches;
  if (cores <= 2 || mem <= 2) return 'low';
  if (mobile || cores <= 4) return 'medium';
  return 'high';
}

export const tierConfig = {
  high: { dpr: [1, 2] as [number, number], stars: 6000, bloom: true, particles: 1400 },
  medium: { dpr: [1, 1.5] as [number, number], stars: 3000, bloom: true, particles: 700 },
  low: { dpr: [0.75, 1] as [number, number], stars: 1200, bloom: false, particles: 250 },
  off: { dpr: [1, 1] as [number, number], stars: 0, bloom: false, particles: 0 },
};
