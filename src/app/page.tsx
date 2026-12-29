import type { Metadata } from 'next';
import Link from 'next/link';
import Closing from '@/components/Closing';
import Educator from '@/components/Educator';
import GettingStarted from '@/components/GettingStarted';
import RecordDots from '@/components/hero/RecordDots';
import Hero from '@/components/Hero';
import NoSignal from '@/components/NoSignal';
import PlatformMap from '@/components/PlatformMap';
import People from '@/components/People';
import Pricing from '@/components/Pricing';
import Phases from '@/components/Phases';
import PupilLineup from '@/components/PupilLineup';
import SchoolDay from '@/components/SchoolDay';
import SiteHeader from '@/components/SiteHeader';
import StructuredData from '@/components/StructuredData';
import Film from '@/components/video/Film';
import { videos } from '@/content/videos';
import { homeDescription, homeTitle, sharePreview } from '@/lib/page-metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: sharePreview(homeTitle, homeDescription, '/'),
};

export default function Home() {
  return (
    <>
      <StructuredData />
      <SiteHeader overlay />
      <main id="main" className="relative">
        <RecordDots />
        <Hero />

        <section id="pupils" className="scroll-mt-8 py-20 sm:py-28">
          <div className="relative z-[2] mx-auto max-w-page px-4 sm:px-6">
            <h2 className="max-w-[22ch] font-display text-4xl font-bold leading-tight tracking-[-0.01em] sm:text-5xl">
              The four-year-old with a lunch box and the A Level student with a
              file.
            </h2>
            <p className="mb-12 mt-4 max-w-prose text-ink-muted">
              Choose a pupil to see an example from their school day. The names
              and records are made up.
            </p>
            <PupilLineup />
          </div>
        </section>

        <SchoolDay />
        <NoSignal />
        <section id="film" className="scroll-mt-8 py-20 sm:py-28">
          <div className="mx-auto grid max-w-page grid-cols-1 items-center gap-x-16 gap-y-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div>
              <h2 className="text-balance font-display text-4xl font-bold leading-tight tracking-[-0.01em] sm:text-5xl">
                See the real thing in 30 seconds.
              </h2>
              <p className="mt-4 max-w-prose text-ink-muted">
                The register is taken at eight, homework gets its feedback
                before lunch, and a payment recorded in the afternoon is on the
                parent’s phone.
              </p>
            </div>
            <Film video={videos.schoolDay} />
          </div>
        </section>
        <Phases />
        <People />
        <section id="covers" className="scroll-mt-8 py-20 sm:py-28">
          <div className="mx-auto max-w-page px-4 sm:px-6">
            <h2 className="mb-8 max-w-[20ch] font-display text-4xl font-bold leading-tight tracking-[-0.01em] sm:text-5xl">
              Everything it covers. Find your part.
            </h2>
            <PlatformMap short />
            <Link href="/platform#map" className="btn-quiet mt-4 px-0">
              See the whole platform
            </Link>
          </div>
        </section>
        <GettingStarted />
        <Educator />
        <Pricing />
      </main>
      <Closing />
    </>
  );
}
