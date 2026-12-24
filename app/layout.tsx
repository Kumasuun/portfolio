import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ArrowCursorLoader } from '@/components/ui/ArrowCursorLoader';
import { site } from '@/data/portfolio';
import '@/styles/tokens.css';
import './globals.css';
import './case-study.css';

const spaceGrotesk = localFont({
  src: './fonts/SpaceGrotesk-Variable.woff2',
  weight: '300 700',
  variable: '--font-space-grotesk',
  display: 'swap',
});

// The main file has no arrow characters, so ←, →, ↗ and ₦ come from these small ones.
const arrows = localFont({
  src: [
    { path: './fonts/SpaceGrotesk-Arrows-400.woff2', weight: '400' },
    { path: './fonts/SpaceGrotesk-Arrows-500.woff2', weight: '500' },
    { path: './fonts/SpaceGrotesk-Arrows-700.woff2', weight: '700' },
  ],
  variable: '--font-arrows',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.kimberlyukura.com'), // Lets shared links find the preview image (opengraph-image.png).
  openGraph: { type: 'website', siteName: 'Kimberly Ukura' },
  twitter: { card: 'summary_large_image' },
  title: { default: 'Kimberly Ukura — AI Product Designer', template: '%s — Kimberly Ukura' },
  description:
    'AI product designer. Humans first, always. I care about building trust so people and AI can work well together.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${spaceGrotesk.variable} ${arrows.variable}`}>
      <body>
        {children}
        {site.customCursor && <ArrowCursorLoader />}
      </body>
    </html>
  );
}
