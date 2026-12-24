'use client';

import { useEffect, useRef, useState } from 'react';

const COPIED_FOR = 2000;

/**
 * Copies the email address and confirms it in the button's own label.
 * If the browser blocks copying, the address is shown so it can be copied by hand.
 */
export function CopyEmailButton({ email, label, className }: { email: string; label: string; className: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [announcement, setAnnouncement] = useState('');
  const wrapper = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // The address stays until the visitor clicks elsewhere or presses Escape.
  useEffect(() => {
    if (state !== 'failed') return;
    function onPointerDown(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setState('idle');
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setState('idle');
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [state]);

  async function copy() {
    setAnnouncement(''); // Emptied first, so a second press is announced again.
    try {
      await navigator.clipboard.writeText(email);
      clearTimeout(timer.current); // A new press starts the 2 seconds again.
      setState('copied');
      setAnnouncement('Email copied');
      timer.current = setTimeout(() => {
        setState('idle');
        setAnnouncement('');
      }, COPIED_FOR);
    } catch {
      clearTimeout(timer.current);
      setState('failed');
      setAnnouncement(`Could not copy. The email address is ${email}`);
    }
  }

  return (
    <span ref={wrapper} className="copy-email" data-state={state}>
      <button type="button" className={className} onClick={copy}>
        <span className="copy-label">{label}</span>
        <span className="copy-done" aria-hidden="true">Copied ✓</span>
      </button>
      {state === 'failed' && <span className="copy-fallback">{email}</span>}
      <span role="status" className="visually-hidden">{announcement}</span>
    </span>
  );
}
