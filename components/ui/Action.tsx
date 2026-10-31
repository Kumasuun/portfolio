import type { ReactNode } from 'react';
export function Action({href, children, className = '', pendingLabel = 'Destination pending'}: {href: string | null; children: ReactNode; className?: string; pendingLabel?: string}) {
  return href ? <a className={className} href={href}>{children}</a> : <button type="button" className={className} disabled title={pendingLabel}>{children}<span className="sr-only"> — {pendingLabel}</span></button>;
}
