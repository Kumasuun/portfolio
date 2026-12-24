'use client';

import dynamic from 'next/dynamic';
import { useSyncExternalStore } from 'react';

// A separate file, so phones and visitors who reduce motion never download it.
const HandCursor = dynamic(() => import('./HandCursor').then((file) => file.HandCursor), { ssr: false });

const QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** Loads the hand only for a mouse or trackpad, and only if motion is welcome. */
export function HandCursorLoader() {
  const allowed = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  return allowed ? <HandCursor /> : null;
}
