import { BeyondCodeSection } from '../../features/beyond-code';
import { CapabilitiesSection } from '../../features/capabilities';
import { ContactSection } from '../../features/contact';
import { ExperienceSection } from '../../features/experience';
import { HeroSection } from '../../features/hero';
import { OpenSourceSection } from '../../features/open-source';
import { PhilosophySection } from '../../features/philosophy';
import { SelectedWorkSection } from '../../features/projects';
import { RecognitionSection } from '../../features/recognition';
import { Seo } from '../../lib/seo/Seo';

const title = 'Merouane Belmokhtar — Full-Stack Product Engineer';
const description =
  'Full-Stack Product Engineer in Blida, Algeria. Founder of Wenari on Google Play, production SaaS engineering at IndieKidz Berlin, and open-source compiler work.';

/**
 * The homepage carries the complete professional overview.
 * `#about` wraps philosophy, experience and capabilities so the scroll-spy keeps
 * the About nav item active through that whole chapter.
 */
export default function HomePage() {
  return (
    <>
      <Seo title={title} description={description} path="/" type="profile" />
      <HeroSection />
      <SelectedWorkSection />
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
