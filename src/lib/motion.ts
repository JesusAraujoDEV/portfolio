import type { Transition, Variants } from "framer-motion";

/**
 * Central motion vocabulary. Before this module the expo-out ease was
 * copy-pasted into 8+ components; now it lives here so entrances feel
 * consistent and can be tuned in one place.
 *
 * Timing follows Emil Kowalski's rules of web animation: motion should feel
 * fast and purposeful. UI feedback lands in ~150-250ms, entrances in
 * ~350-450ms. Never linear (except continuous loops like marquees). Only
 * transform/opacity so nothing triggers layout.
 */

/** Expo-out. The signature curve: quick start, soft settle. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** Snappier ease for hover/press feedback — lands faster, no overshoot. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  /** Micro feedback: hovers, taps, cursor label. */
  fast: 0.18,
  /** Standard UI transitions: modals, toggles. */
  base: 0.32,
  /** Content entrances revealing on scroll. */
  entrance: 0.42,
} as const;

/** Spring for the custom cursor — high stiffness, low mass = snappy follow. */
export const CURSOR_SPRING: Transition = {
  type: "spring",
  damping: 28,
  stiffness: 1200,
  mass: 0.15,
};

/** Spring for layout swaps (project panels reflowing into new slots). */
export const LAYOUT_SPRING: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 32,
};

/**
 * Shared scroll-reveal: fade + short translate-Y. Kept short (16px) and quick
 * (420ms) so sections feel crisp rather than drifty. Consumed by <Reveal/>.
 */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.entrance, ease: EASE },
  },
};

/** Container that staggers its children on entrance. */
export const staggerContainer = (stagger = 0.06, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

/** A single staggered child: rises into place. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.entrance, ease: EASE },
  },
};

/** Masked slide-up (parent must clip overflow) for headline reveals. */
export const maskRise: Variants = {
  hidden: { y: "100%" },
  show: { y: "0%", transition: { duration: 0.6, ease: EASE } },
};
