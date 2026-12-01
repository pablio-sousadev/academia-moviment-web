'use client';

import React from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';

export const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 14,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      data-motion-reveal=""
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.38,
        delay,
        ease: EASE_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  index: number;
  className?: string;
}

export function StaggerItem({
  children,
  index,
  className = '',
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();
  const delay = Math.min(index * 0.06, 0.24);

  return (
    <motion.div
      data-motion-reveal=""
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.36,
        delay,
        ease: EASE_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
