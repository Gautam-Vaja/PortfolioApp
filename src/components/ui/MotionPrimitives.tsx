import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ScrollRevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  yOffset?: number;
  children: React.ReactNode;
}

export function ScrollReveal({
  delay = 0,
  yOffset = 20,
  className,
  children,
  ...rest
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps extends HTMLMotionProps<'div'> {
  stagger?: number;
  children: React.ReactNode;
}

export function StaggerGrid({
  stagger = 0.06,
  className,
  children,
  ...rest
}: StaggerGridProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
}

export function StaggerCard({ className, children, ...rest }: StaggerCardProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
