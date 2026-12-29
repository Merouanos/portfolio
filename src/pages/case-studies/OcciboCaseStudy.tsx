import {
  assetCompressionFlow,
  occiboContext,
  occiboHero,
  occiboOutcome,
  occiboWork,
  safeDeletionFlow,
} from '../../content/occibo';
import { getPortfolioProject } from '../../content/portfolio';
import { featuredRecommendation, featuredRecommendationSupporting } from '../../content/recommendations';
import { OcciboSizeComparison } from '../../features/projects/components/OcciboSizeComparison';
import { CaseStudyShell } from '../work/CaseStudyShell';
import {
  DetailSection,
  FlowSteps,
  InfoGrid,
  Note,
  PullQuote,
} from './CaseStudyParts';

const project = getPortfolioProject('occibo');
const exportWork = occiboWork.find((item) => item.index === '01');
const deletionWork = occiboWork.find((item) => item.index === '03');
const productionWork = occiboWork.filter((item) =>
  ['02', '04', '05', '06'].includes(item.index),
);

export function OcciboCaseStudy() {
  return (
    <CaseStudyShell
      project={project}
      path="/work/occibo"
      seoTitle="Occibo — smaller book export archives"
      seoDescription="Full-stack work at IndieKidz: smaller asset export archives, verified deletion jobs, account recovery and Grafana monitoring."
      projectRole="Full-Stack Developer Intern · IndieKidz GmbH"
      timeline="11 September–10 December 2026 · part-time, up to 20 h/week"
      lede={occiboHero.lede}
      eyebrow={occiboHero.eyebrow}
      metrics={occiboHero.metrics}
    >
      <DetailSection eyebrow={occiboContext.eyebrow} title={occiboContext.title}>
        {occiboContext.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Note>{occiboContext.productStatusNote}</Note>
      </DetailSection>

      <DetailSection
        eyebrow="02 · Performance"
        title="Asset exports: smaller archives"
        layout="stacked"
      >
        <p>{exportWork?.body}</p>
        <FlowSteps steps={assetCompressionFlow} label="Asset export compression flow" />
        <OcciboSizeComparison />
      </DetailSection>

      <DetailSection eyebrow="03 · Reliability" title="Safer book deletion">
        <p>{deletionWork?.body}</p>
        <FlowSteps steps={safeDeletionFlow} label="Safe book deletion flow" />
      </DetailSection>

      <DetailSection
        eyebrow="04 · Production engineering"
        title="Beyond the happy path"
        layout="stacked"
      >
        <InfoGrid
          columns={2}
          items={productionWork.map((item) => ({
            id: item.index,
            title: item.title,
            detail: item.body,
            meta: item.tag,
          }))}
        />
      </DetailSection>

      <DetailSection eyebrow="05 · The record" title={occiboOutcome.title}>
        <p>{occiboOutcome.body}</p>
        <p>{featuredRecommendationSupporting}</p>
        <PullQuote
          quote={`${featuredRecommendation.quote} ${featuredRecommendation.emphasis}`}
          source={`${featuredRecommendation.author}, ${featuredRecommendation.role}, ${featuredRecommendation.org} · ${featuredRecommendation.date}`}
        />
      </DetailSection>
    </CaseStudyShell>
  );
}
