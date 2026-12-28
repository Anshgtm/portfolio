'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const sections = ['Work', 'Studio', 'Services', 'Contact'];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    document.body.classList.add('menu-open');
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <header className="nav">
        <a className="studio-logo" href="#top" aria-label="WiseStudio home" onClick={() => setOpen(false)}>
          <span aria-hidden="true">W<span className="pixel-i">ı<i /></span>se<span className="studio-wordmark-tail">Stud<span className="pixel-i">ı<i /></span>o</span></span>
        </a>
        <a href="#work" onClick={() => setOpen(false)}>Work</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </header>
      <div id="menu" inert={!open} aria-hidden={!open}>
        <AnimatePresence>
          {open && (
            <motion.div className="menu" data-lenis-prevent
              initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}>
              <div className="menu-inner">
                <span>INDEPENDENT WEB STUDIO / 01—03</span>
                <nav aria-label="Main navigation">
                  {sections.map((section, index) => (
                    <a key={section} href={`#${section.toLowerCase()}`} onClick={() => setOpen(false)}>
                      {section} <sup>0{index + 1}</sup>
                    </a>
                  ))}
                </nav>
                <p>Two people making good things for the web.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
