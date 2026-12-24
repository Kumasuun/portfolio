import Image from 'next/image';
import { tools } from '@/data/portfolio';

/** The logos scroll in a loop. The list is drawn twice so the loop has no visible join. */
export function Tools() {
  return (
    <section className="tools" aria-labelledby="tools-title">
      <h2 id="tools-title" className="label">Tools I work with</h2>
      <div className="tools-track">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {tools.map((tool) => (
              <li key={tool.name}>
                <Image src={tool.icon} alt={copy ? '' : tool.name} width={tool.width} height={36} loading="eager" unoptimized />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
