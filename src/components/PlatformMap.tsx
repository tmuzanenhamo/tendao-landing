'use client';

import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { after } from '@/components/motion/timing';
import {
  platformMap,
  roles,
  type MapBox,
  type Role,
} from '@/content/platform-map';

// Everything Tendao covers, lit up by who is asking. Boxes are the browser's
// own open-and-close, so all of it can be read with no JavaScript. `short`
// packs the closed boxes side by side on a phone, for a page where the map is
// one section of many.
export default function PlatformMap({ short = false }: { short?: boolean }) {
  const [role, setRole] = useState<Role | null>(null);
  // The box under the pointer or the keyboard, whose people light up above.
  const [touched, setTouched] = useState<MapBox | null>(null);
  const lit = (box: MapBox) => role === null || box.who.includes(role);
  const boxes = platformMap.flatMap((group) => group.boxes);
  const count = boxes.filter(lit).length;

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
            className={`min-h-11 rounded-full border px-4 font-semibold transition duration-200 hover:border-blazer active:scale-95 aria-pressed:border-blazer aria-pressed:bg-blazer aria-pressed:text-white ${
              touched?.who.includes(each)
                ? '-translate-y-0.5 border-khaki bg-khaki-soft'
                : 'border-ink/25 bg-white'
            }`}
          >
            {each}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 min-h-6 text-ink-muted">
        {role
          ? `${role}: ${count} of ${boxes.length} parts. Press ${role} again to see them all.`
          : 'Press a card to see what it does.'}
      </p>

      <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {platformMap.map((group) => (
          <section
            key={group.group}
            // What is not theirs is hidden, not dimmed: dimmed, it only pushed
            // their own parts off the screen.
            hidden={!group.boxes.some(lit)}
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
                  </>
                );
                const look = `relative rounded-lg border transition duration-300 has-[details[open]]:w-full ${role ? 'border-blazer bg-blazer-soft hover:-translate-y-0.5 hover:shadow-md' : 'border-ink/15 bg-white hover:-translate-y-0.5 hover:border-blazer hover:shadow-md has-[details[open]]:border-blazer'}`;
                return (
                  <li
                    key={box.name}
                    hidden={!on}
                    className={look}
                    onPointerEnter={(event) =>
                      // A finger has no hover: it would light up and stay lit.
                      event.pointerType === 'mouse' && setTouched(box)
                    }
                    onPointerLeave={() => setTouched(null)}
                    onFocus={() => setTouched(box)}
                    onBlur={() => setTouched(null)}
                  >
                    {on && role && (
                      // Keyed by role, so it plays again for each one chosen.
                      <span
                        key={role}
                        aria-hidden
                        className="map-ripple"
                        style={after(boxes.filter(lit).indexOf(box) * 35)}
                      />
                    )}
                    <details className="map-box group">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 font-semibold [&::-webkit-details-marker]:hidden">
                        <span>{name}</span>
                        <ChevronDown
                          aria-hidden
                          className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <div className="px-3 pb-3 text-[15px] text-ink-muted">
                        <p>{box.body}</p>
                        <p className="mt-2 text-sm">
                          <span className="font-semibold text-ink">
                            Used by:
                          </span>{' '}
                          {box.who.length === roles.length
                            ? 'everybody'
                            : box.who.join(', ')}
                        </p>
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
