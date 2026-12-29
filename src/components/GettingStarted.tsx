import Link from 'next/link';
import Scene from './motion/Scene';
import { after } from './motion/timing';

const roll = [
  'Tariro Moyo, 4 Blue',
  'Kudzai Mutasa, 5 Gold',
  'Rudo Chari, ECD B',
];

const steps = [
  {
    title: 'Bring your roll',
    body: 'Add all your pupils and parents at once from a spreadsheet.',
  },
  {
    title: 'Make it yours',
    body: 'Your school gets its own Tendao, with your name on it. Your records stay private to your school.',
  },
  {
    title: 'Set up your year',
    body: 'Add your terms, classes, subjects and grading scales. Changes are kept in an activity log the head can read.',
  },
];

export default function GettingStarted() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-page px-4 sm:px-6">
        <h2 className="max-w-[20ch] font-display text-4xl font-bold leading-tight tracking-[-0.01em] sm:text-5xl">
          Starting is three steps, not a term of data entry.
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <Scene
              as="li"
              key={step.title}
              className="border-t-4 border-blazer pt-5"
            >
              <p className="font-display text-5xl font-extrabold text-blazer/25">
                {index + 1}
              </p>
              <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-ink-muted">{step.body}</p>
              {index === 0 && (
                <ul
                  aria-label="Example rows from a roll"
                  className="mt-5 max-w-[18rem] overflow-hidden rounded-lg border border-gray-200 bg-white font-app text-sm text-gray-800"
                >
                  {roll.map((row, place) => {
                    const [name, room] = row.split(', ');
                    return (
                      <li
                        key={row}
                        className="flex items-center gap-3 border-t border-gray-100 px-3 py-2 first:border-t-0"
                      >
                        <span
                          aria-hidden
                          className="m-stamp flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blazer-soft text-xs font-bold text-blazer"
                          style={after(500 + place * 260)}
                        >
                          {name[0]}
                        </span>
                        <span
                          className="m-slide-left"
                          style={after(place * 260)}
                        >
                          {name}
                        </span>
                        <span className="ml-auto text-xs text-gray-500">
                          {room}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Scene>
          ))}
        </ol>
        <Link href="/getting-started" className="btn-quiet mt-10 px-0">
          What to prepare before you start
        </Link>
      </div>
    </section>
  );
}
