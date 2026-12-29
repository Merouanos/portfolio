import { Suspense, lazy } from 'react';
import { HeroSection } from '../../features/hero';
import { SelectedWorkSection } from '../../features/projects';
import { Seo } from '../../lib/seo/Seo';

const title = 'Merouane Belmokhtar — Full-Stack Product Engineer';
const description =
  'Full-Stack Product Engineer in Blida, Algeria. Founder of Wenari (live on the web and Google Play), production SaaS engineering at IndieKidz Berlin, and open-source compiler work.';

/** Below-the-fold chapters load in their own chunk immediately after first paint. */
const BelowFold = lazy(() => import('./BelowFold'));

/**
 * The homepage carries the complete professional overview. Hero + selected work ship
 * in the main bundle; everything below streams in as a small secondary chunk.
 */
export default function HomePage() {
  return (
    <>
      <Seo title={title} description={description} path="/" type="profile" />
      <HeroSection />
      <SelectedWorkSection />
      <Suspense fallback={null}>
        <BelowFold />
      </Suspense>
    </>
  );
}
