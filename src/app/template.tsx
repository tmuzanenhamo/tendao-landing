'use client';

import { useEffect, useState, type ReactNode } from 'react';

let opened = false;

// Moving between pages fades the next one in. The first page of a visit is
// not faded: it is what somebody is waiting for.
export default function Template({ children }: { children: ReactNode }) {
  const [fades] = useState(() => opened);
  useEffect(() => {
    opened = true;
  }, []);
  return <div className={fades ? 'page-in' : undefined}>{children}</div>;
}
