import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const PHRASE_HOLD_MS = 4000;
const FADE_S = 0.45;

const fade = {
  duration: FADE_S,
  ease: [0.22, 1, 0.36, 1],
};

const phraseMotion = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
};

const PHRASES = [
  {
    id: "software-engineer",
    label: "Software Engineer · Backend & Systems",
  },
  {
    id: "network-security",
    label: "Network Security & IT · BSc ASTU (Distinction, 2026)",
  },
];

const AnimatedHeroSubtitle = () => {
  const reduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const cycleMs = PHRASE_HOLD_MS + FADE_S * 2000;

    const schedule = () => {
      timeoutRef.current = window.setTimeout(() => {
        setPhraseIndex((i) => (i + 1) % PHRASES.length);
        schedule();
      }, cycleMs);
    };

    timeoutRef.current = window.setTimeout(() => {
      setPhraseIndex(1);
      schedule();
    }, FADE_S * 1000 + PHRASE_HOLD_MS);

    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [reduceMotion]);

  const ariaLabel =
    "Software Engineer, Backend & Systems, Network Security & IT — BSc ASTU (Distinction, 2026)";

  const phrase = PHRASES[phraseIndex];

  return (
    <div
      className="hero-subtitle text-base sm:text-lg md:text-xl font-medium"
      role="text"
      aria-label={ariaLabel}
    >
      <div className="hero-subtitle-role-slot">
        {reduceMotion ? (
          <div className="space-y-1">
            <p className="hero-subtitle-role-text">
              Software Engineer · Backend &amp; Systems
            </p>
            <p className="hero-subtitle-role-text">
              Network Security &amp; IT · BSc ASTU (Distinction, 2026)
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={phrase.id}
              className="hero-subtitle-role-text leading-relaxed"
              {...phraseMotion}
              transition={fade}
              aria-live="polite"
            >
              {phrase.label}
            </motion.p>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default AnimatedHeroSubtitle;
