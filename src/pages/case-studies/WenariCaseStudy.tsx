import {
  wenariArchitecture,
  wenariDecisions,
  wenariHero,
  wenariLessons,
  wenariProblem,
  wenariScreens,
  wenariStack,
} from '../../content/wenari';
import { getPortfolioProject } from '../../content/portfolio';
import { ArchitectureExplorer } from '../../features/projects/components/ArchitectureExplorer';
import { CaseStudyShell } from '../work/CaseStudyShell';
import {
  DecisionGrid,
  DetailList,
  DetailSection,
  ScreenshotGallery,
  StackList,
} from './CaseStudyParts';

const project = getPortfolioProject('wenari');
const selectedScreens = wenariScreens.filter((screen) =>
  ['home', 'log', 'categories', 'currencies'].includes(screen.id),
);

export function WenariCaseStudy() {
  return (
    <CaseStudyShell
      project={project}
      path="/work/wenari"
      seoTitle="Wenari — a money tracker built solo"
      seoDescription="How Merouane Belmokhtar built Wenari, a money tracker for the web and Google Play, with React Native, Expo, Node.js, Express and PostgreSQL."
      projectRole="Founder and solo full-stack engineer"
      timeline="September 2026 — present"
      lede={wenariHero.lede}
      eyebrow={wenariHero.eyebrow}
      metrics={wenariHero.metrics}
    >
      <DetailSection eyebrow={wenariProblem.eyebrow} title={wenariProblem.title}>
        {wenariProblem.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </DetailSection>

      <DetailSection
        eyebrow={wenariArchitecture.eyebrow}
        title={wenariArchitecture.title}
        layout="stacked"
      >
        <p>{wenariArchitecture.intro}</p>
        <ArchitectureExplorer
          nodes={wenariArchitecture.nodes}
          flowNote={wenariArchitecture.flowNote}
        />
      </DetailSection>

      <DetailSection
        eyebrow="03 · Decisions"
        title="Key decisions and trade-offs"
        layout="stacked"
      >
        <DecisionGrid decisions={wenariDecisions} />
      </DetailSection>

      <DetailSection eyebrow="04 · Product" title="Inside the app" layout="stacked">
        <p>Four screens from the public product artwork.</p>
        <ScreenshotGallery screens={selectedScreens} label="Wenari product screens" />
      </DetailSection>

      <DetailSection eyebrow="05 · Stack & lessons" title="Stack and lessons from shipping">
        <StackList items={wenariStack} label="Wenari stack" />
        <DetailList>
          {wenariLessons.map((lesson) => (
            <li key={lesson.title}>
              <strong>{lesson.title}.</strong> {lesson.body}
            </li>
          ))}
        </DetailList>
      </DetailSection>
    </CaseStudyShell>
  );
}
