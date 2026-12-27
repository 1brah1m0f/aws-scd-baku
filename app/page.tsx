import Hero from '@/components/hero/Hero';
import Schedule from '@/components/schedule/Schedule';
import About from '@/components/sections/About';
import Days from '@/components/sections/Days';
import Faq from '@/components/sections/Faq';
import Last from '@/components/sections/Last';
import Speakers from '@/components/sections/Speakers';
import Sponsors from '@/components/sections/Sponsors';
import Topics from '@/components/sections/Topics';
import Venue from '@/components/sections/Venue';
import ShareSection from '@/components/share/ShareSection';
import { eventJsonLd } from '@/lib/meta';

export default function Page() {
  const data = eventJsonLd();
  return (
    <main id="top">
      {data && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />}
      <Hero />
      <Days />
      <About />
      <Topics />
      <Schedule />
      <Speakers />
      <Sponsors />
      <Venue />
      <Faq />
      <ShareSection />
      <Last />
    </main>
  );
}
