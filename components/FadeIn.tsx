"use client";
import { motion } from "framer-motion";
import {
  fadeInRight,
  staggerContainer,
  delayedFadeInRight,
} from "@/lib/motion";

// Client-only animation wrappers, so pages can stay Server Components
// (and export `metadata`) while still animating on load.

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  // Instead of fading in as one block, reveal each <FadeInItem> child in turn.
  stagger?: boolean;
};

export default function FadeIn({
  children,
  className,
  delay = 0.1,
  stagger = false,
}: FadeInProps) {
  const fade = delayedFadeInRight(delay);
  return (
    <motion.div
      variants={stagger ? staggerContainer : fade}
      initial="hidden"
      animate="show"
      className={className}
    >
      {children}
    </motion.div>
  );
}

// One step of a staggered <FadeIn stagger> container.
export function FadeInItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={fadeInRight} className={className}>
      {children}
    </motion.div>
  );
}
