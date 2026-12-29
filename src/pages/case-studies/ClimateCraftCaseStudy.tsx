import { getPortfolioProject } from '../../content/portfolio';
import { CaseStudyShell } from '../work/CaseStudyShell';
import styles from './CaseStudyDetails.module.css';

const project = getPortfolioProject('climatecraft');

export function ClimateCraftCaseStudy() {
  return (
    <CaseStudyShell
      project={project}
      path="/work/climatecraft"
      seoTitle="ClimateCraft — a Minecraft climate mod"
      seoDescription="A Minecraft mod built solo for Project 2042, with a playable version in two weeks and 400+ organic downloads."
      projectRole="Sole developer · Project 2042"
      timeline="Product Engineer Intern, March–August 2026; Software and Systems Engineer since November 2026"
    >
      <section className={styles.detailSection}>
        <h2>CO₂ drives the game world</h2>
        <p>
          Player actions affect potential CO₂. Over time, that feeds the global level, which changes
          weather, hazards and terrain. Planting trees absorbs carbon; industrial actions add it.
        </p>
      </section>

      <section className={styles.detailSection}>
        <h2>Systems I built</h2>
        <ul>
          <li>A forest canopy mechanic that matters when the air becomes unsafe.</li>
          <li>Sea-level rise, desertification, fires and acid rain.</li>
          <li>The Hunter, a persistent entity that grows more aggressive as CO₂ rises.</li>
        </ul>
      </section>

      <section className={styles.detailSection}>
        <h2>From first playable to maintained release</h2>
        <p>
          I delivered the first playable version within two weeks. The work later expanded to
          requirements, architecture, automated tests and CI/CD releases for Bedrock and Java.
        </p>
        <p>
          The project has more than 400 organic downloads without paid marketing. It was built for
          ReduceCO2Now and is published on CurseForge.
        </p>
        <p>
          I’m now a Software and Systems Engineer at Project 2042, working on requirements,
          automated tests and CI/CD releases for Bedrock and Java.
        </p>
      </section>
    </CaseStudyShell>
  );
}
