'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export function PortfolioMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add({ motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 700px)' }, (context) => {
      if (!context.conditions?.motion) return;

      // Keep native touch scrolling and smooth wheel input on desktop.
      const lenis = new Lenis({ autoRaf: true, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);

      const spread = context.conditions.mobile ? 0.62 : 1;
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.showcase', start: 'top top', end: 'bottom bottom', scrub: true },
      })
        .fromTo('.showcase-scene', {
          '--x1': '-8%', '--y1': '8%', '--z1': '130px', '--r1': '-3deg',
          '--x2': '0%', '--y2': '0%', '--z2': '20px', '--r2': '0deg',
          '--x3': '8%', '--y3': '-8%', '--z3': '-100px', '--r3': '3deg',
        }, {
          '--x1': `${-48 * spread}%`, '--y1': '10%', '--z1': '170px', '--r1': '-10deg',
          '--y2': '-20%', '--r2': '2deg',
          '--x3': `${48 * spread}%`, '--y3': '13%', '--z3': '-130px', '--r3': '10deg',
          duration: 1 / 1.65,
        }, 0)
        .to('.showcase-scene', { '--y1': '-4%', '--y2': '-26%', '--y3': '3%', duration: 0.35 }, 0.65)
        .fromTo('.showcase-heading', { '--heading-y': '30px' }, { '--heading-y': '-30px', duration: 1 }, 0);

      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
        .fromTo('.hero', {
          '--hero-y': '0px', '--hero-scale': 1, '--side-y': '0px',
        }, {
          '--hero-y': '90px', '--hero-scale': 0.88, '--side-y': '-65px',
        });

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(element, {
          opacity: 0, y: 45, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        });
      });

      return () => lenis.destroy();
    });

    return () => media.revert();
  }, []);

  return null;
}
