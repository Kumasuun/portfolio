import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { About } from '@/components/sections/About';
import { BeyondTheWork } from '@/components/sections/BeyondTheWork';
import { Hero } from '@/components/sections/Hero';
import { Testimonial } from '@/components/sections/Testimonial';
import { Tools } from '@/components/sections/Tools';
import { Work } from '@/components/sections/Work';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Testimonial />
        <Tools />
        <BeyondTheWork />
      </main>
      <Footer />
    </>
  );
}
