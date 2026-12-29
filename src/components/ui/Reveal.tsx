import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { VIEWPORT, revealVariants } from '../../lib/motion/variants';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Reveals a block as it enters the viewport. Motion's reduced-motion config
 * removes the movement for visitors who prefer less animation.
 */
export function Reveal({ children, className, delay = 0, y = 20 }: RevealProps) {
  return (
    <m.div
      className={className}
      variants={revealVariants(delay, y)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </m.div>
  );
}
