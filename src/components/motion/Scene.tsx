'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

type Motion = 'done' | 'wait' | 'play';

// Something that moves once, when it is first scrolled to. The server sends
// it finished, so with no JavaScript, with reduced motion, or for whatever
// is already on screen as the page opens, nothing is ever hidden. What moves
// is said in globals.css, by the `m-` classes of the things inside.
export default function Scene({
  as: Tag = 'div',
  className,
  style,
  children,
}: {
  as?: 'div' | 'li' | 'section' | 'article' | 'figure';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [motion, setMotion] = useState<Motion>('done');
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setMotion('wait');
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Jumped past, by a link or the End key: finished, not waiting.
        const passed = entry.boundingClientRect.bottom < 0;
        if (!entry.isIntersecting && !passed) return;
        setMotion(passed ? 'done' : 'play');
        observer.disconnect();
      },
      { rootMargin: '0px 0px -18% 0px' }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={(element: HTMLElement | null) => {
        root.current = element;
      }}
      data-motion={motion}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
}
