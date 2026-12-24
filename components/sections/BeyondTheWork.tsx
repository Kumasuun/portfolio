import Image from 'next/image';
import { events } from '@/data/portfolio';

export function BeyondTheWork() {
  return (
    <section className="beyond">
      <h2 className="section-title">Beyond the work</h2>
      <div className="event-grid">
        {events.map((event) => (
          <figure key={event.image}>
            <Image src={event.image} alt={event.alt} width={842} height={720} sizes="(max-width: 599px) 100vw, (max-width: 1099px) 50vw, 33vw" quality={90} />
            <figcaption>{event.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
