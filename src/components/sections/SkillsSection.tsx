import { StaggerItem } from '@/components/MotionWrappers';
import { PortfolioIcon } from '@/components/PortfolioIcon';
import styles from '@/app/page.module.css';
import { Skill } from '@prisma/client';

interface SkillsSectionProps {
  skills: Skill[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <StaggerItem id="skills" className={`${styles.bentoItem} ${styles.span2}`}>
      <h2 className={styles.bentoTitle}>Core Skills</h2>
      <div className={styles.bentoScrollArea} style={{ maxHeight: '300px' }} tabIndex={0} role="region" aria-label="Core skills list">
        <div className={styles.skillsGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '16px' }}>
          {skills.map((skill) => (
            <div key={skill.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <PortfolioIcon name={skill.name} icon={skill.icon} category={skill.category} size={16} />
                  <span>{skill.name}</span>
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{skill.proficiency}%</span>
              </div>
              <div className={styles.progressBar} role="progressbar" aria-label={`${skill.name} proficiency`} aria-valuenow={skill.proficiency} aria-valuemin={0} aria-valuemax={100}>
                <div className={styles.progressFill} style={{ width: `${skill.proficiency}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </StaggerItem>
  );
}
