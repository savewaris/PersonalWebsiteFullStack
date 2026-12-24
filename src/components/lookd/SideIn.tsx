'use client';

import { MotionConfig, motion } from 'framer-motion';

/** Enters once from the side; a plain fade under reduced motion. */
export function SideIn({ from = 'left', className, children }: { from?: 'left' | 'right'; className?: string; children: React.ReactNode }) {
  return (
    // reducedMotion="user" drops the movement and keeps the fade, without a server/client mismatch
    <MotionConfig reducedMotion="user">
    <motion.div
      className={className}
      initial={{ opacity: 0, x: from === 'left' ? -48 : 48 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
    </MotionConfig>
  );
}
