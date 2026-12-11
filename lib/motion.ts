import type { Variants } from "framer-motion";

// Shared framer-motion variants. Every variant uses the "hidden" and "show"
// states, so pair them with initial="hidden" and animate/whileInView="show".

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25, // change this for faster/slower staggering
    },
  },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.75 } },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75 } },
};

// Slower, delayed versions of the fades above, for elements that animate on
// their own rather than as part of a stagger.
export function delayedFadeInRight(delay = 0.5): Variants {
  return {
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0, transition: { duration: 1, delay } },
  };
}

export function delayedFadeInUp(delay = 0.5): Variants {
  return {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 1, delay } },
  };
}
