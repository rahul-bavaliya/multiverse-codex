import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}
export function PageTitle({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <header className="wrap pt-28 pb-8 md:pt-36">
      <Reveal>
        <p className="text-gold font-semibold mb-3">{kicker}</p>
        <h1 className="text-[clamp(48px,9vw,112px)]">{title}</h1>
        {children && <div className="mt-4 max-w-[62ch] text-mute text-[17px]">{children}</div>}
      </Reveal>
    </header>
  );
}
