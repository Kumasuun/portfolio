'use client';

import { useEffect, useState } from 'react';

/** Copies the email address and confirms it. Opens a new email if the browser blocks copying. */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <span className="copy-email">
      <button type="button" className="nav-link" onClick={copy}>Contact</button>
      <span role="status">{copied && <span className="toast">Email copied</span>}</span>
    </span>
  );
}
