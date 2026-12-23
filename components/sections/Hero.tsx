import { site } from '@/data/portfolio';

export function Hero() {
  return (
    <section id="top" className="hero">
      <p className="label">{site.eyebrow}</p>
      <h1>{site.name}</h1>
      <div className="positioning">
        {site.positioning.map((line) => <p key={line}>{line}</p>)}
      </div>
    </section>
  );
}
