interface AlgerianFlagProps {
  className?: string;
  title?: string;
  /** Set to true when rendered next to visible text that already names the country. */
  decorative?: boolean;
}

/**
 * Flag of Algeria — 3:2 ratio, green and white halves with the red crescent and star.
 * Geometry follows the standard national flag construction.
 */
export function AlgerianFlag({
  className,
  title = 'Flag of Algeria',
  decorative = false,
}: AlgerianFlagProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 900 600"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? 'true' : undefined}
      focusable="false"
    >
      <rect width="900" height="600" fill="#ffffff" />
      <path fill="#006233" d="M0 0h450v600H0z" />
      <path
        fill="#d21034"
        d="M579.904 225a150 150 0 1 0 0 150 120 120 0 1 1 0-150M585.676 300 450 255.916l83.853 115.413v-142.658L450 344.084z"
      />
    </svg>
  );
}
