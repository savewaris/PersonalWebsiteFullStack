import {
  getSkills,
  getProjects,
  getExperiences,
  getEducation,
  getHobbies,
  getInterests,
  getLanguages,
  getSocialLinks,
  getCertifications,
} from '@/lib/data';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { StaggerContainer } from '@/components/MotionWrappers';
import { HeroSection } from '@/components/sections/HeroSection';
import { RoleCards } from '@/components/lookd/RoleCards';
import { Featured } from '@/components/lookd/Featured';
import { Guide } from '@/components/lookd/Guide';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ExperienceEducationSection } from '@/components/sections/ExperienceEducationSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { LanguagesInterestsSection } from '@/components/sections/LanguagesInterestsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Fredoka, Nunito } from 'next/font/google';
import styles from './page.module.css';
import lookd from '@/components/lookd/LookD.module.css';

const display = Fredoka({ subsets: ['latin'], variable: '--font-display' });
const sans = Nunito({ subsets: ['latin'], variable: '--font-sans' });

export const revalidate = 0;

export default async function Home() {
  const [skills, projects, experiences, education, hobbies, interests, languages, socials, certifications] = await Promise.all([
    getSkills(),
    getProjects(),
    getExperiences(),
    getEducation(),
    getHobbies(),
    getInterests(),
    getLanguages(),
    getSocialLinks(),
    getCertifications(),
  ]);

  return (
    <div className={`${lookd.lookd} ${display.variable} ${sans.variable}`} style={{ fontFamily: 'var(--font-sans)' }}>
      <Navbar />
      <main className={styles.mainContent}>
        <div className={styles.page}>
          <HeroSection />
          <RoleCards />
          <ProjectsSection projects={projects} experiences={experiences} />
          <Featured />
          <StaggerContainer className={styles.bentoContainer}>
            <SkillsSection skills={skills} />
            <ExperienceEducationSection experiences={experiences} education={education} />
            <CertificationsSection certifications={certifications} />
            <LanguagesInterestsSection languages={languages} hobbies={hobbies} interests={interests} />
            <ContactSection socials={socials} />
          </StaggerContainer>
        </div>
      </main>
      <Footer socials={socials} />
      <Guide />
    </div>
  );
}
