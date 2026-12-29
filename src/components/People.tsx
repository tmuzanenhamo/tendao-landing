import Image from 'next/image';
import Link from 'next/link';
import Scene from './motion/Scene';
import { after } from './motion/timing';

type Person = {
  slug: string;
  width: number;
  role: string;
  alt: string;
  points: string[];
  more?: { href: string; label: string };
};

const people: Person[] = [
  {
    slug: 'head',
    width: 378,
    role: 'Heads',
    alt: 'A headmistress in a charcoal suit',
    points: [
      'Ask for any figure about the school in plain words, if the AI is switched on.',
      'Find the pupils who are falling behind, and record what the school did about each one.',
      'Move the whole school up a year in one step, and check it first.',
    ],
  },
  {
    slug: 'bursar',
    width: 418,
    role: 'Bursars',
    alt: 'A bursar in a white shirt and tie holding a receipt book',
    points: [
      'Raise a whole year group’s invoices at once, and print a receipt for every payment.',
      'Bill a sponsor their share and the family the rest.',
      'Record what the school spends, from suppliers to petty cash, against a budget.',
    ],
  },
  {
    slug: 'teacher',
    width: 390,
    role: 'Teachers',
    alt: 'A teacher in a mustard blouse holding an open mark book',
    more: { href: '/for-teachers', label: 'For teachers' },
    points: [
      'Write the term’s scheme of work and tick topics off as you teach them.',
      'Take the register, enter marks and mark homework with no connection.',
      'Set work with attachments and short videos, and let the term mark work itself out.',
    ],
  },
  {
    slug: 'parent',
    width: 418,
    role: 'Parents',
    alt: 'A father in a checked shirt smiling at his phone',
    more: { href: '/for-parents', label: 'For parents' },
    points: [
      'See each child’s work exactly as the child sees it.',
      'Check the fee statement without phoning the office, and get a text when work is marked.',
      'Ask for a boarder’s weekend leave, and hear when they have left and returned.',
    ],
  },
  {
    slug: 'form-4-girl',
    width: 409,
    role: 'Pupils',
    alt: 'A Form 4 girl in school uniform',
    points: [
      'Hand in work from a phone, and see the mark and the feedback.',
      'Revise with flashcards that come back just before they are forgotten.',
      'Plan the weeks before exams, with or without a connection.',
    ],
    more: { href: '/for-pupils', label: 'For pupils' },
  },
];

export default function People() {
  return (
    <section id="people" className="scroll-mt-8 bg-chalk py-20 sm:py-28">
      <div className="mx-auto max-w-page px-4 sm:px-6">
        <h2 className="max-w-[20ch] font-display text-4xl font-bold leading-tight tracking-[-0.01em] sm:text-5xl">
          Each person gets their own view of the school day.
        </h2>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-6">
          {people.map((person, index) => (
            <Scene as="li" key={person.slug}>
              <div className="flex h-72 items-end justify-center border-b-2 border-ink/80 sm:h-80 lg:h-72">
                <Image
                  src={`/people/${person.slug}.webp`}
                  alt={person.alt}
                  width={person.width}
                  height={1300}
                  sizes="(min-width: 640px) 110px, 100px"
                  className="m-rise h-full w-auto"
                  style={after(index * 90)}
                />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">
                {person.role}
              </h3>
              <ul className="mt-3 space-y-2 text-ink-muted">
                {person.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {person.more && (
                <Link href={person.more.href} className="btn-quiet mt-2 px-0">
                  {person.more.label}
                </Link>
              )}
            </Scene>
          ))}
        </ul>
      </div>
    </section>
  );
}
