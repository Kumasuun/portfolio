import { HeroName } from '@/components/sections/HeroName';
import { site } from '@/data/portfolio';

export function Hero() {
  return (
    <section id="top" className="hero">
      <p className="label">{site.eyebrow}</p>
      <HeroName name={site.name} />
      <div className="positioning">
        <p>AI product designer. <span className="hero-underline">Humans first</span>, always.</p>
        <p>{site.positioning}</p>
      </div>
    </section>
  );
}
