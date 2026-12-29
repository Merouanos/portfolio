import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/utils/cx';
import { buttonClassName, type ButtonSize, type ButtonVariant } from './buttonStyles';
import { Icon, type IconName } from './Icon';
import { AppLink, type AppLinkProps } from './Link';
import styles from './Button.module.css';

export type { ButtonSize, ButtonVariant } from './buttonStyles';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconStart?: IconName;
  iconEnd?: IconName;
  className?: string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  iconStart,
  iconEnd,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClassName({ variant, size, className })} {...rest}>
      {iconStart && <Icon name={iconStart} size={18} className={styles.icon} />}
      {children}
      {iconEnd && <Icon name={iconEnd} size={18} className={cx(styles.icon, styles.iconAfter)} />}
    </button>
  );
}

interface ButtonLinkProps extends Omit<AppLinkProps, 'className'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconStart?: IconName;
  iconEnd?: IconName;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  iconStart,
  iconEnd,
  children,
  ...linkProps
}: ButtonLinkProps) {
  return (
    <AppLink className={buttonClassName({ variant, size, className })} {...linkProps}>
      {iconStart && <Icon name={iconStart} size={18} className={styles.icon} />}
      {children}
      {iconEnd && <Icon name={iconEnd} size={18} className={cx(styles.icon, styles.iconAfter)} />}
    </AppLink>
  );
}
