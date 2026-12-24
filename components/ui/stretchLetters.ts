/**
 * Stretches letters up from their base: most at the pointer, falling smoothly to nothing
 * at the edge of its reach. Shared by the hero name and the footer name, so they feel the same.
 */
export function stretchLetters(letters: NodeListOf<HTMLElement | SVGElement>, options: {
  amount: number; reach: number; distance: (box: DOMRect) => number;
}) {
  const { amount, reach, distance } = options;
  // Measure everything first, then change everything, so the browser lays the page out only once.
  const distances = [...letters].map((letter) => Math.min(distance(letter.getBoundingClientRect()) / reach, 1));
  letters.forEach((letter, index) => {
    letter.style.transform = `scaleY(${1 + (amount * (1 + Math.cos(Math.PI * distances[index]))) / 2})`;
  });
}

export function resetLetters(letters: NodeListOf<HTMLElement | SVGElement>) {
  letters.forEach((letter) => { letter.style.transform = ''; });
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
