'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { OptionalLink } from '@/components/ui/OptionalLink';
import { site } from '@/data/portfolio';

export function Header() {
  const [open, setOpen] = useState(false);
  const inCaseStudy = usePathname().startsWith('/work');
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
      <nav id="site-nav" className="site-nav" data-open={open} aria-label="Main">
        <Link className="nav-link" href="/#work" aria-current={inCaseStudy ? 'true' : undefined} onClick={close}>Work</Link>
        <Link className="nav-link" href="/#about" onClick={close}>About</Link>
        <OptionalLink className="nav-link" href={site.resumeUrl}>Resume</OptionalLink>
        <CopyEmailButton email={site.email} />
      </nav>
    </header>
  );
}
