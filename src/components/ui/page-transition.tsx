'use client';

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { type ReactNode } from 'react';
import { isDirectContentPath } from '@/lib/direct-content-path';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Smooth page transition wrapper using framer-motion.
 * Wraps children with a fade + subtle slide animation on route changes.
 * Duration kept at 200ms to stay under the 200ms feedback threshold.
 * Respects prefers-reduced-motion (IS 5568 / WCAG 2.3.3).
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  // Direct-content routes and reduced-motion users skip route transitions.
  if (prefersReducedMotion || isDirectContentPath(pathname)) {
    return <div key={pathname}>{children}</div>;
  }

  return (
    // Keep the first server-rendered page visible, including when hydration
    // switches to the unanimated branch for a reduced-motion browser.
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
