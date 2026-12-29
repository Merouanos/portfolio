import { LazyMotion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

interface AppProvidersProps {
  children: ReactNode;
}

/** Features are fetched in a separate chunk after first paint (see motionFeatures.ts). */
const loadFeatures = () => import('../motionFeatures').then((module) => module.default);

/**
 * LazyMotion keeps the animation runtime small.
 * MotionConfig reducedMotion="user" automatically removes transform animations
 * for visitors with prefers-reduced-motion enabled.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
