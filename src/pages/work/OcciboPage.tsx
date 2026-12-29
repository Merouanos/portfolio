import { m } from 'motion/react';
import { CaseSection } from '../../components/layout/CaseSection';
import { CaseStudyLayout } from '../../components/layout/CaseStudyLayout';
import { ButtonLink } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { AppLink } from '../../components/ui/Link';
import {
  assetCompressionFlow,
  occiboContext,
  occiboHero,
  occiboOutcome,
  occiboWork,
  safeDeletionFlow,
} from '../../content/occibo';
import { ContactSection } from '../../features/contact';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { VIEWPORT, fadeUpItem, staggerContainer } from '../../lib/motion/variants';
import { Seo } from '../../lib/seo/Seo';
import { cx } from '../../lib/utils/cx';
import styles from './OcciboPage.module.css';

const seoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Occibo Studio — product engineering case study',
  description:
    'Full-stack internship at IndieKidz GmbH: ~83% smaller asset ZIPs, Grafana monitoring, safer background deletion and authentication work on Occibo.',
  author: {
    '@type': 'Person',
    name: 'Merouane Belmokhtar',
    url: 'https://merouanos.com/',
  },
  publisher: {
    '@type': 'Person',
    name: 'Merouane Belmokhtar',
  },
  mainEntityOfPage: 'https://merouanos.com/work/occibo',
  datePublished: '2026-12-29',
};

function FlowSteps({
  steps,
}: {
  steps: readonly { index: string; label: string; detail: string }[];
}) {
  return (
    <ol className={styles.flowSteps}>
      {steps.map((step) => (
        <li key={step.index} className={styles.flowStep}>
          <span className={cx(styles.flowIndex, 'num')}>{step.index}</span>
          <h4 className={styles.flowStepLabel}>{step.label}</h4>
          <p className={styles.flowDetail}>{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export default function OcciboPage() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <Seo
        title="Occibo Studio case study — product engineering"
        description="Full-stack internship at IndieKidz GmbH: ~83% smaller asset ZIPs, Grafana monitoring, safer background deletion and authentication work on Occibo."
        path="/work/occibo"
        type="article"
        jsonLd={seoJsonLd}
      />

      <CaseStudyLayout
        layout="split"
        hero={occiboHero}
        next={{
          label: 'Next case study',
          title: 'ClimateCraft',
          meta: 'Climate simulation mod · Project 2042',
          href: '/work/climatecraft',
        }}
      >
        <CaseSection eyebrow={occiboContext.eyebrow} title={occiboContext.title}>
          <div className={styles.contextGrid}>
            <div className={styles.contextText}>
              {occiboContext.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={index === 0 ? styles.contextLead : styles.contextBody}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className={styles.letterNote} aria-label="Excerpt from the recommendation letter">
              <p className={styles.letterLabel}>From the recommendation letter</p>
              <p className={styles.letterQuote}>
                “He demonstrated sound technical judgment, took initiative in resolving technical
                issues, and showed a genuine interest in understanding the product beyond his
                assigned tasks.”
              </p>
              <p className={styles.letterSource}>
                Rohit Turambekar · Founder &amp; Managing Director, IndieKidz GmbH · 19 Dec 2026
              </p>
            </aside>
          </div>
          <aside className={styles.productStatusNote} aria-label="Public product status">
            <span className={styles.statusNoteLabel}>Public product status</span>
            <p>{occiboContext.productStatusNote}</p>
          </aside>
        </CaseSection>

        <CaseSection
          eyebrow="02 · What I changed"
          title="Six contributions across the stack."
          intro="Frontend, backend and APIs, alongside delivery infrastructure, observability and safer failure paths."
        >
          <m.ol
            className={styles.workGrid}
            variants={staggerContainer(0.06, 0.03)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {occiboWork.map((item) => (
              <m.li key={item.index} className={styles.workItem} variants={fadeUpItem}>
                <div className={styles.workTop}>
                  <span className={cx(styles.workIndex, 'num')}>{item.index}</span>
                  <span className={styles.workTag}>{item.tag}</span>
                </div>
                <h3 className={styles.workTitle}>{item.title}</h3>
                <p className={styles.workBody}>{item.body}</p>
              </m.li>
            ))}
          </m.ol>
        </CaseSection>

        <CaseSection
          tone="recessed"
          eyebrow="03 · Inside two reliability fixes"
          title="What changed between request and outcome."
          intro="Two contributions show the pattern best: make the slow path smaller, and make the destructive path reversible."
        >
          <div className={styles.flows}>
            <article className={styles.flowPanel} aria-labelledby="occibo-flow-export">
              <p className={styles.flowKicker}>Before → after</p>
              <h3 id="occibo-flow-export" className={styles.flowTitle}>
                Asset export ZIP: ~860 MB → ~150 MB
              </h3>
              <div className={styles.compare}>
                <div className={styles.compareTrack} aria-hidden="true">
                  {reduceMotion ? (
                    <span className={styles.compareFill} style={{ width: '17.5%' }} />
                  ) : (
                    <m.span
                      className={styles.compareFill}
                      initial={{ width: '100%' }}
                      whileInView={{ width: '17.5%' }}
                      viewport={{ once: true, amount: 0.7 }}
                      transition={{ duration: 0.9, ease: [0.2, 0, 0, 1], delay: 0.2 }}
                    />
                  )}
                </div>
                <p className={styles.compareLegend}>
                  <span>Original archive ~860 MB</span>
                  <span className="num">After compression ≈ 150 MB · ≈ 83% smaller</span>
                </p>
              </div>
              <FlowSteps steps={assetCompressionFlow} />
            </article>

            <article className={styles.flowPanel} aria-labelledby="occibo-flow-delete">
              <p className={styles.flowKicker}>Safer failure path</p>
              <h3 id="occibo-flow-delete" className={styles.flowTitle}>
                Deletion that archives and verifies first
              </h3>
              <FlowSteps steps={safeDeletionFlow} />
            </article>
          </div>
        </CaseSection>

        <CaseSection tone="sage" eyebrow={occiboOutcome.eyebrow} title={occiboOutcome.title}>
          <div className={styles.record}>
            <div className={styles.recordLeft}>
              <p className={styles.recordBody}>{occiboOutcome.body}</p>
              <ButtonLink to="/#recognition" variant="primary" iconEnd="arrow-right">
                Open the document library
              </ButtonLink>
            </div>
            <ul className={styles.recordDocs}>
              {occiboOutcome.documents.map((doc) => (
                <li key={doc.href}>
                  <AppLink to={doc.href} className={styles.docLink}>
                    <span className={styles.docIcon} aria-hidden="true">
                      <Icon name="document" size={18} />
                    </span>
                    <span className={styles.docText}>
                      <span className={styles.docLabel}>{doc.label}</span>
                      <span className={styles.docMeta}>{doc.meta}</span>
                    </span>
                    <Icon name="external" size={16} className={styles.docArrow} />
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        </CaseSection>
      </CaseStudyLayout>

      <ContactSection />
    </>
  );
}
