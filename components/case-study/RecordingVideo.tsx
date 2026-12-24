'use client';

import { useEffect, useRef } from 'react';

type Props = { src: string; poster: string; width: number; height: number; label: string };

/**
 * Plays while on screen and pauses when scrolled away, so it only downloads when needed.
 * It stays still for visitors who ask their device to reduce motion, or who press pause.
 */
export function RecordingVideo({ src, poster, width, height, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let shouldPlay = true;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (shouldPlay) video.play().catch(() => {});
      } else {
        shouldPlay = shouldPlay && !video.ended && (!video.paused || video.currentTime === 0);
        video.pause();
      }
    }, { threshold: 0.35 });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} src={src} poster={poster} width={width} height={height} aria-label={label} muted loop playsInline controls preload="none" />
  );
}
