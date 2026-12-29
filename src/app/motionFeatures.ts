import { domAnimation } from 'motion/react';

/**
 * Loaded asynchronously by LazyMotion after first paint so the animation feature
 * bundle stays out of the critical path. Exported as default for the dynamic import.
 */
export default domAnimation;
