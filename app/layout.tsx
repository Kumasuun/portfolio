import type { Metadata } from 'next';
import localFont from 'next/font/local';
import '@/styles/tokens.css';
import './globals.css';

const spaceGrotesk = localFont({
  src: './fonts/SpaceGrotesk-Variable.woff2',
  weight: '300 700',
  variable: '--font-space-grotesk',
  display: 'swap',
});

// The main file has no arrow characters, so → and ↗ come from these two tiny ones.
const arrows = localFont({
  src: [
    { path: './fonts/SpaceGrotesk-Arrows-500.woff2', weight: '500' },
    { path: './fonts/SpaceGrotesk-Arrows-700.woff2', weight: '700' },
  ],
  variable: '--font-arrows',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: 'Kimberly Ukura — AI Product Designer',
  description:
    'AI product designer. Humans first, always. I care about building trust so people and AI can work well together.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${spaceGrotesk.variable} ${arrows.variable}`}>
      <body>{children}</body>
    </html>
  );
}
