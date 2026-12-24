import type { ReactNode } from 'react';

type Props = { href: string | null; className?: string; children: ReactNode };

/** A link when the address exists, plain text until then, so nothing on the page leads nowhere. */
export function OptionalLink({ href, className, children }: Props) {
  if (!href) return <span className={className}>{children}</span>;
  const newTab = /^https?:|\.pdf$/.test(href); // Other websites and PDFs, so visitors keep the portfolio open.
  return (
    <a className={className} href={href} {...(newTab ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  );
}
