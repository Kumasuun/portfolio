'use client';

import Image from 'next/image';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { images, type ImageName } from '@/content/images';

export type Screen = { tab: string; image: ImageName; alt: string; caption: string };

/** Tabs for browsing prototype screens. Arrow keys move between tabs. */
export function ProductShowcase({ screens, note }: { screens: Screen[]; note: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function onKeyDown(event: KeyboardEvent) {
    const last = screens.length - 1;
    const target = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActive(target);
    tabs.current[target]?.focus();
  }

  return (
    <div className="showcase">
      <div className="showcase-tabs" role="tablist" aria-label="Prototype screens" onKeyDown={onKeyDown}>
        {screens.map((screen, i) => (
          <button
            key={screen.tab}
            ref={(element) => { tabs.current[i] = element; }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {screen.tab}
          </button>
        ))}
      </div>
      {screens.map((screen, i) => {
        const [src, width, height] = images[screen.image];
        return (
          <div key={screen.tab} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active} tabIndex={0}>
            <Image src={src} alt={screen.alt} width={width} height={height} sizes="(max-width: 1099px) 100vw, 1032px" quality={90} />
            <p className="showcase-caption">{screen.caption}</p>
          </div>
        );
      })}
      <p className="showcase-note">{note}</p>
    </div>
  );
}
