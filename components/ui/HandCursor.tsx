'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const MAX_TILT = 30; // degrees
const TILT_PER_SPEED = 14; // degrees for each pixel per millisecond of sideways speed
const PRESSED = 0.72; // height while the button is down
const LABEL_OFFSET = 118; // from the fingertip to a label on its right, clear of the hand

// Places where the normal pointer is more useful: text fields, and videos with their own controls.
const NORMAL_POINTER = 'input, textarea, select, [contenteditable], video, iframe';

// The hand means "you can click this", so it only appears over these.
const CLICKABLE = 'a, button, [role="tab"], summary';

type Look = { shape: 'arrow' | 'hand'; size: number; label?: string };
type Spring = { value: number; speed: number };

/** Moves a value towards its target, with a little bounce. Returns true once it has settled. */
function step(spring: Spring, target: number, stiffness: number, damping: number, seconds: number, precision: number) {
  spring.speed += ((target - spring.value) * stiffness - spring.speed * damping) * seconds;
  spring.value += spring.speed * seconds;
  if (Math.abs(target - spring.value) > precision || Math.abs(spring.speed) > precision * 10) return false;
  spring.value = target;
  spring.speed = 0;
  return true;
}

function contains(box: DOMRect, x: number, y: number) {
  return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
}

/** True when the pointer is over the words themselves, not the empty space beside them. */
function isOverText(element: Element, x: number, y: number) {
  const range = document.createRange();
  range.selectNodeContents(element);
  return contains(range.getBoundingClientRect(), x, y);
}

/** What the cursor should look like over this element. `null` means show the normal pointer. */
function lookFor(element: Element | null, x: number, y: number): Look | null {
  if (!element || element.closest(NORMAL_POINTER)) return null;
  if (element.closest('.copy-email button')) return { shape: 'hand', size: 1.15, label: 'Get in touch' };

  // An invisible link covers the whole card, so look at what is underneath it: the hand
  // is for the image and the "View case study" line, and the arrow is for reading the text.
  const project = element.closest('.project');
  const link = project?.querySelector('a.project-link');
  if (project && link) {
    const image = project.querySelector('.project-thumb')!;
    if (contains(image.getBoundingClientRect(), x, y)) {
      // Stay small and unlabelled while the thumbnail demo plays, so the hand does not hide it.
      if (image.querySelector('[data-demo][data-state="playing"]')) return { shape: 'hand', size: 0.45 };
      return { shape: 'hand', size: 1.15, label: 'View case study ↗' };
    }
    if (contains(link.getBoundingClientRect(), x, y)) return { shape: 'hand', size: 1.15, label: 'View case study ↗' };
    const reading = [...project.querySelectorAll('p')].some((text) => isOverText(text, x, y));
    return { shape: 'arrow', size: reading ? 0.45 : 1 };
  }

  if (element.closest(CLICKABLE)) return { shape: 'hand', size: 1 };
  const name = element.closest('.hero h1');
  if (name && isOverText(name, x, y)) return { shape: 'arrow', size: 1.45 };
  const paragraph = element.closest('p');
  if (paragraph && isOverText(paragraph, x, y)) return { shape: 'arrow', size: 0.45 };
  return { shape: 'arrow', size: 1 };
}

/**
 * A cartoon arrow, which becomes a pointing hand over things you can click. Its tip is moved directly by each
 * pointer event, so it never trails behind. Only tilt, size and squash are animated, in one
 * loop that stops when they settle.
 */
