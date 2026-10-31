import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero, CaseStudies, OutsideUX, About, Experience } from '@/components/sections/PortfolioSections';
import { Testimonials } from '@/components/sections/Testimonials';
import { portfolio } from '@/data/portfolio';
export default function Home() {return <><a className="skip-link" href="#main">Skip to content</a><div id="home" className="page-surface"><Header/><main id="main"><Hero/><CaseStudies/><OutsideUX/><About/><Testimonials items={portfolio.testimonials}/><Experience/></main></div><Footer/></>;}
