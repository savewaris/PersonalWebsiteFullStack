'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './LookD.module.css';

export function HeroAvatar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tilt = (e: PointerEvent) => {
      if (ref.current) ref.current.style.transform = `rotate(${(e.clientX / window.innerWidth - 0.5) * 16}deg)`;
    };
    window.addEventListener('pointermove', tilt);
    return () => window.removeEventListener('pointermove', tilt);
  }, []);
  return (
    <div className={styles.band}>
      <div ref={ref} className={styles.face}>
        <Image src="/images/avatar-a.png" alt="Waris, drawn as a 3D character with a laptop" width={200} height={200} priority />
      </div>
    </div>
  );
}
