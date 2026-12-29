import { profile } from '../../../content/profile';
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard';
import styles from './CopyAddress.module.css';

export function CopyAddress() {
  const { status, copy } = useCopyToClipboard(2400);
  const label = status === 'copied' ? 'Copied' : 'Copy';

  return (
    <div className={styles.copyAddress}>
      <a className={styles.address} href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <button
        className={styles.copyButton}
        type="button"
        onClick={() => void copy(profile.email)}
        aria-label={status === 'copied' ? 'Copied email address' : 'Copy email address'}
      >
        {label}
      </button>
      <span className={styles.status} role="status" aria-live="polite">
        {status === 'copied'
          ? 'Copied'
          : status === 'error'
            ? 'Copy failed. Select the address to copy it.'
            : ''}
      </span>
    </div>
  );
}
