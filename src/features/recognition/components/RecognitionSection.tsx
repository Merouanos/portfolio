import { m } from 'motion/react';
import { useCallback, useState } from 'react';
import { Badge } from '../../../components/ui/Badge';
import { Disclosure } from '../../../components/ui/Disclosure';
import { Reveal } from '../../../components/ui/Reveal';
import { documents, documentsSection } from '../../../content/documents';
import {
  featuredRecommendation,
  featuredRecommendationSupporting,
  linkedInRecommendations,
} from '../../../content/recommendations';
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
              <p className={styles.quoteMain}>“{featuredRecommendation.quote}”</p>
              <p className={styles.quoteEmphasis}>“{featuredRecommendation.emphasis}”</p>
              <p className={styles.quoteSupporting}>
                <span className={styles.supportLabel}>Also noted</span>“
                {featuredRecommendationSupporting}”
              </p>
            </blockquote>
            <footer className={styles.quoteFooter}>
              <div>
                <p className={styles.author}>{featuredRecommendation.author}</p>
                <p className={styles.authorRole}>
                  {featuredRecommendation.role}, {featuredRecommendation.org}
                </p>
                <p className={cx(styles.authorDate, 'num')}>
                  {featuredRecommendation.sourceLabel} · {featuredRecommendation.date}
                </p>
              </div>
              <Badge tone="sage" dot>
                Signed reference
              </Badge>
            </footer>
          </Reveal>
        </div>

        <div className={styles.docsHeader}>
          <h3 className={styles.docsTitle}>More recommendations</h3>
          <p className={styles.docsNote}>Shared on LinkedIn · quoted verbatim</p>
        </div>

        <div className={styles.recGrid}>
          {linkedInRecommendations.map((rec, index) => (
            <Reveal key={rec.id} className={styles.recCard} delay={index * 0.07}>
              <article aria-labelledby={`rec-${rec.id}-name`}>
                <span className={styles.recMark} aria-hidden="true">
                  “
                </span>
                <blockquote className={styles.recQuote}>
                  <p className={styles.recExcerpt}>“{rec.excerpt}”</p>
                  <p className={styles.recHighlight}>{rec.highlight}</p>
                </blockquote>
                <footer className={styles.recFooter}>
                  <div>
                    <p id={`rec-${rec.id}-name`} className={styles.author}>
                      {rec.name}
                    </p>
                    <p className={styles.authorRole}>
                      {rec.role}, {rec.org}
                    </p>
                    <p className={cx(styles.authorDate, 'num')}>
                      {rec.source} · {rec.date} · {rec.relationship}
                    </p>
                  </div>
                  <Badge tone="neutral">LinkedIn</Badge>
                </footer>
                <Disclosure label="Read the full recommendation" className={styles.recDisclosure}>
                  <div className={styles.fullText}>
                    {rec.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 36)}>{paragraph}</p>
                    ))}
                  </div>
                </Disclosure>
              </article>
            </Reveal>
          ))}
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
