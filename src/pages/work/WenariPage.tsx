import { m } from 'motion/react';
import { CaseSection } from '../../components/layout/CaseSection';
import { CaseStudyLayout } from '../../components/layout/CaseStudyLayout';
import { TagList } from '../../components/ui/Tag';
import {
  wenariArchitecture,
  wenariDecisions,
  wenariHero,
  wenariLessons,
  wenariPillars,
  wenariProblem,
  wenariScreens,
  wenariStack,
} from '../../content/wenari';
import { ContactSection } from '../../features/contact';
import { ArchitectureExplorer } from '../../features/projects/components/ArchitectureExplorer';
import { VIEWPORT, fadeUpItem, staggerContainer } from '../../lib/motion/variants';
import { Seo } from '../../lib/seo/Seo';
import { cx } from '../../lib/utils/cx';
import styles from './WenariPage.module.css';

const seoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Wenari',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Android',
  description:
    'AI-powered personal finance app live on the web and Google Play, with multi-account tracking in 140+ currencies, AI text, voice, receipt and bank-statement entry, and 7-language localisation.',
  url: 'https://wenari-mobile.vercel.app/',
  author: {
    '@type': 'Person',
    name: 'Merouane Belmokhtar',
    url: 'https://merouanos.com/',
  },
  installUrl: 'https://play.google.com/store/apps/details?id=com.wenari.app',
  sameAs: [
    'https://wenari-mobile.vercel.app/',
    'https://play.google.com/store/apps/details?id=com.wenari.app',
  ],
};

export default function WenariPage() {
  return (
    <>
      <Seo
        title="Wenari case study — AI personal finance app"
        description="How Merouane Belmokhtar built Wenari solo: an AI-powered money tracker with 140+ currencies, from empty repository to a live web app and Google Play release."
        path="/work/wenari"
        type="article"
        jsonLd={seoJsonLd}
      />

      <CaseStudyLayout
        layout="banner"
        hero={wenariHero}
        next={{
          label: 'Next case study',
          title: 'Occibo Studio',
          meta: 'Full-stack internship · IndieKidz GmbH · Berlin, remote',
          href: '/work/occibo',
        }}
      >
        <CaseSection eyebrow={wenariProblem.eyebrow} title={wenariProblem.title}>
          <div className={styles.problemGrid}>
            <div className={styles.problemText}>
              {wenariProblem.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={index === 0 ? styles.problemLead : styles.problemBody}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className={styles.problemNote} aria-label="The brief">
              <p className={styles.problemNoteLabel}>The brief to myself</p>
              <p className={styles.problemNoteText}>
                Make the daily question — “where is my money going, and can I spend this?” —
                answerable in seconds, on a phone, without a spreadsheet.
              </p>
            </aside>
          </div>
        </CaseSection>

        <CaseSection
          eyebrow="02 · What I built"
          title="Four jobs the product has to do well."
          intro="Product, UX, mobile, API, data and infrastructure — designed and built end to end by one person."
        >
          <m.ul
            className={styles.pillars}
            variants={staggerContainer(0.07, 0.03)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {wenariPillars.map((pillar) => (
              <m.li key={pillar.id} className={styles.pillar} variants={fadeUpItem}>
                <div className={styles.pillarHead}>
                  <span className={styles.pillarIndex} aria-hidden="true">
                    {pillar.index}
                  </span>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                </div>
                <p className={styles.pillarBody}>{pillar.body}</p>
              </m.li>
            ))}
          </m.ul>
        </CaseSection>

        <CaseSection
          eyebrow={wenariArchitecture.eyebrow}
          title={wenariArchitecture.title}
          intro={wenariArchitecture.intro}
        >
          <ArchitectureExplorer
            nodes={wenariArchitecture.nodes}
            flowNote={wenariArchitecture.flowNote}
          />
        </CaseSection>

        <CaseSection
          eyebrow="04 · Product decisions"
          title="Judgement calls that shaped the product."
          intro="Shipping a consumer product is mostly deciding where trust has to live — and what not to automate."
        >
          <ol className={styles.decisions}>
            {wenariDecisions.map((decision) => (
              <li key={decision.index} className={styles.decision}>
                <div className={styles.decisionHead}>
                  <span className={cx(styles.decisionIndex, 'num')}>{decision.index}</span>
                  <h3 className={styles.decisionTitle}>{decision.title}</h3>
                </div>
                <dl className={styles.decisionRows}>
                  <div className={styles.decisionRow}>
                    <dt>Problem</dt>
                    <dd>{decision.problem}</dd>
                  </div>
                  <div className={styles.decisionRow}>
                    <dt>Decision</dt>
                    <dd>{decision.decision}</dd>
                  </div>
                  <div className={cx(styles.decisionRow, styles.decisionRowOutcome)}>
                    <dt>Outcome</dt>
                    <dd>{decision.outcome}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection
          tone="recessed"
          eyebrow="05 · Product screens"
          title="A calm surface over a serious ledger."
          intro="Real screens from the public store artwork — the flows a new user meets on day one."
        >
          <ul className={styles.screens}>
            {wenariScreens.map((screen) => (
              <li key={screen.id}>
                <figure className={styles.screen}>
                  <div className={styles.screenMedia}>
                    <img
                      src={screen.src}
                      width={screen.width}
                      height={screen.height}
                      alt={`Wenari app screen: ${screen.title}. ${screen.caption}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption>
                    <p className={styles.screenTitle}>{screen.title}</p>
                    <p className={styles.screenCaption}>{screen.caption}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection
          eyebrow="06 · What shipping taught me"
          title="From an empty repository to a maintained product."
        >
          <ul className={styles.lessons}>
            {wenariLessons.map((lesson) => (
              <li key={lesson.title} className={styles.lesson}>
                <h3 className={styles.lessonTitle}>{lesson.title}</h3>
                <p className={styles.lessonBody}>{lesson.body}</p>
              </li>
            ))}
          </ul>

          <div className={styles.stackBlock}>
            <div>
              <p className={styles.stackLabel}>Stack</p>
              <p className={styles.stackNote}>
                Android released on Google Play; iOS in preparation.
              </p>
            </div>
            <TagList items={wenariStack} label="Wenari technology stack" />
          </div>
        </CaseSection>
      </CaseStudyLayout>

      <ContactSection />
    </>
  );
}
