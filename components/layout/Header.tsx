'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { OptionalLink } from '@/components/ui/OptionalLink';
import { site } from '@/data/portfolio';

type SectionId = 'work' | 'about';

/** Which section crosses a line 40% down the window. Home page only, and not in the mobile menu. */
function useCurrentSection(enabled: boolean) {
  const [section, setSection] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const wide = window.matchMedia('(min-width: 600px)');
    const inView = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target.id);
        else inView.delete(entry.target.id);
      }
      setSection(inView.has('about') ? 'about' : inView.has('work') ? 'work' : null);
    }, { rootMargin: '-40% 0px -59% 0px' });

    function connect() {
      observer.disconnect();
      inView.clear();
      setSection(null);
      if (wide.matches) document.querySelectorAll('#work, #about').forEach((element) => observer.observe(element));
    }

    connect();
    wide.addEventListener('change', connect);
    return () => {
      observer.disconnect();
      wide.removeEventListener('change', connect);
    };
  }, [enabled]);

  return section;
}

/** Puts the one shared underline beneath the current link. */
function useSlidingUnderline(section: SectionId | null) {
  const nav = useRef<HTMLElement>(null);
  const underline = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const line = underline.current!;
    const link = nav.current!.querySelector<HTMLElement>('[aria-current]');
    if (!section || !link) {
      line.dataset.visible = 'false'; // Fades out where it is.
      return;
    }

    function place(slide: boolean) {
      line.dataset.slide = String(slide);
      // 6px is the link's side padding, so the line is as wide as the word.
      line.style.transform = `translateX(${link!.offsetLeft + 6}px) scaleX(${link!.offsetWidth - 12})`;
    }

    // Slide only from one link to another. Coming out of the hero, it fades in where it belongs.
    place(line.dataset.visible === 'true');
    line.dataset.visible = 'true';

    // Window or text size changes: keep it aligned, without a slide. The first call is only a report of the current size.
    let first = true;
    const observer = new ResizeObserver(() => {
      if (!first) place(false);
      first = false;
    });
    observer.observe(nav.current!);
    return () => observer.disconnect();
  }, [section]);

  return { nav, underline };
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const inCaseStudy = pathname.startsWith('/work');
  const section = useCurrentSection(pathname === '/');
  const { nav, underline } = useSlidingUnderline(section);
  const close = () => setOpen(false);

  return (
    <header className="site-header" data-open={open}>
      <Link className="site-name" href={inCaseStudy ? '/' : '/#top'} onClick={close}>{site.name}</Link>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav ref={nav} id="site-nav" className="site-nav" data-open={open} data-home={pathname === '/'} aria-label="Main">
        <Link className="nav-link" href="/#work" aria-current={inCaseStudy || section === 'work' ? 'true' : undefined} onClick={close}>Work</Link>
        <Link className="nav-link" href="/#about" aria-current={section === 'about' ? 'true' : undefined} onClick={close}>About</Link>
        <OptionalLink className="nav-link" href={site.resumeUrl}>Resume</OptionalLink>
        <CopyEmailButton email={site.email} label="Contact" className="nav-link" />
        <span ref={underline} className="nav-underline" aria-hidden="true" />
      </nav>
    </header>
  );
}
