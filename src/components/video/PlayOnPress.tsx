'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Video } from '@/content/videos';

// Only the still is loaded with the page: most visitors pay for their data,
// so a film is fetched when somebody presses play and not before. It is a
// link to the film until then, so it also works without JavaScript.
export default function PlayOnPress({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const src = `/videos/${video.file}.mp4`;
  const still = `/videos/${video.file}.jpg`;
  const shape = video.wide ? 'aspect-video' : 'aspect-[9/16]';
  const frame = `relative block w-full overflow-hidden rounded-xl border border-ink/10 bg-blazer-soft ${shape}`;

  if (playing) {
    return (
      <video
        className={frame}
        src={src}
        poster={still}
        aria-label={video.title}
        controls
        autoPlay
        muted
        playsInline
        // Pressing play took the link away, so the keyboard goes to the film.
        ref={(film) => film?.focus()}
      />
    );
  }

  return (
    <a
      href={src}
      className={`group ${frame}`}
      onClick={(event) => {
        // Opening it in a new tab still does what it says.
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        setPlaying(true);
      }}
    >
      <Image
        src={still}
        alt=""
        fill
        sizes={video.wide ? '(min-width: 1024px) 640px, 100vw' : '288px'}
        className="object-cover"
      />
      <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-blazer px-5 py-3 font-semibold text-white shadow-lg transition-transform group-hover:scale-105 motion-reduce:transition-none">
        <svg viewBox="0 0 12 14" className="h-3.5 w-3" aria-hidden="true">
          <path d="M0 0l12 7-12 7z" fill="currentColor" />
        </svg>
        Play <span className="sr-only">{video.title}, </span>
        <span className="font-normal">{video.seconds} seconds</span>
      </span>
    </a>
  );
}
