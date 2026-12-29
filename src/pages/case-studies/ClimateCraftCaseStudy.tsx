import {
  climateCraftBrief,
  climateCraftHero,
  climateCraftStack,
  climateCraftSystems,
  co2Effects,
  co2Loop,
} from '../../content/climatecraft';
import { getPortfolioProject } from '../../content/portfolio';
import { CaseStudyShell } from '../work/CaseStudyShell';
import {
  DetailList,
  DetailSection,
  FlowSteps,
  InfoGrid,
  PullQuote,
  StackList,
} from './CaseStudyParts';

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
      lede={climateCraftHero.lede}
      eyebrow={climateCraftHero.eyebrow}
      metrics={climateCraftHero.metrics}
    >
      <DetailSection eyebrow={climateCraftBrief.eyebrow} title={climateCraftBrief.title}>
        {climateCraftBrief.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <PullQuote quote={climateCraftBrief.quote.text} source={climateCraftBrief.quote.source} />
      </DetailSection>

      <DetailSection
        eyebrow="02 · System"
        title="How CO₂ drives the game world"
        layout="stacked"
      >
        <p>
          Player actions feed potential CO₂, which becomes the global level that shapes weather,
          hazards, terrain and The Hunter.
        </p>
        <FlowSteps steps={co2Loop} label="ClimateCraft CO₂ loop" />
      </DetailSection>

      <DetailSection
        eyebrow="03 · World effects"
        title="What changes in the world"
        layout="stacked"
      >
        <InfoGrid
          items={co2Effects.map((effect) => ({
            id: effect.id,
            title: effect.title,
            detail: effect.detail,
          }))}
        />
      </DetailSection>

      <DetailSection eyebrow={climateCraftSystems.eyebrow} title={climateCraftSystems.title}>
        {climateCraftSystems.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <DetailList>
          {climateCraftSystems.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </DetailList>
        <StackList items={climateCraftStack} label="ClimateCraft stack" />
      </DetailSection>
    </CaseStudyShell>
  );
}
