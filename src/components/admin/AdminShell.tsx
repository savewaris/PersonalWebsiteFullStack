'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes } from 'react-icons/fa';
import { AdminSidebarNav } from '@/components/admin/AdminSidebarNav';
import styles from '@/app/admin/AdminLayout.module.css';

/** Admin chrome: desktop sidebar, and on phones a top bar with a slide-in menu (design G-01). */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigating (render-time adjustment, no effect needed).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className={styles.adminContainer} data-admin-root>
      <header className={styles.mobileBar}>
        <button
          type="button"
          className={styles.menuButton}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="admin-sidebar"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
        <span className={styles.mobileTitle}>Portfolio Admin</span>
      </header>
      {open && <div className={styles.scrim} aria-hidden="true" onClick={() => setOpen(false)} />}
      <aside id="admin-sidebar" className={`${styles.sidebar} ${open ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <h2>Portfolio Admin</h2>
        </div>
        <AdminSidebarNav />
      </aside>
      <main className={styles.content}>{children}</main>
    </div>
  );
}
