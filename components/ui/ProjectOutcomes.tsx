'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/data/portfolio';

/** The results under each project. The highlighter draws once, when the list is on screen. */
export function ProjectOutcomes({ outcomes }: { outcomes: Project['outcomes'] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect(); // Stop watching, so it never draws a second time.
      setSeen(true);
    }, { threshold: 0.6, rootMargin: '0px 0px -15% 0px' });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={ref} className="project-outcomes" data-seen={seen}>
      {outcomes.map(({ figure, text }) => (
        <li key={figure}><strong>{figure}</strong> {text}</li>
      ))}
    </ul>
  );
}
