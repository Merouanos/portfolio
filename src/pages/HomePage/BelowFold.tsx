import { BeyondCodeSection } from '../../features/beyond-code';
import { CapabilitiesSection } from '../../features/capabilities';
import { ContactSection } from '../../features/contact';
import { ExperienceSection } from '../../features/experience';
import { OpenSourceSection } from '../../features/open-source';
import { PhilosophySection } from '../../features/philosophy';
import { RecognitionSection } from '../../features/recognition';

/**
 * Below-the-fold homepage chapters. Loaded as a separate chunk right after the first
 * paint so the hero + selected work stay fast without ever blocking content.
 * `#about` wraps philosophy, experience and capabilities so the scroll-spy keeps the
 * About nav item active through that whole chapter.
 */
export default function BelowFold() {
  return (
    <>
      <OpenSourceSection />
      <div id="about">
        <PhilosophySection />
        <ExperienceSection />
        <CapabilitiesSection />
      </div>
      <BeyondCodeSection />
      <RecognitionSection />
      <ContactSection />
    </>
  );
}
