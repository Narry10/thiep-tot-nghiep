"use client";

import { motion, type Variants } from "motion/react";

export type RevealVariant = "up" | "zoom" | "left" | "right";

const EASE = [0.2, 0.8, 0.2, 1] as const;

const hidden: Record<RevealVariant, Record<string, number>> = {
  up: { opacity: 0, y: 40 },
  zoom: { opacity: 0, scale: 0.92 },
  left: { opacity: 0, x: -40 },
  right: { opacity: 0, x: 40 },
};

interface RevealProps {
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

/** Hiện dần khi cuộn tới (thay cho IntersectionObserver + .reveal) */
export function Reveal({ variant = "up", delay = 0, className, children }: RevealProps) {
  const variants: Variants = {
    hidden: hidden[variant],
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: 1, ease: EASE, delay },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}
