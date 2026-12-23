import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContentsRail } from '@/components/case-study/ContentsRail';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { caseStudies } from '@/content/case-studies';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return study ? { title: study.title, description: study.description } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const count = caseStudies.length;
  const { Content, contents } = caseStudies[index];
  const next = caseStudies[(index + 1) % count];
  const previous = caseStudies[(index - 1 + count) % count];

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <div className="case-study">
        <ContentsRail items={contents} />
        <main id="main">
          <Content />
          <nav className="cs-next" aria-label="More case studies">
            <p className="label">Next case study</p>
            <Link className="cs-next-link" href={`/work/${next.slug}`}>{next.title} →</Link>
            <Link className="cs-previous-link" href={`/work/${previous.slug}`}>Previous: {previous.title} →</Link>
          </nav>
        </main>
      </div>
      <Footer />
    </>
  );
}
