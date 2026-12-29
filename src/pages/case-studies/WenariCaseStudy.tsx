import { AppLink } from '../../components/ui/Link';
import { getPortfolioProject } from '../../content/portfolio';
import { CaseStudyShell } from '../work/CaseStudyShell';
import styles from './CaseStudyDetails.module.css';

const project = getPortfolioProject('wenari');

export function WenariCaseStudy() {
  return (
    <CaseStudyShell
      project={project}
      path="/work/wenari"
      seoTitle="Wenari — a money tracker built solo"
      seoDescription="How Merouane Belmokhtar built Wenari, a money tracker for the web and Google Play, with React Native, Expo, Node.js, Express and PostgreSQL."
      projectRole="Founder and solo full-stack engineer"
      timeline="September 2026 — present"
    >
      <section className={styles.detailSection}>
        <h2>A ledger for real accounts</h2>
        <p>
          Wenari tracks income, expenses and transfers across multiple accounts and more than 140
          currencies. It also covers partial debt repayments, savings goals, recurring expenses and
          forecasts.
        </p>
      </section>

      <section className={styles.detailSection}>
        <h2>AI entries wait for review</h2>
        <p>
          Text, voice, receipt and bank-statement workflows create an editable suggestion. The
          entry is validated and stays out of the ledger until the user confirms it.
        </p>
      </section>

      <section className={styles.detailSection}>
        <h2>Stack and release</h2>
        <ul>
          <li>React Native, Expo Router and TypeScript for the client.</li>
          <li>Node.js and Express for the API; PostgreSQL through Supabase for the ledger.</li>
          <li>Seven languages: English, Arabic, French, Spanish, Portuguese, German and Afrikaans.</li>
          <li>A 14-day Google Play closed test with 12 testers before public release.</li>
        </ul>
        <p>
          The web app is live, Android is on Google Play, and iOS is in preparation. The documented
          architecture also uses Cloudflare R2 for receipt and statement files.
        </p>
        <p>
          <AppLink to="https://wenari-mobile.vercel.app/">Open the Wenari web app ↗</AppLink>
          {' · '}
          <AppLink to="https://play.google.com/store/apps/details?id=com.wenari.app">
            Google Play listing ↗
          </AppLink>
        </p>
      </section>
    </CaseStudyShell>
  );
}
