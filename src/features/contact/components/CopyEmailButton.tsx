import { Icon } from '../../../components/ui/Icon';
import { AppLink } from '../../../components/ui/Link';
import { useCopyToClipboard, type CopyStatus } from '../../../hooks/useCopyToClipboard';
import { cx } from '../../../lib/utils/cx';
import styles from './ContactSection.module.css';

const feedback: Record<CopyStatus, string> = {
  idle: 'Opens in your email app — or copy it for later.',
  copied: 'Email address copied to clipboard.',
  error: 'Copy isn’t available here. Select the address or open your email app instead.',
};

interface CopyEmailButtonProps {
  email: string;
}

/** Mailto link + clipboard copy with visible and announced success / error feedback. */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const { status, copy } = useCopyToClipboard(2800);
  const copied = status === 'copied';

  return (
    <div className={styles.emailBlock}>
      <div className={styles.emailBar}>
        <AppLink to={`mailto:${email}`} className={styles.emailLink}>
          <span className={styles.emailIcon} aria-hidden="true">
            <Icon name="mail" size={18} />
          </span>
          <span className={styles.emailText}>{email}</span>
        </AppLink>
        <button
          type="button"
          className={cx(styles.copyButton, copied && styles.copyButtonDone)}
          onClick={() => void copy(email)}
        >
          <Icon name={copied ? 'check' : 'copy'} size={17} />
          <span>{copied ? 'Copied' : 'Copy email'}</span>
        </button>
      </div>
      <p
        className={cx(styles.status, status === 'error' && styles.statusError)}
        role="status"
        aria-live="polite"
      >
        {feedback[status]}
      </p>
    </div>
  );
}
