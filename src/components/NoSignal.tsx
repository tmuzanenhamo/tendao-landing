import { Check, X } from 'lucide-react';
import AppPanel, { Chip, Row } from './fragments/AppPanel';
import Scene from './motion/Scene';

const steps = [
  {
    title: 'Take the register',
    body: 'The class list is already on the teacher’s phone. Mark it as usual, bars or no bars.',
  },
  {
    title: 'Save it',
    body: 'Tendao keeps it on the phone and says so, in plain words.',
  },
  {
    title: 'It sends itself',
    body: 'Back in signal, it goes to the office on its own. If somebody else changed that register meanwhile, nothing is overwritten: the teacher is asked.',
  },
];

// Both lists were read off the app: what waits on a device to be sent, and
// what carries the "Needs a connection" button.
const works = [
  'Class registers',
  'Marks and marking',
  'Boarding roll call',
  'Handing in work',
  'Messages and announcements',
  'Flashcards',
  'Reading pages you have opened',
];
const needs = [
  'Recording payments',
  'Publishing report cards',
  'Setting up classes and fees',
  'The AI help',
];

export default function NoSignal() {
  return (
    <section
      id="no-signal"
      className="scroll-mt-8 bg-khaki-soft py-20 sm:py-28"
    >
      <div className="mx-auto max-w-page px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-20">
          <div>
            <h2 className="max-w-[14ch] text-balance font-display text-4xl font-bold leading-tight tracking-[-0.01em] sm:text-6xl">
              No signal? Carry on.
            </h2>
            <ol className="mt-10 space-y-7">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-5">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blazer font-display text-lg font-bold text-white"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <p className="mt-1 max-w-prose text-ink-muted">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* A picture of the three steps beside it, which say it in words. */}
          <Scene>
            <div
              aria-hidden
              className="mx-auto w-full max-w-[21rem] rounded-[2.2rem] border-[10px] border-ink bg-gray-50 p-3 font-app shadow-[0_30px_60px_-30px_rgba(22,36,30,0.55)]"
            >
              <div className="relative flex h-7 items-center justify-between px-2 text-xs font-semibold text-gray-700">
                <span>07:32</span>
                <span className="m-no-signal absolute inset-x-0 text-center text-amber-800 opacity-0">
                  No signal
                </span>
                <span className="flex items-end gap-0.5">
                  {['h-1.5', 'h-2', 'h-2.5', 'h-3'].map((height) => (
                    <span
                      key={height}
                      className={`m-bar w-1 rounded-sm bg-gray-700 ${height}`}
                    />
                  ))}
                </span>
              </div>
              <AppPanel title="Register" meta="Form 1 Blue">
                <Row
                  label="Chikore, Tafadzwa"
                  value={<Chip tone="green">Present</Chip>}
                />
                <Row
                  label="Dube, Rumbidzai"
                  value={<Chip tone="green">Present</Chip>}
                />
                <Row
                  label="Moyo, Farai"
                  value={<Chip tone="amber">Absent</Chip>}
                />
                <p className="mt-3 rounded-md bg-gray-800 py-2 text-center font-semibold text-white">
                  Save
                </p>
              </AppPanel>
              <div className="relative mt-3 h-20">
                <p className="m-sent absolute inset-x-0 top-0 rounded-lg bg-green-50 px-3 py-3 text-sm font-medium text-green-800">
                  Sent to the office. 28 pupils, 1 absent.
                </p>
                <p className="m-waiting absolute inset-x-0 top-0 rounded-lg bg-amber-50 px-3 py-3 text-sm font-medium text-amber-800 opacity-0">
                  No connection. Saved on this device: it will be sent as soon
                  as there is a connection.
                </p>
                <span className="m-flies absolute right-6 top-3 h-6 w-9 rounded border border-gray-300 bg-white opacity-0" />
              </div>
            </div>
          </Scene>
        </div>

        <div className="mt-16 grid gap-10 border-t border-ink/15 pt-10 md:grid-cols-[1.6fr_1fr]">
          <div>
            <h3 className="font-display text-xl font-bold">
              Works with no connection
            </h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {works.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check
                    aria-hidden
                    className="mt-1 h-5 w-5 shrink-0 text-blazer"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold">
              Needs a connection
            </h3>
            <ul className="mt-4 space-y-2 text-ink-muted">
              {needs.map((item) => (
                <li key={item} className="flex gap-3">
                  <X aria-hidden className="mt-1 h-5 w-5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
