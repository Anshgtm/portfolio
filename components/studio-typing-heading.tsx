'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

const LINES = ['A STUDIO FOR', 'MAKING THINGS', 'THAT MATTER'];
const CHAR_MS = 65;
const CURSOR_BLINK_MS = 1430;
const TOTAL_LETTERS = LINES.join('').length;

export function StudioTypingHeading() {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const [typed, setTyped] = useState(0);
  const [cursorHidden, setCursorHidden] = useState(false);
  const finished = typed > TOTAL_LETTERS;

  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let count = 0;
    let hideCursorTimer: number | undefined;
    const timer = window.setInterval(() => {
      count += 1;
      setTyped(count);
      if (count > TOTAL_LETTERS) {
        window.clearInterval(timer);
        hideCursorTimer = window.setTimeout(() => setCursorHidden(true), CURSOR_BLINK_MS);
      }
    }, CHAR_MS);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(hideCursorTimer);
    };
  }, [inView]);

  let lineStart = 0;

  return (
    <h2 ref={ref} className="reveal" aria-label={LINES.join(' ') + '.'}>
      {LINES.map((line, index) => {
        const visibleLetters = Math.max(0, Math.min(typed - lineStart, line.length));
        const lastLine = index === LINES.length - 1;
        const showCursor = inView && !finished && typed >= lineStart &&
          (visibleLetters < line.length || lastLine);
        lineStart += line.length;

        return (
          <span key={line} aria-hidden="true" className="studio-typing-line">
            <span className={index === 1 ? 'studio-line-indent' : undefined}>
              {line.slice(0, visibleLetters)}
              {showCursor && <span className="studio-typing-cursor" />}
              <span className="studio-typing-pending">{line.slice(visibleLetters)}</span>
              {lastLine && <span className={finished ? 'period' : 'period studio-typing-pending'}>.</span>}
              {lastLine && finished && !cursorHidden && (
                <span className="studio-typing-cursor studio-typing-cursor-blink" />
              )}
            </span>
          </span>
        );
      })}
    </h2>
  );
}
