import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'onDark' | 'link' | 'onDarkLink';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const sizeClass: Record<ButtonSize, string | undefined> = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
};

/** Shared class-name builder for button elements and button-styled links. */
export function buttonClassName({ variant = 'primary', size = 'md', className }: ButtonStyleOptions = {}) {
  return [
    styles.button,
    styles[variant],
    variant === 'link' || variant === 'onDarkLink' ? undefined : sizeClass[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');
}
