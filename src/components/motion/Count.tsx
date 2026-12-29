import type { CSSProperties } from 'react';

// A figure that counts to its value when its scene plays. The real figure is
// always the text; the counting is drawn over it by CSS and then removed, so
// a screen reader hears the value once.
export default function Count({
  from = 0,
  to,
  before = '',
  end = '',
  delay = 0,
}: {
  from?: number;
  to: number;
  before?: string;
  /** What follows the whole number, such as ".00". */
  end?: string;
  delay?: number;
}) {
  return (
    <span
      className="m-count"
      style={
        {
          '--from': from,
          '--to': to,
          '--before': JSON.stringify(before),
          '--end': JSON.stringify(end),
          '--d': `${delay}ms`,
        } as CSSProperties
      }
    >
      {before}
      {to}
      {end}
    </span>
  );
}
