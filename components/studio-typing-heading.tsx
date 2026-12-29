'use client';

import {
  TypingText,
  TypingTextCursor,
} from '@animate-ui/react/primitives/texts/typing';
import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

const LINE_1 = 'A STUDIO FOR';
const LINE_2 = 'MAKING THINGS';
const LINE_3 = 'THAT MATTER';
const CHAR_MS = 55;
const LINE_1_DELAY = 0;
const LINE_2_DELAY = LINE_1.length * CHAR_MS + 90;
const LINE_3_DELAY = LINE_2_DELAY + LINE_2.length * CHAR_MS + 90;
const PERIOD_DELAY = LINE_3_DELAY + LINE_3.length * CHAR_MS + 60;
const REPEAT_PAUSE_MS = 5000;

export function StudioTypingHeading() {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' });
  const reduceMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [showPeriod, setShowPeriod] = useState(false);

  useEffect(() => {
    if (!inView || reduceMotion) {
      if (reduceMotion) setShowPeriod(true);
      return;
    }

    setShowPeriod(false);
    const periodTimer = window.setTimeout(() => setShowPeriod(true), PERIOD_DELAY);
    const repeatTimer = window.setTimeout(
      () => setCycle((c) => c + 1),
      PERIOD_DELAY + REPEAT_PAUSE_MS,
    );

    return () => {
      window.clearTimeout(periodTimer);
      window.clearTimeout(repeatTimer);
    };
  }, [cycle, inView, reduceMotion]);

  return (
    <h2 ref={ref} className="reveal">
      <TypingText
        key={`l1-${cycle}`}
        text={LINE_1}
        duration={CHAR_MS}
        delay={LINE_1_DELAY}
        inView
        inViewOnce
        inViewMargin="0px 0px -10% 0px"
      />
      <br />
      <span className="studio-line-indent">
        <TypingText
          key={`l2-${cycle}`}
          text={LINE_2}
          duration={CHAR_MS}
          delay={LINE_2_DELAY}
          inView
          inViewOnce
          inViewMargin="0px 0px -10% 0px"
        />
      </span>
      <br />
      <TypingText
        key={`l3-${cycle}`}
        text={LINE_3}
        duration={CHAR_MS}
        delay={LINE_3_DELAY}
        inView
        inViewOnce
        inViewMargin="0px 0px -10% 0px"
      >
        <span
          className="period"
          aria-hidden="true"
          style={{
            opacity: showPeriod ? 1 : 0,
            transition: 'opacity 0.2s ease',
          }}
        >
          .
        </span>
        <TypingTextCursor
          className="rounded-full"
          style={{
            height: '0.72em',
            width: '0.06em',
            marginLeft: '0.12em',
            transform: 'translateY(0.06em)',
            backgroundColor: 'var(--red)',
          }}
        />
      </TypingText>
    </h2>
  );
}
