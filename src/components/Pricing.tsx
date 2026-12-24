import Link from 'next/link';
import { bookHref } from '@/site.config';

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-8 bg-khaki-soft py-20 sm:py-24">
      <div className="mx-auto max-w-page px-4 sm:px-6">
        <div className="max-w-[34rem]">
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
            Pricing that fits your school.
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Every school gets a written quote, based on the pupils you have and
            the features you want. Talk to us and we’ll work out yours.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={bookHref} className="btn-primary">
              Book a walkthrough
            </Link>
            <Link href="/pricing" className="btn-quiet">
              How pricing works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
