'use client';

import Image from 'next/image';
import { MotionConfig, motion } from 'framer-motion';
import styles from './LookD.module.css';

export function Featured() {
  return (
    <section id="featured" className={`${styles.block} ${styles.featured}`}>
      <h2 className={styles.title}>Featured project</h2>
      <p>Tiddy Studio, my NFC tag app</p>
      <MotionConfig reducedMotion="user">
      <motion.div
        className={styles.phone}
        initial={{ opacity: 0, rotateY: -55, rotateX: 12, y: 40 }}
        whileInView={{ opacity: 1, rotateY: -12, rotateX: 4, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        // damping ratio about 0.59: roughly 10% overshoot
        transition={{ type: 'spring', stiffness: 260, damping: 19 }}
      >
        <Image src="/images/tiddy-home.png" alt="Tiddy Studio home screen with saved song tags" width={390} height={813} />
      </motion.div>
      </MotionConfig>
    </section>
  );
}
