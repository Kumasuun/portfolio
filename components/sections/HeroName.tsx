'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { prefersReducedMotion, resetLetters, stretchLetters } from '@/components/ui/stretchLetters';

/**
 * The large name. A wave runs through it once on load (in globals.css), then the letters
 * stretch towards the pointer anywhere in the hero. Screen readers get the plain name.
 */
export function HeroName({ name }: { name: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = ref.current!;
    const hero = heading.closest<HTMLElement>('.hero')!;
    const letters = heading.querySelectorAll<HTMLElement>('.hero-letter');

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;
      stretchLetters(letters, {
        amount: 0.3,
        reach: 340,
        distance: (box) => Math.hypot(event.clientX - (box.left + box.right) / 2, event.clientY - (box.top + box.bottom) / 2),
      });
    }
    const onLeave = () => resetLetters(letters);

    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const words = name.split(' ');
  return (
    <h1 ref={ref} aria-label={name}>
      {words.map((word, wordIndex) => {
        const before = words.slice(0, wordIndex).join('').length;
        return (
          <span key={word} aria-hidden="true">
            {wordIndex > 0 && ' '}
            <span className="hero-word">
              {[...word].map((letter, index) => (
                <span key={index} className="hero-letter" style={{ '--i': before + index } as CSSProperties}>{letter}</span>
              ))}
            </span>
          </span>
        );
      })}
    </h1>
  );
}
