'use client';

import { ArrowUpRight } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useRef, useState, type ReactNode } from 'react';

export interface ShowcaseSlide {
  id: string;
  name: string;
  type: string;
  url: string;
  image: ReactNode;
}

interface OffsetCardProps {
  slide: ShowcaseSlide;
  index: number;
  position: MotionValue<number>;
  isActive: boolean;
  total: number;
}

function OffsetCard({ slide, index, position, isActive, total }: OffsetCardProps) {
  const offset = useTransform(position, (pos) => index - pos);

  const x = useTransform(offset, [-2, -1, 0, 1, 2], ['-142%', '-76%', '0%', '76%', '142%']);
  const y = useTransform(offset, [-2, -1, 0, 1, 2], [44, 16, 0, 16, 44]);
  const scale = useTransform(offset, [-2, -1, 0, 1, 2], [0.64, 0.8, 1, 0.8, 0.64]);
  const rotateY = useTransform(offset, [-2, -1, 0, 1, 2], [28, 17, 0, -17, -28]);
  const rotateZ = useTransform(offset, [-2, -1, 0, 1, 2], [-5, -2.5, 0, 2.5, 5]);
  const opacity = useTransform(offset, [-2, -1.5, -1, 0, 1, 1.5, 2], [0, 0.35, 0.82, 1, 0.82, 0.35, 0]);
  const zIndex = useTransform(offset, (d) => Math.round(50 - Math.abs(d) * 15));

  // Offset-linked inner parallax on the media layer
  const imgX = useTransform(offset, [-1.5, 0, 1.5], ['12%', '0%', '-12%']);
  const imgScale = useTransform(offset, [-1.5, 0, 1.5], [1.14, 1.03, 1.14]);
  const captionOpacity = useTransform(offset, [-0.9, 0, 0.9], [0.38, 1, 0.38]);
  const captionY = useTransform(offset, [-1, 0, 1], [6, 0, 6]);

  return (
    <motion.div
      className="carousel-slide"
      style={{ x, y, scale, rotateY, rotateZ, opacity, zIndex }}
    >
      <a
        href={slide.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`carousel-card ${isActive ? 'is-active' : ''}`}
        tabIndex={isActive ? 0 : -1}
        aria-label={`Visit ${slide.name} live site`}
      >
        <div className="carousel-media">
          <motion.div className="carousel-media-inner" style={{ x: imgX, scale: imgScale }}>
            {slide.image}
          </motion.div>
        </div>
        <motion.div className="carousel-meta" style={{ opacity: captionOpacity, y: captionY }}>
          <span className="carousel-meta-title">
            <b>{String(index + 1).padStart(2, '0')} / {slide.name}</b>
            <small>{slide.type}</small>
          </span>
          <span className="carousel-meta-cta">
            VIEW LIVE <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </motion.div>
        <span className="sr-only">
          Project {index + 1} of {total}
        </span>
      </a>
    </motion.div>
  );
}

export function ShowcaseCarousel({ slides }: { slides: ShowcaseSlide[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const total = slides.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const position = useTransform(scrollYProgress, (scrollProgress) => {
    const raw = scrollProgress * Math.max(0, total - 1);
    const centeredSlide = Math.floor(raw);
    const progress = raw - centeredSlide;
    // Slow down around each center, with a longer hold as a card starts to leave.
    const centerEase = 0.18 * Math.sin(2 * Math.PI * progress) / (2 * Math.PI);
    const departureHold = 0.10 * Math.sin(Math.PI * progress) ** 2;
    return centeredSlide + progress - centerEase - departureHold;
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const distanceFromCenter = useTransform(position, (pos) => Math.abs(pos - Math.round(pos)));
  const headingOpacity = useTransform(distanceFromCenter, [0.375, 0.5], [0, 0.85]);
  const progressScaleX = useTransform(position, (pos) => (Math.round(pos) + 1) / Math.max(1, total));

  useMotionValueEvent(position, 'change', (latest) => {
    const next = Math.round(latest);
    if (next !== activeIndex) setActiveIndex(next);
  });

  const goToSlide = (targetIndex: number) => {
    const section = sectionRef.current;
    if (!section || total <= 1) return;
    const { top, height } = section.getBoundingClientRect();
    const travel = Math.max(0, height - document.documentElement.clientHeight);
    window.scrollTo({ top: window.scrollY + top + travel * targetIndex / (total - 1), behavior: 'smooth' });
  };

  if (reduceMotion) {
    return (
      <section className="showcase showcase-reduced" aria-label="Interactive project showcase">
        <div className="showcase-top">
          <span>{total} PROJECTS. {total} DIFFERENT WORLDS.</span>
          <span>SELECTED WORK</span>
        </div>
        <div className="showcase-heading-static" aria-hidden="true">
          MADE FOR<br /><em>THE WEB.</em>
        </div>
        <div className="carousel-reduced-track">
          {slides.map((slide, index) => (
            <a
              key={slide.id}
              href={slide.url}
              target="_blank"
              rel="noopener noreferrer"
              className="carousel-card is-active"
            >
              <div className="carousel-media">
                <div className="carousel-media-inner">{slide.image}</div>
              </div>
              <div className="carousel-meta">
                <span className="carousel-meta-title">
                  <b>{String(index + 1).padStart(2, '0')} / {slide.name}</b>
                  <small>{slide.type}</small>
                </span>
                <span className="carousel-meta-cta">
                  VIEW LIVE <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="showcase"
      style={{ height: `${Math.max(260, total * 75)}vh` }}
      aria-label="Interactive project carousel"
    >
      <div className="showcase-sticky">
        <div className="showcase-top">
          <span>{String(total).padStart(2, '0')} PROJECTS. {String(total).padStart(2, '0')} DIFFERENT WORLDS.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

        <motion.div
          className="showcase-heading"
          aria-hidden="true"
          style={{ y: headingY, opacity: headingOpacity }}
        >
          MADE FOR<br /><em>THE WEB.</em>
        </motion.div>

        <div
          className="carousel-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects"
        >
          {slides.map((slide, index) => (
            <OffsetCard
              key={slide.id}
              slide={slide}
              index={index}
              position={position}
              isActive={index === activeIndex}
              total={total}
            />
          ))}
        </div>

        <div className="carousel-controls">
          <div className="carousel-indicator">
            <div className="carousel-dots" role="tablist" aria-label="Choose project slide">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Show ${slide.name}`}
                  className={`carousel-dot ${index === activeIndex ? 'is-active' : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
            <div className="carousel-progress-track" aria-hidden="true">
              <motion.div className="carousel-progress-fill" style={{ scaleX: progressScaleX }} />
            </div>
          </div>
        </div>

        <div className="showcase-bottom">
          <span>DESIGNED TO BE SEEN.</span>
          <span className="carousel-counter">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} — {slides[activeIndex]?.name.toUpperCase()}
          </span>
          <span>BUILT TO BE USED.</span>
        </div>
      </div>
    </section>
  );
}
