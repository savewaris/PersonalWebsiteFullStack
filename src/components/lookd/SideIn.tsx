'use client';

import { motion } from 'framer-motion';

/** Enters once from the side; a plain fade under reduced motion. */
export function SideIn({ from = 'left', className, children }: { from?: 'left' | 'right'; className?: string; children: React.ReactNode }) {
  return (
    <motion.div
      data-enter
      className={className}
      initial={{ opacity: 0, x: from === 'left' ? -48 : 48 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
