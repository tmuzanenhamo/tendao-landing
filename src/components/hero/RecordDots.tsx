'use client';

import { useEffect, useRef } from 'react';

type Connection = { saveData?: boolean };

// The canvas behind the first three sections. What draws on it is fetched
// only once the page can be read and used, and never for somebody who has
// asked their phone to save data.
export default function RecordDots() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const { connection } = navigator as Navigator & { connection?: Connection };
    if (connection?.saveData) return;

    let stop: (() => void) | undefined;
    let left = false;
    const begin = async () => {
      const { drawRecord } = await import('./draw-record');
      if (!left) stop = drawRecord(element);
    };
    // Safari has no requestIdleCallback.
    const idle = 'requestIdleCallback' in window;
    const waiting = idle
      ? window.requestIdleCallback(begin, { timeout: 2500 })
      : window.setTimeout(begin, 600);
    return () => {
      left = true;
      if (idle) window.cancelIdleCallback(waiting as number);
      else window.clearTimeout(waiting as number);
      stop?.();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-[1]"
    />
  );
}
