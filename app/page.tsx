import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import { contactEmail, projects, siteName } from '../lib/site';
import { ContactForm } from './contact-form';
import { CopyEmail } from './copy-email';
import { Navigation } from './navigation';
import { PortfolioMotion } from './portfolio-motion';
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
          <div className="hero-side left">A two-person<br />web studio</div>
          <h1><span>WE BUILD</span><span>FOR THE</span><span>WEB<span className="period">.</span></span></h1>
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
            <span>SELECTED WORK / 01—03</span>
          </div>
        </section>

        <section className="showcase" aria-label="Interactive project showcase">
          <div className="showcase-sticky">
            <div className="showcase-top"><span>THREE PROJECTS. THREE DIFFERENT WORLDS.</span><span>SCROLL TO EXPLORE ↓</span></div>
            <div className="showcase-heading" aria-hidden="true">MADE FOR<br /><em>THE WEB.</em></div>
            <div className="showcase-scene" aria-label="Project previews">
              {projects.map((project, index) => (
                <a key={project.id} className={`showcase-card card-${project.id}`} href={project.url} {...liveSite}>
                  <ProjectImage project={project} sizes="(prefers-reduced-motion: reduce) 95vw, (max-width: 700px) 68vw, (max-width: 1530px) 49vw, 740px" decorative />
                  <span><b className="uppercase">0{index + 1} / {project.name}</b><span>VIEW LIVE ↗</span></span>
                </a>
              ))}
            </div>
            <div className="showcase-bottom"><span>DESIGNED TO BE SEEN.</span><span>BUILT TO BE USED.</span></div>
          </div>
        </section>

        <div className="film" aria-hidden="true">
          <div className="film-track">
            {[...projects, ...projects].map((project, index) => (
              <ProjectImage key={index} project={project} sizes="(max-width: 960px) 240px, 25vw" decorative />
            ))}
          </div>
        </div>

        <section className="intro" id="studio">
          <p className="label reveal">A LITTLE ABOUT US / 01</p>
          <h2 className="reveal">A STUDIO FOR<br /><span>MAKING THINGS</span><br />THAT MATTER<span className="period">.</span></h2>
          <div className="intro-bottom reveal">
            <p>We’re a two-person web studio building storefronts, brand websites, and interactive web apps.</p>
            <a className="round-link" href="#contact">START A PROJECT <span>↗</span></a>
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-head"><span>SELECTED WORK</span><span>01 — 03</span></div>
          <h2 className="section-title reveal">THE WORK<span className="period">.</span></h2>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project reveal" key={project.id}>
                <a className="project-image" href={project.url} aria-label={`Visit ${project.name} website`} {...liveSite}>
                  <ProjectImage project={project} sizes="(max-width: 700px) 38vw, 30vw" />
                  <span className="view">VIEW SITE ↗</span>
                </a>
                <div className="project-meta">
                  <h3 className="uppercase">{project.name}</h3>
                  <p className="uppercase">{project.type}<br />DESIGN / DEVELOPMENT</p>
                  <span>0{index + 1} / 03</span>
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
              <div className="contact-channels" role="group" aria-label="Contact WiseStudio">
                <div className="contact-channel">
                  <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`} {...liveSite}>
                    <strong>Email <ArrowUpRight size={16} aria-hidden="true" /></strong>
                    <span>{contactEmail}</span>
                  </a>
                  <CopyEmail email={contactEmail} />
                </div>
                <div className="contact-channel">
                  <a href="https://wa.me/918950839323" {...liveSite}>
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
