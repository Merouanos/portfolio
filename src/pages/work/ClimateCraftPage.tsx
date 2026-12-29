import { CaseSection } from '../../components/layout/CaseSection';
import { CaseStudyLayout } from '../../components/layout/CaseStudyLayout';
import { Icon } from '../../components/ui/Icon';
import { TagList } from '../../components/ui/Tag';
import {
  climateCraftBrief,
  climateCraftHero,
  climateCraftStack,
  climateCraftSystems,
  co2Effects,
  co2Loop,
} from '../../content/climatecraft';
import { ContactSection } from '../../features/contact';
import { Seo } from '../../lib/seo/Seo';
import { cx } from '../../lib/utils/cx';
import styles from './ClimateCraftPage.module.css';

const seoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'ClimateCraft — a Minecraft climate simulation case study',
  description:
    'ClimateCraft, a Minecraft survival mod that turns a live CO₂ system into gameplay: first playable in two weeks, 400+ organic downloads, automated tests and CI/CD releases.',
  author: {
    '@type': 'Person',
    name: 'Merouane Belmokhtar',
    url: 'https://merouanos.com/',
  },
  publisher: {
    '@type': 'Person',
    name: 'Merouane Belmokhtar',
  },
  mainEntityOfPage: 'https://merouanos.com/work/climatecraft',
  datePublished: '2026-12-29',
};

export default function ClimateCraftPage() {
  return (
    <>
      <Seo
        title="ClimateCraft case study — climate simulation mod"
        description="How ClimateCraft turned a live CO₂ system into Minecraft gameplay: first playable in two weeks, 400+ organic downloads, with tests and CI/CD releases."
        path="/work/climatecraft"
        type="article"
        jsonLd={seoJsonLd}
      />

      <CaseStudyLayout
        layout="split"
        hero={climateCraftHero}
        next={{
          label: 'Next case study',
          title: 'Yak compiler contributions',
          meta: 'Open source · Rust & SWC · galaxuslabs/yak',
          href: '/open-source/yak',
        }}
      >
        <CaseSection eyebrow={climateCraftBrief.eyebrow} title={climateCraftBrief.title}>
          <div className={styles.briefGrid}>
            <div className={styles.briefText}>
              {climateCraftBrief.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={index === 0 ? styles.briefLead : styles.briefBody}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className={styles.roleCard} aria-label="Role progression on ClimateCraft">
              <p className={styles.roleLabel}>Role progression</p>
              <ol className={styles.roleSteps}>
                <li className={styles.roleStep}>
                  <p className={cx(styles.rolePeriod, 'num')}>Mar 2026 — Aug 2026</p>
                  <p className={styles.roleTitle}>Product Engineer Intern</p>
                  <p className={styles.roleOrg}>Project 2042 · Remote</p>
                </li>
                <li className={styles.roleStep}>
                  <p className={cx(styles.rolePeriod, 'num')}>Nov 2026 — Present</p>
                  <p className={styles.roleTitle}>Software and Systems Engineer</p>
                  <p className={styles.roleOrg}>Project 2042 · Remote</p>
                </li>
              </ol>
              <p className={styles.roleMission}>
                Sole developer of ClimateCraft — built for ReduceCO2Now, published on CurseForge.
              </p>
            </aside>
          </div>
        </CaseSection>

        <CaseSection
          eyebrow="02 · How the simulation works"
          title="Two CO₂ pools, one world that reacts."
          intro="The core design choice is a delay between what players do and what the world does back. Actions build potential CO₂; the global level — and everything it drives — follows."
        >
          <div className={styles.loopWrap}>
            <p className={styles.miniLabel}>The loop</p>
            <ol className={styles.loop}>
              {co2Loop.map((step, index) => (
                <li key={step.index} className={styles.loopStep}>
                  <span className={cx(styles.loopIndex, 'num')}>{step.index}</span>
                  <h3 className={styles.loopStepLabel}>{step.label}</h3>
                  <p className={styles.loopDetail}>{step.detail}</p>
                  {index < co2Loop.length - 1 && (
                    <span className={styles.loopArrow} aria-hidden="true">
                      <Icon name="arrow-right" size={16} />
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <p className={styles.hudNote}>
            <Icon name="layers" size={16} className={styles.hudIcon} />
            <span>
              A live HUD shows CO₂ levels, temperature direction and overall impact while players
              build, mine and survive.
            </span>
          </p>

          <p className={cx(styles.miniLabel, styles.effectsLabel)}>What the world does back</p>
          <ul className={styles.effects}>
            {co2Effects.map((effect) => (
              <li key={effect.id} className={styles.effect}>
                <h3 className={styles.effectTitle}>{effect.title}</h3>
                <p className={styles.effectDetail}>{effect.detail}</p>
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection tone="sage" eyebrow="03 · Why it matters" title="Make the system felt, not just explained.">
          <div className={styles.whyGrid}>
            <blockquote className={styles.whyQuote}>
              <p className={styles.whyQuoteText}>
                “{climateCraftBrief.quote.text}”
              </p>
              <footer className={styles.whySource}>{climateCraftBrief.quote.source}</footer>
            </blockquote>
            <p className={styles.whyBody}>
              ClimateCraft treats the atmosphere as a system players live inside: the feedback is
              delayed, the consequences compound, and the environment stops being scenery. It is
              also the project that taught me how much product work sits around a game loop —
              onboarding, balance, store packaging and a release cadence players can rely on.
            </p>
          </div>
        </CaseSection>

        <CaseSection
          eyebrow={climateCraftSystems.eyebrow}
          title={climateCraftSystems.title}
          intro={climateCraftSystems.paragraphs.at(0)}
        >
          <div className={styles.systemsGrid}>
            <p className={styles.systemsBody}>
              The first playable version proved the loop. The work since has focused on making the
              codebase and release process as dependable as the simulation itself.
            </p>
            <ul className={styles.systemsList}>
              {climateCraftSystems.points.map((point) => (
                <li key={point} className={styles.systemsItem}>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.systemsStack}>
            <span className={styles.systemsStackLabel}>Stack &amp; practice</span>
            <TagList items={climateCraftStack} label="ClimateCraft stack and practices" />
          </div>
        </CaseSection>
      </CaseStudyLayout>

      <ContactSection />
    </>
  );
}
