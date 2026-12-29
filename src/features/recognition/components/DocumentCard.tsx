import { AppLink } from '../../../components/ui/Link';
import { Icon } from '../../../components/ui/Icon';
import type { ProfessionalDocument } from '../../../types';
import { cx } from '../../../lib/utils/cx';
import styles from './DocumentCard.module.css';

interface DocumentCardProps {
  document: ProfessionalDocument;
  onPreview: (doc: ProfessionalDocument) => void;
}

/** Archival-style record card: preview (opens the in-page dialog), open and download. */
export function DocumentCard({ document: doc, onPreview }: DocumentCardProps) {
  const cover = doc.pages[0];
  if (!cover) return null;
  const thumbHeight = Math.round((440 * cover.height) / cover.width);

  return (
    <article className={styles.card} aria-labelledby={`doc-${doc.id}-title`}>
      <button
        type="button"
        className={styles.thumb}
        onClick={() => onPreview(doc)}
        aria-label={`Preview ${doc.title} — ${doc.fileMeta}`}
      >
        <img
          className={styles.thumbImg}
          src={cover.srcSmall}
          width={440}
          height={thumbHeight}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className={styles.thumbOverlay} aria-hidden="true">
          <Icon name="document" size={13} />
          Preview
        </span>
      </button>

      <div className={styles.body}>
        <p className={styles.kicker}>{doc.kicker}</p>
        <h4 id={`doc-${doc.id}-title`} className={styles.title}>
          {doc.title}
        </h4>
        <p className={styles.description}>{doc.description}</p>
      </div>

      <dl className={styles.facts}>
        {doc.facts.map((fact) => (
          <div key={fact.label} className={styles.fact}>
            <dt className={styles.factLabel}>{fact.label}</dt>
            <dd className={styles.factValue}>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <footer className={styles.actions}>
        <button
          type="button"
          className={cx(styles.action, styles.actionPrimary)}
          onClick={() => onPreview(doc)}
        >
          <Icon name="document" size={15} />
          Preview
        </button>
        <AppLink to={doc.fileHref} className={styles.action}>
          <Icon name="external" size={14} />
          Open PDF
        </AppLink>
        <AppLink to={doc.fileHref} download={doc.downloadName} className={styles.action}>
          <Icon name="download" size={15} />
          Download
        </AppLink>
      </footer>
    </article>
  );
}
