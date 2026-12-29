import type { CSSProperties } from 'react';

/** How long after its scene starts a thing begins to move. */
export const after = (ms: number): CSSProperties =>
  ({ '--d': `${ms}ms` }) as CSSProperties;
