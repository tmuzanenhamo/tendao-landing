# tendao-landing

The public landing page for Tendao, school management for Zimbabwean primary
and secondary schools. Next.js 15 (App Router), Tailwind CSS 3 and TypeScript.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
```

Before pushing:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Before going live

`src/site.config.ts` holds the WhatsApp number and email behind every
"Book a walkthrough" button. Confirm the email address receives mail.

## The address

`site.url` in `src/site.config.ts` is the address search engines are told to
use, in every canonical, the sitemap and shared links. It must match the
domain the site is served on. `next.config.mjs` sends the Vercel address there.

## Where things are

| Path                          | What                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `src/app/page.tsx`            | The page, section by section                                  |
| `src/components/`             | One component per section                                     |
| `src/components/fragments/`   | Pieces of the real app's interface, drawn with its own styles |
| `src/content/pupils.tsx`      | The line-up: each pupil and what Tendao keeps for them        |
| `src/content/platform-map.ts` | Everything Tendao covers, and which roles use each part       |
| `src/content/videos.ts`       | The films of the app. The files are in `public/videos`        |
| `src/components/motion/`      | Things that move once, when scrolled to                       |
| `src/components/hero/`        | The dots that run from the hero to the school day             |
| `public/people/`              | Cut-out photos of pupils, staff and parents                   |
| `public/hero-classroom.jpg`   | The hero photograph                                           |

## Images

The photos are AI-generated: no real pupils, staff or schools appear, and
the uniforms are made up. They came from `generate_pupils.py` and the hero
prompt in the separate `mannequin-generator` project. Backgrounds were
removed locally.

## Motion

Everything is sent finished. `Scene` hides something only if it is still
below the screen, plays it once, and does nothing under reduced motion or
without JavaScript. What moves is a `m-` class, defined in `globals.css`.
The dots are plain canvas, fetched after the page can be used, and stand
still on a slow device. Nothing here may change the layout as it
moves.

## Copy

Every claim on the page describes something the Tendao app does today. Before
adding a feature claim, check it exists on `main` of `tendao-lms`.
