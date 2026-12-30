'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const sections = ['Work', 'Pricing', 'Studio', 'Services', 'Contact'];

export function Navigation({ onPricing = false }: { onPricing?: boolean }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const homeSection = (section: string) => `${onPricing ? '/' : ''}#${section}`;

  useEffect(() => {
    if (!open) return;

    document.body.classList.add('menu-open');
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const closeOnOutsideClick = (event: MouseEvent) => {
      const path = event.composedPath();
      if (path.some((element) => element === drawer.current || element === toggle.current)) return;
      setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('click', closeOnOutsideClick);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('click', closeOnOutsideClick);
    };
  }, [open]);

  return (
    <>
      <header className="nav">
        <a className="studio-logo" href={homeSection('top')} aria-label="WiseBuild home" onClick={() => setOpen(false)}>
          <span aria-hidden="true">W<span className="pixel-i">ı<i /></span>se<span className="studio-wordmark-tail">Bu<span className="pixel-i">ı<i /></span>ld</span></span>
        </a>
        <Link className="nav-pricing" inert={open} href="/pricing" aria-current={onPricing ? 'page' : undefined}>Pricing</Link>
        <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </header>
      <div ref={drawer} id="menu" inert={!open} aria-hidden={!open}>
        <AnimatePresence>
          {open && (
            <motion.nav className="nav-drawer" aria-label="Main navigation" data-lenis-prevent
              initial={{ x: reduce ? 0 : '100%', opacity: reduce ? 1 : 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: reduce ? 0 : '100%', opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.24, ease: 'easeOut' }}>
              {sections.map((section) => section === 'Pricing' ? (
                <Link key={section} href="/pricing" aria-current={onPricing ? 'page' : undefined} onClick={() => setOpen(false)}>
                  {section}
                </Link>
              ) : (
                <a key={section} href={homeSection(section.toLowerCase())} onClick={() => setOpen(false)}>
                  {section}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
