import Link from 'next/link';
import { ResumeDownloadButton } from '@/components/ResumeDownloadButton';
import { HeroAvatar } from '@/components/lookd/HeroAvatar';
import { getActiveResumes } from '@/lib/data/resumes';
import styles from '@/components/lookd/LookD.module.css';

export async function HeroSection() {
  const activeResumes = await getActiveResumes();
  const serializedResumes = activeResumes.map((r) => ({
    id: r.id,
    title: r.title,
    roleCategory: r.roleCategory,
    fileUrl: r.fileUrl,
    fileName: r.fileName,
    isPrimary: r.isPrimary,
  }));

  return (
    <section id="hello" className={`${styles.block} ${styles.hero}`}>
      <HeroAvatar />
      <h1 className={styles.hello}>Hi, my name is <span>Waris</span>.</h1>
      <p className={styles.lead}>I build web apps, mobile apps and dashboards.</p>
      <div className={styles.actions}>
        <Link href="#contact" className={`${styles.btn} ${styles.primary}`}>Start a project</Link>
        <span className={styles.cv}>
          <ResumeDownloadButton initialResumes={serializedResumes} />
        </span>
      </div>
    </section>
  );
}