export function HandCursor() {
  const root = useRef<HTMLDivElement>(null);
  const drawing = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const burst = useRef<SVGSVGElement>(null);
  const refresh = useRef<() => void>(undefined);
  const pathname = usePathname();

  useEffect(() => {
    const page = document.documentElement;
    const pointer = { x: 0, y: 0 };
    const tilt: Spring = { value: 0, speed: 0 };
    const size: Spring = { value: 1, speed: 0 };
    const height: Spring = { value: 1, speed: 0 };
    let look: Look = { shape: 'arrow', size: 1 };
    let shown = false;
    let pressed = false;
    let travelled = 0; // sideways pixels since the last frame
    let sideways = 0; // smoothed speed
    let frame = 0;
    let last = 0;

    function draw(now: number) {
      const elapsed = Math.min(Math.max(now - last, 1), 32);
      last = now;
      sideways += (travelled / elapsed - sideways) * 0.35;
      travelled = 0;
      if (Math.abs(sideways) < 0.01) sideways = 0;

      const seconds = elapsed / 1000;
      const target = Math.max(-MAX_TILT, Math.min(MAX_TILT, sideways * TILT_PER_SPEED));
      const tiltSettled = step(tilt, target, 260, 15, seconds, 0.05);
      const sizeSettled = step(size, look.size, 420, 34, seconds, 0.002);
      const heightSettled = step(height, pressed ? PRESSED : 1, 520, 22, seconds, 0.002);
      tilt.value = Math.max(-MAX_TILT, Math.min(MAX_TILT, tilt.value));

      drawing.current!.style.transform = `rotate(${tilt.value}deg) scale(${size.value}, ${size.value * height.value})`;
      frame = tiltSettled && sizeSettled && heightSettled && sideways === 0 ? 0 : requestAnimationFrame(draw);
    }

    function start() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    }

    // The system pointer is hidden by a CSS rule that needs data-hand, so it is
    // only ever hidden while the hand is really on screen.
    function hide() {
      if (!shown) return;
      shown = false;
      pressed = false;
      root.current!.dataset.shown = 'false';
      delete page.dataset.hand;
    }

    function placeLabel() {
      const text = label.current!;
      if (look.label && text.textContent !== look.label) text.textContent = look.label;
      root.current!.dataset.label = String(Boolean(look.label));
      const fits = pointer.x + LABEL_OFFSET + text.offsetWidth + 8 <= page.clientWidth;
      root.current!.dataset.side = fits ? 'right' : 'left';
    }

    function update(element: Element | null) {
      const next = document.fullscreenElement ? null : lookFor(element, pointer.x, pointer.y);
      if (!next) return hide();
      look = next;
      root.current!.style.transform = `translate(${pointer.x}px, ${pointer.y}px)`;
      root.current!.dataset.shape = look.shape;
      placeLabel();
      if (!shown) {
        shown = true;
        root.current!.dataset.shown = 'true';
        page.dataset.hand = '';
      }
      start();
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType === 'touch') return hide();
      if (shown) travelled += event.clientX - pointer.x;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      update(event.target as Element | null);
    }

    function onDown(event: PointerEvent) {
      if (!shown || event.button !== 0 || event.pointerType === 'touch') return;
      pressed = true;
      height.value = PRESSED; // Straight there, so even the quickest click is seen.
      height.speed = 0;
      burst.current!.querySelectorAll('.hand-line').forEach((line) => {
        line.animate([
          { opacity: 1, transform: 'translateY(-14px) scaleY(.4)' },
          { opacity: 1, transform: 'translateY(-26px) scaleY(1)', offset: 0.5 },
          { opacity: 0, transform: 'translateY(-36px) scaleY(.3)' },
        ], { duration: 380, easing: 'ease-out' });
      });
      start();
    }

    function onUp() {
      if (!pressed) return;
      pressed = false;
      start();
    }

    // The page can change beneath a still pointer: scrolling, a new page, or the demo ending.
    function check() {
      if (shown) update(document.elementFromPoint(pointer.x, pointer.y));
    }
    refresh.current = check;

    // Capture, so nothing on the page can stop these. Passive, so they can never block a click or scroll.
    const options = { capture: true, passive: true };
    window.addEventListener('pointermove', onMove, options);
    window.addEventListener('pointerdown', onDown, options);
    window.addEventListener('pointerup', onUp, options);
    window.addEventListener('pointercancel', hide, options);
    window.addEventListener('dragstart', hide, options);
    window.addEventListener('scroll', check, options);
    window.addEventListener('animationend', check); // Not captured, so the demo has marked itself finished first.
    window.addEventListener('blur', hide);
    page.addEventListener('pointerleave', hide);
    document.addEventListener('fullscreenchange', hide);
    return () => {
      cancelAnimationFrame(frame);
      delete page.dataset.hand;
      window.removeEventListener('pointermove', onMove, options);
      window.removeEventListener('pointerdown', onDown, options);
      window.removeEventListener('pointerup', onUp, options);
      window.removeEventListener('pointercancel', hide, options);
      window.removeEventListener('dragstart', hide, options);
      window.removeEventListener('scroll', check, options);
      window.removeEventListener('animationend', check);
      window.removeEventListener('blur', hide);
      page.removeEventListener('pointerleave', hide);
      document.removeEventListener('fullscreenchange', hide);
    };
  }, []);

  useEffect(() => refresh.current?.(), [pathname]);

  return (
    <div ref={root} className="hand" data-shown="false" data-shape="arrow" data-label="false" data-side="right" aria-hidden="true">
      <div ref={drawing} className="hand-drawing">
        <svg className="hand-arrow" width="60" height="80" viewBox="0 0 60 80" fill="#fff" stroke="var(--color-ink)" strokeWidth="6" strokeLinejoin="round">
          <path d="M2.2 2.2V57L16 45 26 69a4 4 0 0 0 5.3 2.1L37 68.7a4 4 0 0 0 2-5.3L29 40.5 47.5 39Z" />
        </svg>
        {/* A hand pointing left, with the thumb out and three fingers curled under. It is turned to aim the same way as the arrow. */}
        <svg className="hand-pointing" width="104" height="104" viewBox="0 0 104 104" fill="none" stroke="var(--color-ink)" strokeLinecap="round" strokeLinejoin="round">
          <g transform="scale(1.09) rotate(48) translate(0 -42)">
            {/* Finger, thumb and palm: drawn thick in ink, then thinner in white, which leaves one outline around all three. */}
            <path d="M17 42H80" strokeWidth="34" />
            <path d="M86 46 70 14" strokeWidth="33" />
            <rect x="52" y="34" width="66" height="68" rx="24" strokeWidth="11" />
            <path d="M17 42H80" stroke="#fff" strokeWidth="23" />
            <path d="M86 46 70 14" stroke="#fff" strokeWidth="22" />
            <rect x="52" y="34" width="66" height="68" rx="24" fill="#fff" stroke="none" />
            <g fill="#fff" strokeWidth="5.5">
              <rect x="52" y="86" width="36" height="18" rx="9" />
              <rect x="47" y="71" width="43" height="18" rx="9" />
              <rect x="45" y="56" width="46" height="18" rx="9" />
            </g>
          </g>
        </svg>
      </div>
      <svg ref={burst} className="hand-burst" width="2" height="2" viewBox="-1 -1 2 2" strokeLinecap="round">
        {/* Each line has a white edge, so it also shows on the dark footer. */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <g className="hand-line">
              <path d="M0 0v-10" stroke="#fff" strokeWidth="8" />
              <path d="M0 0v-10" stroke="var(--color-ink)" strokeWidth="4" />
            </g>
          </g>
        ))}
      </svg>
      <span ref={label} className="hand-label" />
    </div>
  );
}
