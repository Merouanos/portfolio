import { useEffect, useId, useRef, useState } from 'react';
import { ButtonLink } from '../../../components/ui/Button';
import { Icon } from '../../../components/ui/Icon';
import type { ProfessionalDocument } from '../../../types';
import { cx } from '../../../lib/utils/cx';
import styles from './DocumentPreviewDialog.module.css';

interface DocumentPreviewDialogProps {
  document: ProfessionalDocument | null;
  onClose: () => void;
}

const FALLBACK_OPEN = new WeakSet<HTMLDialogElement>();

/**
 * Native <dialog> preview for original PDFs.
 * Pages are pre-rendered images of the real documents (no PDF.js payload); the
 * original PDF opens in a new tab or downloads directly.
 */
export function DocumentPreviewDialog({ document: doc, onClose }: DocumentPreviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const titleId = useId();

  useEffect(() => {
    setPageIndex(0);
  }, [doc?.id]);

  // Clicking the backdrop (the dialog element itself, outside the panel) closes the preview.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleBackdropClick = (event: globalThis.MouseEvent) => {
      if (event.target === dialog) onClose();
    };
    dialog.addEventListener('click', handleBackdropClick);
    return () => dialog.removeEventListener('click', handleBackdropClick);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const isOpen = () => dialog.open || dialog.hasAttribute('open');

    if (doc) {
      if (!isOpen()) {
        if (typeof dialog.showModal === 'function') {
          try {
            dialog.showModal();
          } catch {
            dialog.setAttribute('open', '');
            FALLBACK_OPEN.add(dialog);
          }
        } else {
          dialog.setAttribute('open', '');
          FALLBACK_OPEN.add(dialog);
        }
      }
      return;
    }

    if (isOpen()) {
      if (FALLBACK_OPEN.has(dialog) || typeof dialog.close !== 'function') {
        dialog.removeAttribute('open');
        FALLBACK_OPEN.delete(dialog);
      } else {
        try {
          dialog.close();
        } catch {
          dialog.removeAttribute('open');
        }
      }
    }
  }, [doc]);

  const pageCount = doc?.pages.length ?? 0;
  const safeIndex = Math.min(pageIndex, Math.max(pageCount - 1, 0));
  const page = doc?.pages[safeIndex];

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={doc ? titleId : undefined}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      {doc && page && (
        <div className={styles.panel}>
          <header className={styles.header}>
            <div>
              <p className={styles.kicker}>{doc.kicker}</p>
              <h2 id={titleId} className={styles.title}>
                {doc.title}
              </h2>
            </div>
            <button type="button" className={styles.close} onClick={onClose} aria-label="Close preview">
              <Icon name="close" size={20} />
            </button>
          </header>

          <div className={styles.body}>
            <div className={styles.viewer}>
              <img
                key={page.src}
                className={styles.page}
                src={page.src}
                width={page.width}
                height={page.height}
                alt={page.alt}
              />
            </div>

            <aside className={styles.sidebar} aria-label="Document details">
              <p className={styles.meta}>{doc.fileMeta}</p>

              <dl className={styles.facts}>
                {doc.facts.map((fact) => (
                  <div key={fact.label} className={styles.fact}>
                    <dt className={styles.factLabel}>{fact.label}</dt>
                    <dd className={styles.factValue}>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              {doc.pages.length > 1 && (
                <div className={styles.pager} role="group" aria-label="Preview page">
                  <button
                    type="button"
                    className={styles.pagerButton}
                    onClick={() => setPageIndex((index) => Math.max(0, index - 1))}
                    disabled={safeIndex === 0}
                    aria-label="Previous page"
                  >
                    <Icon name="chevron-left" size={17} />
                  </button>
                  <div className={styles.pageTabs}>
                    {doc.pages.map((item, index) => (
                      <button
                        key={item.label}
                        type="button"
                        className={cx(styles.pageTab, index === safeIndex && styles.pageTabActive)}
                        aria-pressed={index === safeIndex}
                        onClick={() => setPageIndex(index)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={styles.pagerButton}
                    onClick={() => setPageIndex((index) => Math.min(doc.pages.length - 1, index + 1))}
                    disabled={safeIndex >= doc.pages.length - 1}
                    aria-label="Next page"
                  >
                    <Icon name="chevron-right" size={17} />
                  </button>
                </div>
              )}

              <p className={styles.pageNote} aria-live="polite">
                Page {safeIndex + 1} of {doc.pages.length} · {page.label} preview. The original PDF
                opens in a new tab.
              </p>

              <div className={styles.actions}>
                <ButtonLink
                  to={doc.fileHref}
                  variant="primary"
                  size="sm"
                  iconEnd="external"
                >
                  Open PDF
                </ButtonLink>
                <ButtonLink
                  to={doc.fileHref}
                  variant="secondary"
                  size="sm"
                  iconStart="download"
                  download={doc.downloadName}
                >
                  Download PDF
                </ButtonLink>
              </div>
            </aside>
          </div>
        </div>
      )}
    </dialog>
  );
}
