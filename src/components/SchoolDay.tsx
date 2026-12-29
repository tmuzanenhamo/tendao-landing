import Link from 'next/link';
import type { ReactNode } from 'react';
import AppPanel, { Chip, Row } from './fragments/AppPanel';
import Count from './motion/Count';
import Scene from './motion/Scene';
import { after } from './motion/timing';

type Beat = {
  time: string;
  who: string;
  title: string;
  body: string;
  shows: ReactNode;
};

const register = [
  { name: 'Chikore, Tafadzwa', present: true },
  { name: 'Dube, Rumbidzai', present: true },
  { name: 'Moyo, Farai', present: false },
  { name: 'Ndlovu, Thandiwe', present: true },
];

const beats: Beat[] = [
  {
    time: '07:30',
    who: 'Class teacher',
    title: 'The register is taken',
    body: 'Mark the class present or absent from a phone or a laptop, even with no signal. The office sees the same register as soon as it is sent.',
    shows: (
      <AppPanel title="Register" meta="Form 1 Blue · Wed 14 Oct">
        {register.map((pupil, index) => (
          <Row
            key={pupil.name}
            label={pupil.name}
            value={
              <span
                className="m-stamp inline-flex"
                style={after(300 + index * 260)}
              >
                <Chip tone={pupil.present ? 'green' : 'amber'}>
                  {pupil.present ? 'Present' : 'Absent'}
                </Chip>
              </span>
            }
          />
        ))}
      </AppPanel>
    ),
  },
  {
    time: '10:00',
    who: 'Pupils',
    title: 'Homework opens on time',
    body: 'Set work in advance with its questions, worksheets and short video clips. Pupils cannot see the questions until the start time.',
    shows: (
      <AppPanel title="Quadratic equations" meta="Opens 10:00">
        <p className="text-gray-600">Form 4 Blue · Mrs Ncube</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <span className="m-pop" style={after(300)}>
            <Chip tone="sky">worked-examples.pdf</Chip>
          </span>
          <span className="m-pop" style={after(480)}>
            <Chip tone="sky">factorising.mp4</Chip>
          </span>
        </div>
        <span
          className="m-pop mt-3 inline-flex rounded-md bg-amber-300 px-3 py-1 font-semibold"
          style={after(800)}
        >
          Hand in
        </span>
      </AppPanel>
    ),
  },
  {
    time: '13:00',
    who: 'Subject teacher',
    title: 'Marks go in once',
    body: 'Teachers enter marks for the groups they teach. Coursework and exams combine into the term mark using the weights your school sets.',
    shows: (
      <AppPanel title="Term marks" meta="Mathematics · Form 4 Blue">
        <div className="grid grid-cols-[1fr_auto_auto_auto] gap-x-4 gap-y-1.5 tabular-nums">
          <span className="text-xs text-gray-500">Pupil</span>
          <span className="text-xs text-gray-500">CA 30%</span>
          <span className="text-xs text-gray-500">Exam 70%</span>
          <span className="text-xs text-gray-500">Term</span>
          <span>Moyo, Tariro</span>
          <span className="m-slide-left" style={after(200)}>
            90
          </span>
          <span className="m-slide-right" style={after(200)}>
            50
          </span>
          <span className="font-semibold">
            <Count to={62} delay={700} />
          </span>
          <span>Banda, Kuda</span>
          <span className="m-slide-left" style={after(400)}>
            72
          </span>
          <span className="m-slide-right" style={after(400)}>
            68
          </span>
          <span className="font-semibold">
            <Count to={69} delay={900} />
          </span>
        </div>
      </AppPanel>
    ),
  },
  {
    time: '15:00',
    who: 'Bursar',
    title: 'Fees are paid and receipted',
    body: 'Record a payment by cash, bank transfer, mobile money or card. The receipt prints at once, and the balance updates for the bursar and the parent.',
    shows: (
      <AppPanel
        title="Receipt RCT-000412"
        meta="14 Oct 2026"
        className="m-print"
      >
        <Row label="Pupil" value="Kudzai Mutasa, Grade 5" />
        <Row label="Method" value="Mobile money" />
        <Row label="Amount" value="$120.00" strong />
        <Row
          label="Balance for Term 3"
          value={<Count from={170} to={50} before="$" end=".00" delay={1100} />}
        />
      </AppPanel>
    ),
  },
  {
    time: '18:00',
    who: 'Parents',
    title: 'Home hears about it',
    body: 'When a teacher marks a piece of work, the parent gets a text by SMS or WhatsApp. They hear when a report card is ready, too. Announcements, each child’s work and the fee statement are waiting in Tendao whenever they look.',
    shows: (
      <div className="font-app text-sm">
        <div className="m-pop max-w-[19rem] rounded-2xl rounded-bl-sm bg-green-50 px-4 py-3 text-gray-800">
          Tariro’s Mathematics homework has been marked. Sign in to Tendao to
          see her mark and her teacher’s feedback.
          <p className="mt-1 text-right text-[11px] text-gray-500">18:02</p>
        </div>
        <p className="mt-2 text-xs text-white/60">Sent by SMS or WhatsApp</p>
      </div>
    ),
  },
];

export default function SchoolDay() {
  return (
    <section
      id="day"
      className="m-open scroll-mt-8 bg-blazer-deep py-20 text-white sm:py-28"
    >
      <div className="relative z-[2] mx-auto grid max-w-page gap-12 px-4 sm:px-6 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-12 lg:self-start">
          <h2 className="font-display text-4xl font-bold leading-tight tracking-[-0.01em] sm:text-5xl">
            One school day, one system.
          </h2>
          <p className="mt-4 text-white/75">
            The register, the homework, the marks and the money all go into the
            same place, so nobody types the same pupil twice.
          </p>
          <p className="mt-4 text-sm text-white/60">
            An example school day. The names and amounts are made up.
          </p>
          <Link
            href="/platform"
            className="mt-6 inline-flex min-h-12 items-center font-semibold text-white underline decoration-khaki decoration-2 underline-offset-[6px] hover:decoration-white"
          >
            See the whole platform
          </Link>
        </div>

        <div data-dots="day" className="m-day relative">
          <span
            aria-hidden
            className="absolute left-0 top-0 h-full w-0.5 bg-khaki/25"
          />
          <span
            aria-hidden
            className="m-day-line absolute left-0 top-0 h-full w-0.5 bg-khaki"
          />
          <ol className="pl-[calc(2rem+2px)] sm:pl-[calc(3rem+2px)]">
            {beats.map((beat) => (
              <Scene
                as="li"
                key={beat.time}
                className="relative grid gap-6 pb-14 last:pb-0 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-10"
              >
                <span
                  aria-hidden
                  className="m-stamp absolute -left-[calc(2rem+7px)] top-3 h-3 w-3 rounded-full border-2 border-khaki bg-khaki sm:-left-[calc(3rem+7px)]"
                />
                <div>
                  <p className="font-display text-3xl font-bold tabular-nums text-khaki">
                    <time>{beat.time}</time>
                  </p>
                  <h3 className="mt-2 text-xl font-bold">{beat.title}</h3>
                  <p className="text-sm font-semibold text-white/60">
                    {beat.who}
                  </p>
                  <p className="mt-3 max-w-prose text-white/80">{beat.body}</p>
                </div>
                <div>{beat.shows}</div>
              </Scene>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
