import { OptionalLink } from '@/components/ui/OptionalLink';
import { Wordmark } from '@/components/ui/Wordmark';
import { site } from '@/data/portfolio';

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="footer-top">
        <p>{site.availability}</p>
        <a className="footer-cta" href={`mailto:${site.email}`}>Get in touch</a>
      </div>
      <Wordmark />
      <div className="footer-bottom">
        <p>© 2026 {site.name}</p>
        <p className="footer-links">
          <OptionalLink href={site.linkedInUrl}>LinkedIn</OptionalLink>
          <span aria-hidden="true">·</span>
          <OptionalLink href={site.mediumUrl}>Medium</OptionalLink>
          <span aria-hidden="true">·</span>
          <OptionalLink href={site.behanceUrl}>Behance</OptionalLink>
        </p>
      </div>
    </footer>
  );
}
