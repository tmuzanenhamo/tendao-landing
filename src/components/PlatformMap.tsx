'use client';

import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import {
  platformMap,
  roles,
  type MapBox,
  type Role,
} from '@/content/platform-map';

// Everything Tendao covers, lit up by who is asking. Boxes are the browser's
// own open-and-close, so all of it can be read with no JavaScript; `short`
// leaves out what each one does.
export default function PlatformMap({ short = false }: { short?: boolean }) {
  const [role, setRole] = useState<Role | null>(null);
  const lit = (box: MapBox) => role === null || box.who.includes(role);
  const count = platformMap.flatMap((group) => group.boxes).filter(lit).length;

  return (
    <div>
      <div
        role="group"
        aria-label="Show what each person uses"
        className="flex flex-wrap items-center gap-2"
      >
        <span className="mr-1 font-semibold">I’m a</span>
        {roles.map((each) => (
          <button
            key={each}
            type="button"
            aria-pressed={role === each}
            onClick={() => setRole(role === each ? null : each)}
            className="min-h-11 rounded-full border border-ink/25 bg-white px-4 font-semibold transition hover:border-blazer active:scale-95 aria-pressed:border-blazer aria-pressed:bg-blazer aria-pressed:text-white"
          >
            {each}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {role && `${count} parts are for: ${role}. `}
      </p>

      <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {platformMap.map((group) => (
          <section
            key={group.group}
            // On a phone the parts that are not theirs are left out: dimmed,
            // they would only push the lit ones off the screen.
            className={group.boxes.some(lit) ? '' : 'hidden sm:block'}
          >
            <h3 className="border-b-2 border-ink/80 pb-2 font-display text-lg font-bold">
              {group.group}
            </h3>
            <ul
              className={
                short
                  ? 'mt-3 flex flex-wrap gap-2 sm:block sm:space-y-2'
                  : 'mt-3 space-y-2'
              }
            >
              {group.boxes.map((box) => {
                const on = lit(box);
                const name = (
                  <>
                    {box.name}
                    {box.optional && (
                      <span aria-hidden className="text-khaki-deep">
                        {' '}
                        *
                      </span>
                    )}
                    {box.optional && (
                      <span className="sr-only">
                        , switched on by the school
                      </span>
                    )}
                    {!on && <span className="sr-only">, not for: {role}</span>}
                  </>
                );
                const look = `rounded-lg border transition duration-300 ${
                  on
                    ? role
                      ? 'border-blazer bg-blazer-soft'
                      : 'border-ink/15 bg-white'
                    : 'hidden border-transparent bg-transparent text-ink-muted sm:block'
                }`;
                return (
                  <li key={box.name} className={look}>
                    {short ? (
                      <p className="px-3 py-2 font-semibold">{name}</p>
                    ) : (
                      <details className="group">
                        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 font-semibold [&::-webkit-details-marker]:hidden">
                          <span>{name}</span>
                          <ChevronDown
                            aria-hidden
                            className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                          />
                        </summary>
                        <div className="px-3 pb-3 text-[15px] text-ink-muted">
                          <p>{box.body}</p>
                          {box.href && (
                            <Link
                              href={box.href}
                              className="mt-1 inline-flex min-h-9 items-center font-semibold text-blazer underline decoration-khaki decoration-2 underline-offset-4"
                            >
                              Read more
                              <span className="sr-only"> about {box.name}</span>
                            </Link>
                          )}
                        </div>
                      </details>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-muted">
        <span aria-hidden className="text-khaki-deep">
          *
        </span>{' '}
        Off until your school switches it on.
      </p>
    </div>
  );
}
