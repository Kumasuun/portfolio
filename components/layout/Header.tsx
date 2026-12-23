'use client';

import { useState } from 'react';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { OptionalLink } from '@/components/ui/OptionalLink';
import { site } from '@/data/portfolio';

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <a className="site-name" href="#top" onClick={close}>{site.name}</a>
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
        <a className="nav-link" href="#work" onClick={close}>Work</a>
        <a className="nav-link" href="#about" onClick={close}>About</a>
        <OptionalLink className="nav-link" href={site.resumeUrl}>Resume</OptionalLink>
        <CopyEmailButton email={site.email} />
      </nav>
    </header>
  );
}
