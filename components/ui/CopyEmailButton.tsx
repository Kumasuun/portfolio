'use client';

import { useEffect, useRef, useState } from 'react';

const COPIED_FOR = 3000;

/** Copies text, with an older method for browsers inside apps such as LinkedIn, where the modern one can be missing. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    const focused = document.activeElement as HTMLElement | null;
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px';
    document.body.append(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    focused?.focus({ preventScroll: true });
    if (!copied) throw error;
  }
}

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
      await copyText(email);
      clearTimeout(timer.current); // A new press starts the 3 seconds again.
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
        <span className="copy-done" aria-hidden="true"><span className="copy-long">Email copied ✓</span><span className="copy-short">Copied ✓</span></span>
      </button>
      {state === 'failed' && <span className="copy-fallback">{email}</span>}
      <span role="status" className="visually-hidden">{announcement}</span>
    </span>
  );
}
