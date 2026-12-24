'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Draws the yellow highlighter behind a key phrase, once, when the reader reaches it. */
export function Highlight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setSeen(true);
    }, { threshold: 0.8, rootMargin: '0px 0px -25% 0px' });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} className="cs-highlight" data-seen={seen}>{children}</span>;
}
