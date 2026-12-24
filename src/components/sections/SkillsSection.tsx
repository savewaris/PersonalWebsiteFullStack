'use client';

import { useState } from 'react';
import { StaggerItem } from '@/components/MotionWrappers';
import { PortfolioIcon } from '@/components/PortfolioIcon';
import styles from '@/app/page.module.css';
import type { Skill } from '@prisma/client';

interface SkillsSectionProps {
  skills: Skill[];
}

const INITIAL_COUNT = 8;

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const sorted = [...skills].sort((a, b) => b.proficiency - a.proficiency);
  const visible = expanded ? sorted : sorted.slice(0, INITIAL_COUNT);
  const hiddenCount = sorted.length - INITIAL_COUNT;

  return (
    <StaggerItem id="skills" className={`${styles.bentoItem} ${styles.span4}`}>
      <h2 className={styles.bentoTitle}>Core Skills</h2>
      <div
        id="skills-list"
        className={styles.skillsGrid}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '16px' }}
      >
        {visible.map((skill) => (
          <div key={skill.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PortfolioIcon name={skill.name} icon={skill.icon} category={skill.category} size={16} />
                <span>{skill.name}</span>
              </span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{skill.proficiency}%</span>
            </div>
            <div
              className={styles.progressBar}
              role="progressbar"
              aria-label={`${skill.name} proficiency`}
              aria-valuenow={skill.proficiency}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className={styles.progressFill} style={{ width: `${skill.proficiency}%` }} />
            </div>
          </div>
        ))}
      </div>
      {hiddenCount > 0 && (
        <button
          type="button"
          className={styles.skillsToggle}
          aria-expanded={expanded}
          aria-controls="skills-list"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? 'Show fewer skills' : `Show all ${sorted.length} skills`}
        </button>
      )}
    </StaggerItem>
  );
}
