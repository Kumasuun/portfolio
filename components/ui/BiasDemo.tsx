'use client';

import localFont from 'next/font/local';
import { useEffect, useRef } from 'react';
import styles from './BiasDemo.module.css';

// The typeface used inside the product, cut down to the letters this demo needs.
const plex = localFont({ src: '../../app/fonts/IBMPlexSans-Demo-500.woff2', weight: '500', preload: false });

/**
 * A short demo drawn over the laptop image: "dominate" is highlighted, "Lead" is
 * suggested, a cursor clicks Accept, and the word changes.
 * It plays once when the image scrolls into view and again on hover.
 * The movement is all in BiasDemo.module.css; this file only decides when to start it.
 */
export function BiasDemo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const demo = ref.current;
    const card = demo?.closest('.project');
    if (!demo || !card) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    function play() {
      if (reduced.matches || demo!.dataset.state === 'playing') return;
      demo!.dataset.state = 'idle';
      void demo!.offsetWidth; // Makes the browser start the animations from the beginning.
      demo!.dataset.state = 'playing';
    }

    // The new word is the last thing to move, so the demo is over when it settles.
    function onEnd(event: AnimationEvent) {
      if ((event.target as Element).hasAttribute('data-last')) demo!.dataset.state = 'done';
    }

    function onEnter(event: Event) {
      if ((event as PointerEvent).pointerType === 'mouse') play();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      play();
    }, { threshold: 0.6, rootMargin: '0px 0px -15% 0px' });

    observer.observe(demo);
    demo.addEventListener('animationend', onEnd);
    card.addEventListener('pointerenter', onEnter);
    return () => {
      observer.disconnect();
      demo.removeEventListener('animationend', onEnd);
      card.removeEventListener('pointerenter', onEnter);
    };
  }, []);

  return (
    <div ref={ref} className={`${styles.demo} ${plex.className}`} data-state="idle" data-demo aria-hidden="true">
      <span className={styles.highlight} />
      <span className={styles.newWord} data-last>lead</span>
      <span className={styles.resolved}><b>Replaced</b> “dominate” to “lead”</span>
      <div className={styles.popover}>
        <div className={styles.card}>
          <p>Replace with: <span className={styles.chip}>Lead</span></p>
          <p><span className={styles.accept}>Accept</span> <span className={styles.dismiss}>Dismiss</span></p>
        </div>
        <svg className={styles.pointer} viewBox="0 0 16 22" fill="#121212" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M1.5 1.5v15.2l3.9-3.6 2.6 6.4 3-1.3-2.6-6.2h5.4z" />
        </svg>
      </div>
    </div>
  );
}
