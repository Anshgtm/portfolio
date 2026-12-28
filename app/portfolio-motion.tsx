'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

function animatePixel() {
  const [first, second] = document.querySelectorAll<HTMLElement>('.pixel-i i');
  const stop = document.querySelector<HTMLElement>('.hero .period');
  if (!first || !second || !stop) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pixel = document.createElement('div');
  pixel.className = 'flying-pixel';
  pixel.setAttribute('aria-hidden', 'true');
  const timeline = gsap.timeline({ paused: true, onComplete: finish });
  let done = false;

  function finish() {
    done = true;
    timeline.kill();
    pixel.remove();
    document.body.classList.add('pixel-ready');
    document.body.classList.remove('pixel-moving');
    gsap.set([first, second], { clearProps: 'transform,translate' });
    window.removeEventListener('scroll', finish);
    window.removeEventListener('resize', finish);
    motion.removeEventListener('change', finish);
  }

  if (motion.matches || window.scrollY > 5) {
    finish();
    return;
  }

  function center(element: HTMLElement) {
    const rect = element.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, size: rect.width };
  }

  window.addEventListener('scroll', finish, { passive: true });
  window.addEventListener('resize', finish);
  motion.addEventListener('change', finish);

  void document.fonts.ready.then(() => {
    if (done) return;
    const a = center(first);
    const b = center(second);
    const c = center(stop);
    // The last line may still be rising. Aim at its resting baseline.
    const transform = getComputedStyle(stop.parentElement!).transform;
    if (transform !== 'none') c.y -= new DOMMatrix(transform).m42;

    document.body.append(pixel);
    gsap.set(pixel, { xPercent: -50, yPercent: -50, x: a.x, y: a.y, scale: 1 });
    pixel.style.width = pixel.style.height = a.size + 'px';
    gsap.set([first, second], { scale: 0 });
    document.body.classList.add('pixel-moving');

    // One square carries both jumps. Each letter grows a replacement as it leaves.
    const lift = Math.min(14, a.y - a.size);
    timeline
      .to(pixel, { x: b.x, duration: .5, ease: 'sine.inOut' }, .38)
      .to(pixel, { y: a.y - lift, scale: 1.35, duration: .24, ease: 'power2.out' }, .38)
      .to(pixel, { y: b.y, scale: 1, duration: .26, ease: 'power1.in' }, .62)
      .to(first, { scale: 1, duration: .32, ease: 'back.out(1.8)' }, .59)
      .to(pixel, { scaleY: .76, scaleX: 1.18, duration: .08, ease: 'sine.out' }, .88)
      .to(pixel, { scaleX: 1, scaleY: 1, duration: .09 }, .96);

    const softenTakeoff = (ease: string) => {
      const curve = gsap.parseEase(ease);
      return (t: number) => curve(t - .15 * t * (1 - t) ** 2);
    };
    const secondJump = gsap.timeline({ paused: true })
      .to(pixel, { x: c.x, duration: .92, ease: softenTakeoff('power2.out') }, 0)
      .to(pixel, { y: b.y - lift * .6, duration: .12, ease: softenTakeoff('power1.out') }, 0)
      .to(pixel, { y: c.y, duration: .8, ease: 'power1.inOut' }, .12)
      .to(pixel, { scale: c.size / a.size, rotation: 90, duration: .89, ease: 'sine.inOut' }, .03)
      .to(second, { scale: 1, duration: .32, ease: 'back.out(1.8)' }, .16)
      .to(pixel, { scaleX: .9 * c.size / a.size, scaleY: 1.06 * c.size / a.size, duration: .07 }, .92)
      .to(pixel, { scale: c.size / a.size, duration: .16, ease: 'back.out(1.6)' }, .99);
    const flightMidpoint = .92 / 2;
    const flightEnd = .92;
    const playbackRate = .85 * .7;
    const boost = .1;
    const rampDistance = .1;
    const rampEnd = flightMidpoint + rampDistance;
    const averageRampSpeed = 1 + boost / 2;
    // Integrate a smoothstep speed ramp so its endpoints match the adjoining speeds.
    const rampEase = (t: number) => (t + boost * (t ** 3 - t ** 4 / 2)) / averageRampSpeed;
    timeline
      .fromTo(secondJump, { time: 0 }, { time: flightMidpoint, duration: flightMidpoint / playbackRate, ease: 'none', immediateRender: false }, 1.02)
      .to(secondJump, { time: rampEnd, duration: rampDistance / (playbackRate * averageRampSpeed), ease: rampEase })
      .to(secondJump, { time: flightEnd, duration: (flightEnd - rampEnd) / (playbackRate * (1 + boost)), ease: 'none' })
      .to(secondJump, { time: secondJump.duration(), duration: (secondJump.duration() - flightEnd) / playbackRate, ease: 'none' })
      .play();
  });

  return () => {
    finish();
    document.body.classList.remove('pixel-ready', 'pixel-moving');
  };
}

export function PortfolioMotion() {
  useEffect(() => animatePixel(), []);

  useEffect(() => {
    const link = document.querySelector<HTMLElement>('.back-to-top');
    if (!link) return;

    const updateProgress = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const distance = scrollHeight - clientHeight;
      const progress = distance > 0 ? gsap.utils.clamp(0, 1, scrollTop / distance) : 0;
      link.hidden = scrollTop < 320;
      link.style.setProperty('--scroll-progress', `${progress * 100}%`);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    const resizeObserver = new ResizeObserver(updateProgress);
    resizeObserver.observe(document.body);
    resizeObserver.observe(document.documentElement);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add({ motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 700px)' }, (context) => {
      if (!context.conditions?.motion) return;

      // Keep native touch scrolling and smooth wheel input on desktop.
      const lenis = new Lenis({ autoRaf: true, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);

      const finishContactScroll = (event: MouseEvent) => {
        const link = event.composedPath().find((node) => node instanceof HTMLAnchorElement);
        if (link?.getAttribute('href') !== '#contact' || event.defaultPrevented ||
            event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        event.preventDefault();
        if (location.hash !== '#contact') history.pushState(null, '', '#contact');
        const tailStart = .65;
        const tailDuration = .35;
        const duration = tailStart + tailDuration;
        const decay = 6;
        lenis.scrollTo('#contact', {
          duration,
          easing: (progress) => {
            const elapsed = progress * duration;
            const remaining = Math.exp(-decay * elapsed);
            if (elapsed <= tailStart) return 1 - remaining;
            // Ease the last few pixels to zero while matching the incoming scroll speed.
            const t = (elapsed - tailStart) / tailDuration;
            return 1 - Math.exp(-decay * tailStart) * (1 - t) ** 2 * (1 + (2 - decay * tailDuration) * t);
          },
        });
      };
      window.addEventListener('click', finishContactScroll);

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

      return () => {
        window.removeEventListener('click', finishContactScroll);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, []);

  return null;
}
