'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export type OutcomeNumberProps = {
  /** Leave out when there is nothing to compare with. */
  before?: string;
  after: string;
  motion: 'drop' | 'sink' | 'jump' | 'nudge' | 'settle';
  /** For the row of figures at the top of a page, which have their own size. */
  metric?: boolean;
  /** The caption under the number. */
  children: ReactNode;
};

const EASE_OUT = 'cubic-bezier(.2, .7, .3, 1)';
const FALL = 'cubic-bezier(.5, 0, .85, .5)';

// How each number arrives. 1em is the height of the number. `start` and `duration`
// are in milliseconds, and `lands` is the point in the movement where it hits the ground.
const MOTIONS: Record<OutcomeNumberProps['motion'], {
  start: number; duration: number; stagger?: number; lands?: number; frames: Keyframe[];
}> = {
  drop: {
    start: 640, duration: 900, lands: 0.38,
    frames: [
      { offset: 0, transform: 'translateY(-1.9em) scale(.86, 1.3)', easing: FALL },
      { offset: 0.38, transform: 'translateY(0) scale(.86, 1.3)', easing: EASE_OUT },
      { offset: 0.48, transform: 'translateY(0) scale(1.3, .62)', easing: EASE_OUT },
      { offset: 0.66, transform: 'translateY(-.28em) scale(.97, 1.05)', easing: FALL },
      { offset: 0.82, transform: 'translateY(0) scale(1.08, .9)', easing: EASE_OUT },
      { offset: 1, transform: 'translateY(0) scale(1, 1)' },
    ],
  },
  sink: {
    start: 640, duration: 900, lands: 0.44,
    frames: [
      { offset: 0, transform: 'scale(.9, 2.14)', easing: FALL },
      { offset: 0.44, transform: 'scale(1.12, .66)', easing: EASE_OUT },
      { offset: 0.72, transform: 'scale(.97, 1.08)', easing: 'ease-in-out' },
      { offset: 1, transform: 'scale(1, 1)' },
    ],
  },
  jump: {
    // Three digits, 110ms apart, still finish inside 1.6 seconds from here.
    start: 600, duration: 760, stagger: 110, lands: 0.6,
    frames: [
      { offset: 0, transform: 'translateY(1em) scale(.9, 1.2)', easing: EASE_OUT },
      { offset: 0.36, transform: 'translateY(-.55em) scale(.96, 1.08)', easing: FALL },
      { offset: 0.6, transform: 'translateY(0) scale(1.18, .76)', easing: EASE_OUT },
      { offset: 0.8, transform: 'translateY(0) scale(.98, 1.05)', easing: 'ease-in-out' },
      { offset: 1, transform: 'translateY(0) scale(1, 1)' },
    ],
  },
  nudge: {
    // A short drop with a small squash: easy to see, but calmer than `drop`, for modest results.
    start: 700, duration: 700,
    frames: [
      { offset: 0, transform: 'translateY(-.75em) scale(.96, 1.08)', easing: FALL },
      { offset: 0.45, transform: 'translateY(0) scale(1.12, .82)', easing: EASE_OUT },
      { offset: 0.75, transform: 'translateY(0) scale(.98, 1.04)', easing: 'ease-in-out' },
      { offset: 1, transform: 'translateY(0) scale(1, 1)' },
    ],
  },
  settle: {
    start: 0, duration: 760, stagger: 130, lands: 0.6,
    frames: [
      { offset: 0, transform: 'translateY(.9em) scale(.9, 1.25)', easing: EASE_OUT },
      { offset: 0.36, transform: 'translateY(-.4em) scale(.96, 1.08)', easing: FALL },
      { offset: 0.6, transform: 'translateY(0) scale(1.15, .78)', easing: EASE_OUT },
      { offset: 0.8, transform: 'translateY(0) scale(.98, 1.04)', easing: 'ease-in-out' },
      { offset: 1, transform: 'translateY(0) scale(1, 1)' },
    ],
  },
};

/**
 * A result that animates when it is well into view, e.g. 15% → 0%, and again when pointed at.
 * The page is sent with the finished number, so it reads correctly without JavaScript,
 * in print, and with reduced motion. The animation only plays on top of it.
 */
