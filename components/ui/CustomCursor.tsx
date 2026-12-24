'use client';

import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="tab"]';

/**
 * A circle that trails the pointer. It inverts the colours beneath it, grows over
 * links and large names, and becomes a "View case study" label over project images.
 * The normal pointer stays visible. Touch screens and visitors who ask their
 * device to reduce motion never see the circle.
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current;
    if (!cursor) return;
    const allowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;

    function draw() {
      position.x += (target.x - position.x) * 0.18;
      position.y += (target.y - position.y) * 0.18;
      cursor!.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      const settled = Math.abs(target.x - position.x) + Math.abs(target.y - position.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(draw);
    }

    function hide() {
      visible = false;
      cursor!.dataset.state = 'hidden';
    }

    function stateFor(element: Element | null) {
      if (!element || element.closest('video')) return 'hidden';
      if (element.closest('h1, .wordmark')) return 'big';
      const project = element.closest('.project');
      if (project) {
        // The label shows over the image only, so it never covers the text.
        const image = project.querySelector('.project-thumb')!.getBoundingClientRect();
        const overImage = target.x <= image.right && target.y >= image.top && target.y <= image.bottom;
        // Stay small while the thumbnail demo plays, so the label does not cover it.
        const demoPlaying = project.querySelector('[data-demo][data-state="playing"]');
        return overImage && !demoPlaying && project.querySelector('a.project-link') ? 'project' : 'default';
      }
      return element.closest(INTERACTIVE) ? 'link' : 'default';
    }

    function onMove(event: PointerEvent) {
      if (!allowed.matches || event.pointerType !== 'mouse') return hide();
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        // Appear at the pointer instead of flying in from the corner.
        Object.assign(position, target);
        visible = true;
      }
      cursor!.dataset.state = stateFor(event.target as Element | null);
      frame ||= requestAnimationFrame(draw);
    }

    // Scrolling moves the page under a still pointer, so check again what is beneath it.
    function onScroll() {
      if (visible) cursor!.dataset.state = stateFor(document.elementFromPoint(target.x, target.y));
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('pointerleave', hide);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" data-state="hidden" aria-hidden="true">
      <div className="cursor-circle"><span>View case study ↗</span></div>
    </div>
  );
}
