import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { ShowcaseCarousel } from '../components/showcase-carousel';
import { StudioTypingHeading } from '../components/studio-typing-heading';
import { contactEmail, contactWhatsApp, projects, siteName } from '../lib/site';
import { ContactForm } from './contact-form';
import { CopyEmail } from './copy-email';
import { Navigation } from './navigation';
import { PortfolioMotion } from './portfolio-motion';
import { SaleCountdown } from './pricing/sale-countdown';
import { ProjectImage } from './project-image';

const services = [
  ['Web design', 'Distinctive, responsive experiences built around your brand.'],
  ['Development', 'Fast, functional websites and interactive applications.'],
  ['SEO & GEO', 'Clear structure and content designed to help people and search tools discover your site.'],
];

const liveSite = { target: '_blank', rel: 'noopener noreferrer' };

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Navigation />
      <PortfolioMotion />
      <main id="top">
        <section className="hero">
          <SaleCountdown onHome />
          <div className="hero-side left">A two-person<br />web studio</div>
          <h1 className="hero-headline">
            <span>We build</span>
            <span>for the</span>
            <span>web<span className="period" aria-hidden="true" /></span>
          </h1>
          <div className="hero-side right">Storefronts, brand websites<br />and interactive web apps<br />made to move people.</div>
          <div className="hero-previews" aria-label="Featured projects">
            {projects.map((project) => (
              <a key={project.id} href={project.url} {...liveSite}>
                <ProjectImage project={project} sizes="(max-width: 700px) 70px, 97px" eager decorative />
                <span className="uppercase">{project.name} ↗</span>
              </a>
            ))}
          </div>
          <div className="hero-bottom">
            <span>INDEPENDENT BY DESIGN</span>
            <a className="inline-flex items-center gap-1" href="#work">SCROLL TO EXPLORE <ArrowDown size={12} aria-hidden="true" /></a>
            <span>SELECTED WORK / 01—0{projects.length}</span>
          </div>
        </section>

        <ShowcaseCarousel
          slides={projects.map((project) => ({
            id: project.id,
            name: project.name,
            type: project.type,
            url: project.url,
            image: (
              <ProjectImage
                project={project}
                sizes="(prefers-reduced-motion: reduce) 95vw, (max-width: 700px) 82vw, (max-width: 1400px) 58vw, 760px"
                decorative
              />
            ),
          }))}
        />

        <section className="intro" id="studio">
          <p className="label reveal">A LITTLE ABOUT US / 01</p>
          <StudioTypingHeading />
          <div className="intro-bottom reveal">
            <p>We’re a two-person web studio building storefronts, brand websites, and interactive web apps.</p>
            <Link className="round-link" href="/pricing">START A PROJECT <span>↗</span></Link>
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-head"><span>SELECTED WORK</span><span>01 — 0{projects.length}</span></div>
          <h2 className="section-title reveal">THE WORK<span className="period">.</span></h2>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project reveal" key={project.id}>
                <a className="project-image" href={project.url} aria-label={`Visit ${project.name} website`} {...liveSite}>
                  <ProjectImage project={project} sizes="(max-width: 700px) 38vw, 45vw" />
                  <span className="view">VIEW SITE ↗</span>
                </a>
                <div className="project-meta">
                  <h3 className="uppercase">{project.name}</h3>
                  <p className="uppercase">{project.type}<br />DESIGN / DEVELOPMENT</p>
                  <span>0{index + 1} / 0{projects.length}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="ticker" aria-hidden="true"><div>DESIGN ✳ DEVELOPMENT ✳ INTERACTION ✳ SEO ✳ GEO ✳ DESIGN ✳ DEVELOPMENT ✳ INTERACTION ✳ SEO ✳ GEO ✳&nbsp;</div></div>
        <section className="services" id="services">
          <div className="section-head"><span>WHAT WE DO</span><span>BUILT FOR THE WEB</span></div>
          <h2 className="section-title reveal">GOOD LOOKS.<br />HARD WORK<span className="period">.</span></h2>
          <div className="service-list">
            {services.map(([name, description], index) => (
              <div key={name}><span>0{index + 1}</span><h3>{name}</h3><p>{description}</p></div>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="label">HAVE A PROJECT IN MIND?</p>
          <div className="contact-grid">
            <h2>LET’S MAKE<br />SOMETHING<br />GOOD<span className="period">.</span></h2>
            <div className="contact-details">
              <div className="contact-channels" role="group" aria-label="Contact WiseBuild">
                <div className="contact-channel">
                  <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`} {...liveSite}>
                    <strong>Email <ArrowUpRight size={16} aria-hidden="true" /></strong>
                    <span>{contactEmail}</span>
                  </a>
                  <CopyEmail email={contactEmail} />
                </div>
                <div className="contact-channel">
                  <a href={`https://wa.me/${contactWhatsApp}`} {...liveSite}>
                    <strong>WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></strong>
                    <span>+91 89508 39323</span>
                  </a>
                </div>
                <div className="contact-channel">
                  <a href="https://wa.me/917011027231" {...liveSite}>
                    <strong>WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></strong>
                    <span>+91 70110 27231</span>
                  </a>
                </div>
              </div>
              {process.env.DATABASE_URL && <ContactForm />}
            </div>
          </div>
          <footer className="footer">
            <span>{siteName} © 2026</span>
            <span><strong>Ansh</strong><br />Web Developer · Frontend &amp; Motion</span>
            <span><strong>Hardik</strong><br />Web Developer · Backend &amp; Integrations</span>
          </footer>
        </section>
      </main>
      <a className="back-to-top" href="#top" aria-label="Back to top" hidden>
        <ArrowUp size={22} aria-hidden="true" />
      </a>
    </>
  );
}
