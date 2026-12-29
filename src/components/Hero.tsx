import Image from 'next/image';
import Link from 'next/link';
import { bookHref } from '@/site.config';

const facts = [
  'Works on any phone or computer',
  'Install it like an app',
  'Your school’s own address',
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#ECECEA] pt-24 lg:flex lg:min-h-[46rem] lg:items-center lg:pt-0">
      <div
        data-dots="photo"
        className="absolute inset-y-0 right-0 hidden w-[62%] lg:block"
      >
        <Image
          src="/hero-classroom.jpg"
          alt="A Form 4 pupil in a green blazer works on his assignments in Tendao while a teacher helps two classmates behind him"
          fill
          priority
          sizes="62vw"
          className="object-cover object-[78%_center]"
        />
        {/* The photo's own wall is close to the page's grey, so a short fade
            joins them without a visible edge. */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#ECECEA] to-transparent"
        />
      </div>

      <div className="relative z-[2] mx-auto w-full max-w-page px-4 sm:px-6">
        <div
          data-dots="words"
          className="max-w-[34rem] pb-6 lg:max-w-[30rem] lg:py-28"
        >
          <h1 className="shimmer-once font-display text-[2.35rem] font-extrabold leading-[1.04] tracking-[-0.02em] sm:text-6xl lg:text-[3.5rem]">
            Your whole school day, in one place. Even when the internet drops.
          </h1>
          <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-ink-muted sm:text-xl">
            From ECD to Upper&nbsp;6, Tendao brings marks, fees, attendance and
            homework together. Teachers keep working with no connection, and
            parents follow along from their phone.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href={bookHref} className="btn-primary">
              Book a walkthrough
            </Link>
            <a href="#day" className="btn-quiet px-1 sm:px-4">
              See a school day
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-ink-muted">
            {facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-khaki"
                />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* The photo needs a wide screen. On a phone the ring turns round one of
          the pupils from the line-up instead. */}
      <div
        data-dots="figure"
        className="relative mx-auto flex h-[21rem] items-end justify-center lg:hidden"
      >
        <Image
          src="/people/form-4-girl.webp"
          alt="A Form 4 girl in school uniform"
          width={409}
          height={1300}
          sizes="110px"
          className="h-[19rem] w-auto"
        />
      </div>
    </section>
  );
}
