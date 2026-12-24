'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './LookD.module.css';

const STOPS = [
  { id: 'hello', pose: 'thumb', say: "Hi! Scroll, I'll show you around." },
  { id: 'what-i-do', pose: 'point', say: 'Three things I do.' },
  { id: 'projects', pose: 'point', say: 'Recent work. Point at a row.' },
  { id: 'featured', pose: 'wave', say: 'This one is my favourite.' },
  { id: 'contact', pose: 'thumb', say: "Let's work together!" },
];

export function Guide() {
  const [stop, setStop] = useState(STOPS[0]);
  const [talking, setTalking] = useState(true);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const next = STOPS.find((s) => s.id === e.target.id);
          if (e.isIntersecting && next) {
            setStop(next);
            setTalking(true);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    STOPS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // the bubble leaves by itself so it does not sit on the text
  useEffect(() => {
    if (!talking) return;
    const t = setTimeout(() => setTalking(false), 3000);
    return () => clearTimeout(t);
  }, [talking, stop]);

  if (closed) return null;
  return (
    <aside className={styles.guide} aria-label="Guide">
      {talking && <p className={styles.say}>{stop.say}</p>}
      <button type="button" onClick={() => setClosed(true)} aria-label="Hide the guide">
        <Image key={stop.id} src={`/images/pose-${stop.pose}.png`} alt="" width={64} height={64} />
      </button>
    </aside>
  );
}
