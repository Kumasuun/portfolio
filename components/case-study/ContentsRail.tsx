'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export type ContentsItem = { id: string; label: string; children?: { id: string; label: string }[] };

/**
 * Sticky contents list. It marks the section being read and opens the list of
 * decisions while the reader is in that section. On smaller screens it becomes
 * the "On this page" dropdown.
 */
export function ContentsRail({ items }: { items: ContentsItem[] }) {
  const [current, setCurrent] = useState(items[0].id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = items.flatMap((item) => [item.id, ...(item.children ?? []).map((child) => child.id)]);
    let frame = 0;

    function update() {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let active = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && (atEnd || element.getBoundingClientRect().top <= line)) active = id;
      }
      setCurrent(active);
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update); };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  const link = (id: string, label: string) => (
    <a href={`#${id}`} aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>
      {label}
    </a>
  );

  return (
    <aside className="rail">
      <Link className="rail-back" href="/#work">← All work</Link>
      <button type="button" className="rail-toggle" aria-expanded={open} aria-controls="contents" onClick={() => setOpen(!open)}>
        On this page
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
          <path d="M1 1.5 6 6.5 11 1.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <nav id="contents" className="rail-nav" data-open={open} aria-label="On this page">
        <p className="label">Contents</p>
        <ul>
          {items.map((item) => {
            const inside = current === item.id || item.children?.some((child) => child.id === current);
            return (
              <li key={item.id} data-inside={inside}>
                {link(item.id, item.label)}
                {item.children && (
                  <ul className="rail-sub" data-open={inside}>
                    {item.children.map((child) => <li key={child.id}>{link(child.id, child.label)}</li>)}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
