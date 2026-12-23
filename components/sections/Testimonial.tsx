import { testimonial } from '@/data/portfolio';

export function Testimonial() {
  const last = testimonial.paragraphs.length - 1;
  return (
    <figure className="testimonial">
      <blockquote>
        {testimonial.paragraphs.map((text, i) => (
          <p key={text}>{i === 0 && '“'}{text}{i === last && '”'}</p>
        ))}
      </blockquote>
      <figcaption>{testimonial.attribution}</figcaption>
    </figure>
  );
}
