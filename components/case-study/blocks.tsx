import Image from 'next/image';
import type { ReactNode } from 'react';
import { OutcomeNumber, type OutcomeNumberProps } from '@/components/case-study/OutcomeNumber';
import { RecordingVideo } from '@/components/case-study/RecordingVideo';
import { images, type ImageName } from '@/content/images';

/** Building blocks shared by every case study, so all three pages stay visually consistent. */

export function Section({ id, title, intro, lead, compact, wide, children }: {
  id: string; title: string; intro?: string; lead?: string; compact?: boolean; wide?: boolean; children?: ReactNode;
}) {
  return (
    <section id={id} className={compact ? 'cs-section is-compact' : 'cs-section'}>
      <h2 className={wide ? 'is-wide' : undefined}>{title}</h2>
      {intro && <p className="cs-intro">{intro}</p>}
      {lead && <p className="cs-section-lead">{lead}</p>}
      {children}
    </section>
  );
}

export function Decision({ id, eyebrow, title, spaced, children }: {
  id?: string; eyebrow: string; title: string; spaced?: boolean; children: ReactNode;
}) {
  return (
    <article id={id} className={spaced ? 'cs-decision is-spaced' : 'cs-decision'}>
      <header>
        <p className="label">{eyebrow}</p>
        <h3>{title}</h3>
      </header>
      {children}
    </article>
  );
}

/** `scroll` lets wide diagrams scroll sideways on phones instead of shrinking until unreadable. */
export function Figure({ image, alt, caption, scroll, sizes = '(max-width: 1099px) 100vw, 1032px' }: {
  image: ImageName; alt: string; caption?: string; scroll?: boolean; sizes?: string;
}) {
  const [src, width, height] = images[image];
  const picture = <Image src={src} alt={alt} width={width} height={height} sizes={sizes} />;
  return (
    <figure className="cs-figure">
      {scroll ? <div className="cs-scroll" tabIndex={0} role="group" aria-label={`${alt} (scrolls sideways)`}>{picture}</div> : picture}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** A silent, looping screen recording. The poster image shows until the video is ready. */
export function Recording({ poster, alt, caption, video }: {
  poster: ImageName; alt: string; caption: string; video: string;
}) {
  const [src, width, height] = images[poster];
  return (
    <figure className="cs-figure">
      <RecordingVideo src={video} poster={src} width={width} height={height} label={alt} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function Metrics({ items, columns = 3 }: {
  items: { label?: string; value: string; text: string }[]; columns?: 3 | 4;
}) {
  return (
    <ul className="cs-metrics" data-columns={columns}>
      {items.map((item) => (
        <li key={item.text}>
          {item.label && <p className="label">{item.label}</p>}
          <p className="cs-metric-value">{item.value}</p>
          <p className="cs-small">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Facts({ items, columns = 3, lined = true }: {
  items: [label: string, value: string][]; columns?: 3 | 4; lined?: boolean;
}) {
  return (
    <dl className={lined ? 'cs-facts is-lined' : 'cs-facts'} data-columns={columns}>
      {items.map(([label, value]) => (
        <div key={label}><dt className="label">{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

/** Label on the left, text on the right. */
export function Row({ label, large, children }: { label: string; large?: boolean; children: ReactNode }) {
  return (
    <div className={large ? 'cs-row is-large' : 'cs-row'}>
      <p className="label">{label}</p>
      <div>{children}</div>
    </div>
  );
}

export function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return <div className="cs-labelled"><p className="label">{label}</p><p>{children}</p></div>;
}

export function Reasoning({ problem, judgement, wide }: { problem: ReactNode; judgement: ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'cs-reasoning is-wide' : 'cs-reasoning'}>
      <Labelled label="The problem">{problem}</Labelled>
      <Labelled label="My judgement">{judgement}</Labelled>
    </div>
  );
}

/** With `number`, the text becomes the number's caption, unless the number has a caption of its own. */
export function Outcome({ label = 'Outcome', number, children }: {
  label?: string; number?: Omit<OutcomeNumberProps, 'children'> & { caption?: string }; children: ReactNode;
}) {
  const { caption, ...animated } = number ?? {};
  return (
    <div className="cs-outcome">
      <p className="label">{label}</p>
      {number && <OutcomeNumber {...(animated as typeof number)}>{caption ?? children}</OutcomeNumber>}
      {(!number || caption) && <p className="cs-outcome-statement">{children}</p>}
    </div>
  );
}

/** Side-by-side layouts. They stack on tablet and mobile. */
export function Columns({ layout, children }: {
  layout: 'pair' | 'halves' | 'thirds' | 'text-outcome' | 'visual-text' | 'text-visual' | 'steps';
  children: ReactNode;
}) {
  return <div className={`cs-columns is-${layout}`}>{children}</div>;
}

export function Note({ title, text, emphasis }: { title: string; text: string; emphasis?: boolean }) {
  return <div className={emphasis ? 'cs-note is-emphasis' : 'cs-note'}><h4>{title}</h4><p>{text}</p></div>;
}

/** Rows separated by lines, with the label on the left. */
export function LinedRows({ rows }: { rows: [label: string, text: string][] }) {
  return (
    <div className="cs-lined-rows">
      {rows.map(([label, text]) => <Row key={label} label={label}><p>{text}</p></Row>)}
    </div>
  );
}
