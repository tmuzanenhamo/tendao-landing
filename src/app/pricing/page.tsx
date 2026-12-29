import Link from 'next/link';
import Block, { Blocks } from '@/components/page/Block';
import Faqs from '@/components/page/Faqs';
import PageShell from '@/components/page/PageShell';
import { pageMetadata } from '@/lib/page-metadata';
import { bookHref } from '@/site.config';

export const metadata = pageMetadata(
  '/pricing',
  'Pricing',
  'Every school gets a written quote. See what the price covers and what to ask about in yours.'
);

export default function PricingPage() {
  return (
    <PageShell>
      <section className="bg-khaki-soft py-16 sm:py-24">
        <div className="mx-auto max-w-page px-4 sm:px-6">
          <div className="max-w-[34rem]">
            <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Pricing around the school you run.
            </h1>
            <p className="mt-4 text-lg text-ink-muted">
              Your price depends on the pupils you have and the features you
              want. Tell us about your school and we’ll write you a quote.
            </p>
            <Link href={bookHref} className="btn-primary mt-8">
              Ask for a quote
            </Link>
          </div>
        </div>
      </section>

      <Blocks>
        <Block title="What the price covers.">
          <p>
            Every part of Tendao for every member of your school: registers,
            homework, marks, report cards, fees and spending, admissions,
            boarding, and parent access.
          </p>
          <p>
            The AI help for teachers and pupils is optional. If you want it,
            your quote will say what it costs and what its limits are.
          </p>
        </Block>

        <Block title="What to ask about in your quote.">
          <ul className="list-disc space-y-2 pl-5">
            <li>Whether you want the AI help, and its usage limits.</li>
            <li>How pupils are counted, and when the invoice is raised.</li>
            <li>Help with setting up and bringing in your roll.</li>
            <li>
              Texts by SMS and WhatsApp, which are off until your school turns
              them on, and what they cost.
            </li>
            <li>What happens when pupils join or leave during a term.</li>
            <li>Support, and how to reach us.</li>
          </ul>
          <p>Your written quote should answer each of these.</p>
        </Block>
      </Blocks>

      <Faqs
        items={[
          {
            question: 'How much does Tendao cost?',
            answer: (
              <p>
                It depends on the size of your school and the features you want,
                so we quote each school in writing.
              </p>
            ),
          },
          {
            question: 'Is the AI extra?',
            answer: (
              <p>
                It is optional, and your quote will show it separately. It stays
                off until your school switches it on.
              </p>
            ),
          },
          {
            question: 'Can we try it first?',
            answer: (
              <p>
                Book a walkthrough and we’ll show you Tendao with example
                records. Ask us then about starting with your school.
              </p>
            ),
          },
        ]}
      />
    </PageShell>
  );
}
