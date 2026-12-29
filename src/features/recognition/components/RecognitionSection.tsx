import { m } from 'motion/react';
import { useCallback, useState } from 'react';
import { Badge } from '../../../components/ui/Badge';
import { Reveal } from '../../../components/ui/Reveal';
import {
  documents,
  documentsSection,
  recommendation,
  recommendationSupporting,
} from '../../../content/documents';
import { VIEWPORT, fadeUpItem, staggerContainer } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import { DocumentCard } from './DocumentCard';
import { DocumentPreviewDialog } from './DocumentPreviewDialog';
import styles from './RecognitionSection.module.css';

export function RecognitionSection() {
  const [previewId, setPreviewId] = useState<string | null>(null);
  const previewDocument = documents.find((doc) => doc.id === previewId) ?? null;
  const closePreview = useCallback(() => setPreviewId(null), []);

  return (
    <section id="recognition" className={styles.section} aria-labelledby="recognition-title">
      <div className="container">
        <div className={styles.headGrid}>
          <Reveal className={styles.headMain}>
            <p className="eyebrow">07 · Professional recognition</p>
            <h2 id="recognition-title" className="display">
              {documentsSection.title}
            </h2>
            <p className={cx('body', styles.headLede)}>{documentsSection.intro}</p>
          </Reveal>

          <Reveal className={styles.quoteCard} delay={0.08}>
            <span className={styles.quoteMark} aria-hidden="true">
              “
            </span>
            <blockquote className={styles.quoteBlock}>
              <p className={styles.quoteMain}>“{recommendation.quote}”</p>
              <p className={styles.quoteEmphasis}>“{recommendation.emphasis}”</p>
              <p className={styles.quoteSupporting}>
                <span className={styles.supportLabel}>Also noted</span>“
                {recommendationSupporting}”
              </p>
            </blockquote>
            <footer className={styles.quoteFooter}>
              <div>
                <p className={styles.author}>{recommendation.author}</p>
                <p className={styles.authorRole}>
                  {recommendation.role}, {recommendation.org}
                </p>
                <p className={cx(styles.authorDate, 'num')}>
                  {recommendation.sourceLabel} · {recommendation.date}
                </p>
              </div>
              <Badge tone="sage" dot>
                Signed reference
              </Badge>
            </footer>
          </Reveal>
        </div>

        <div className={styles.docsHeader}>
          <h3 className={styles.docsTitle}>Document library</h3>
          <p className={styles.docsNote}>Original PDFs · preview, open or download</p>
        </div>

        <m.div
          className={styles.docGrid}
          variants={staggerContainer(0.08, 0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {documents.map((doc) => (
            <m.div key={doc.id} className={styles.docItem} variants={fadeUpItem}>
              <DocumentCard document={doc} onPreview={(item) => setPreviewId(item.id)} />
            </m.div>
          ))}
        </m.div>
      </div>

      <DocumentPreviewDialog document={previewDocument} onClose={closePreview} />
    </section>
  );
}
