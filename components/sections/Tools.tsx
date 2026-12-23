import Image from 'next/image';
import { tools } from '@/data/portfolio';

export function Tools() {
  return (
    <section className="tools" aria-labelledby="tools-title">
      <h2 id="tools-title" className="label">Tools I work with</h2>
      <ul>
        {tools.map((tool) => (
          <li key={tool.name}>
            <Image src={tool.icon} alt={tool.name} width={tool.width} height={36} unoptimized />
          </li>
        ))}
      </ul>
    </section>
  );
}