export function OutcomeNumber({ before, after, motion, metric, children }: OutcomeNumberProps) {
  const number = useRef<HTMLParagraphElement>(null);
  const caption = useRef<HTMLParagraphElement>(null);
  const byDigit = motion === 'jump' || motion === 'settle';

  useEffect(() => {
    const value = number.current;
    if (!value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { start, duration, stagger = 0, lands, frames } = MOTIONS[motion];
    const animations: Animation[] = [];

    // Everything starts paused on its first frame. 'backwards' holds that frame during
    // the delay, and lets go at the end so the normal page styles take over.
    function add(element: Element | null, keyframes: Keyframe[], length: number, delay = 0) {
      if (!element) return;
      const animation = element.animate(keyframes, { duration: length, delay, fill: 'backwards' });
      animation.pause();
      animations.push(animation);
    }

    // Opening: the before number is set at 60% size, so 1.667 shows it at full size.
    const ink = getComputedStyle(value).color;
    const full = 1 / 0.6;
    add(value.querySelector('.outcome-before'), [
      { offset: 0, transform: `scale(${full})`, color: ink },
      { offset: 350 / 850, transform: `scale(${full})`, color: ink, easing: 'ease-out' },
      { offset: 480 / 850, transform: `scale(${full * 1.08}, ${full * 0.81})`, color: ink, easing: 'cubic-bezier(.3, 0, .2, 1)' },
      { offset: 1, transform: 'scale(1)' },
    ], 850);
    add(value.querySelector('.outcome-arrow'), [{ opacity: 0 }, { opacity: 1 }], 250, 600);

    const parts = value.querySelectorAll('.outcome-part');
    parts.forEach((part, index) => {
      const delay = start + index * stagger;
      add(part, frames, duration, delay);
      add(part, [{ opacity: 0 }, { opacity: 1 }], 120, delay);
    });

    // The caption dips as the number lands (the last digit, when there are several).
    if (lands !== undefined) {
      add(caption.current, [
        { transform: 'translateY(0)', easing: 'ease-out' },
        { offset: 0.35, transform: 'translateY(7px)', easing: 'ease-in-out' },
        { transform: 'translateY(0)' },
      ], 260, start + (parts.length - 1) * stagger + duration * lands);
    }

    let timer: ReturnType<typeof setTimeout>;
    const play = () => {
      stopWatching();
      animations.forEach((animation) => animation.play());
    };
    // Play once the number is clear of the bottom quarter of the screen...
    const reached = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !metric) play();
    }, { threshold: 0.8, rootMargin: '0px 0px -25% 0px' });
    // ...or after a moment, if the reader stops with it lower down. Figures at the top
    // of the page are on screen straight away, so they only wait for the page to fade in.
    const visible = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (entry.isIntersecting) timer = setTimeout(play, metric ? 350 : 1200);
    }, { threshold: 0.8 });
    function stopWatching() {
      clearTimeout(timer);
      reached.disconnect();
      visible.disconnect();
    }
    reached.observe(value);
    visible.observe(value);

    // Pointing at the result plays it again.
    const result = value.parentElement!;
    const replay = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && animations.every((animation) => animation.playState === 'finished')) {
        animations.forEach((animation) => animation.play());
      }
    };
    result.addEventListener('pointerenter', replay);

    // Print the finished number, even if the reader never scrolled to it.
    const finish = () => animations.forEach((animation) => animation.finish());
    window.addEventListener('beforeprint', finish);

    return () => {
      stopWatching();
      result.removeEventListener('pointerenter', replay);
      window.removeEventListener('beforeprint', finish);
      animations.forEach((animation) => animation.cancel());
    };
  }, [motion, before, after, metric]);

  return (
    <div className="outcome-number">
      <p ref={number} className={metric ? 'cs-metric-value' : 'cs-outcome-value'}>
        <span className="visually-hidden">{before ? `${before} to ${after}` : after}</span>
        <span aria-hidden="true">
          {before && <><span className="outcome-before">{before}</span><span className="outcome-arrow">→</span></>}
          {(byDigit ? [...after] : [after]).map((part, index) => <span key={index} className="outcome-part">{part}</span>)}
        </span>
      </p>
      <p ref={caption} className={metric ? 'cs-small' : 'cs-outcome-text'}>{children}</p>
    </div>
  );
}
