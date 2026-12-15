import type { Transition } from "framer-motion";

/**
 * Motion tokens aligned with Page 16 of the Dudik Bookkeeping Solutions wireframe:
 * - Fade up: 500 to 700ms
 * - Stagger: 100 to 150ms
 * - Hover: 200 to 300ms
 * - Accordion: 250 to 350ms
 * - Easing: cubic-bezier(0.22, 1, 0.36, 1)
 * - Properties: opacity and transform only
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATIONS = {
  fadeUp: 0.6,
  stagger: 0.12,
  hover: 0.25,
  accordion: 0.3,
} as const;

export const fadeUpTransition: Transition = {
  duration: MOTION_DURATIONS.fadeUp,
  ease: MOTION_EASE,
};

export const hoverTransition: Transition = {
  duration: MOTION_DURATIONS.hover,
  ease: MOTION_EASE,
};

export const accordionTransition: Transition = {
  duration: MOTION_DURATIONS.accordion,
  ease: MOTION_EASE,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;
