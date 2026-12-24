'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { SideIn } from '@/components/lookd/SideIn';
import { ProjectLightbox } from '@/components/ProjectLightbox';
import { ProjectLiveDemoModal } from '@/components/ProjectLiveDemoModal';
import { ArchitectureModal } from '@/components/ArchitectureModal';
import { ensureHttps } from '@/lib/url-utils';
import { hasActiveLiveDemo, isArchitectureProject, parseGalleryImages, parseProjectTags } from '@/domain/projects';
import { FaProjectDiagram, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import styles from '@/components/lookd/LookD.module.css';
import type { Experience, Project } from '@prisma/client';

interface ProjectsSectionProps {
  projects: Project[];
  experiences: Experience[];
}

const CATEGORIES = ['All', 'Web', 'Mobile', 'Data'] as const;
type Category = typeof CATEGORIES[number];

export function ProjectsSection({ projects, experiences }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedDemoProject, setSelectedDemoProject] = useState<Project | null>(null);
  const [selectedArchitectureProject, setSelectedArchitectureProject] = useState<Project | null>(null);

  const [activeLightbox, setActiveLightbox] = useState<{
    isOpen: boolean;
    images: string[];
    initialIndex: number;
    title: string;
  }>({
    isOpen: false,
    images: [],
    initialIndex: 0,
    title: '',
  });

  const collectGalleryImages = (project: Project): string[] => {
    const images: string[] = [];
    if (project.imageUrl) images.push(project.imageUrl);
    for (const part of parseGalleryImages(project.galleryImages)) {
      if (!images.includes(part)) images.push(part);
    }
    return images;
  };

  const handleOpenGallery = (project: Project, initialIndex = 0) => {
    const images = collectGalleryImages(project);
    if (images.length > 0) {
      setActiveLightbox({
        isOpen: true,
        images,
        initialIndex,
        title: project.title,
      });
    }
  };

  const categoryOf = (project: Project): Category => {
    const text = `${project.tags} ${project.title}`.toLowerCase();
    if (/mobile|flutter|dart|react native/.test(text)) return 'Mobile';
    if (/\b(data|sql|python|power bi)\b/.test(text)) return 'Data';
    return 'Web';
  };

  const rows = [
    ...projects.map((project) => ({ key: project.id, category: categoryOf(project), project, experience: null })),
    ...experiences
      .filter((e) => /data/i.test(e.role))
      .map((experience) => ({ key: experience.id, category: 'Data' as Category, project: null, experience })),
  ];
  const visible = rows.filter((r) => activeCategory === 'All' || r.category === activeCategory);

  return (
    <>
      <section id="projects" className={styles.block}>
        <h2 className={styles.title}>Recent work</h2>

        <div className={styles.chips} role="tablist" aria-label="Project Categories">
          {CATEGORIES.map((cat) => {
            if (cat !== 'All' && !rows.some((r) => r.category === cat)) return null;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                id={`project-tab-${cat}`}
                aria-selected={isActive}
                aria-controls="projects-panel"
                onClick={() => setActiveCategory(cat)}
                className={styles.chip}
              >
                {isActive && <motion.i layoutId="work-filter" className={styles.indicator} transition={{ duration: 0.25 }} />}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="projects-panel" aria-labelledby={`project-tab-${activeCategory}`}>
          <ul className={styles.list}>
            {visible.map(({ key, project, experience }, i) => {
              const side = i % 2 ? 'right' : 'left';
              if (!project) {
                return (
                  <li key={key}>
                    <SideIn from={side}>
                      <div className={styles.row}>
                        <div>
                          <h3>{experience.company}</h3>
                          <p>{experience.role}</p>
                        </div>
                      </div>
                    </SideIn>
                  </li>
                );
              }
              const demo = hasActiveLiveDemo(project) ? ensureHttps(project.demoUrl) : null;
              const repo = ensureHttps(project.repoUrl);
              const image = collectGalleryImages(project)[0];
              return (
                <li key={key}>
                  <SideIn from={side}>
                    <div className={styles.row}>
                      <div>
                        <h3>{project.title}</h3>
                        <p>{parseProjectTags(project.tags).slice(0, 3).join(', ')}</p>
                        <div className={styles.links}>
                          {isArchitectureProject(project) ? (
                            <button type="button" onClick={() => setSelectedArchitectureProject(project)} className={styles.link} data-track-event="project_architecture_modal">
                              <FaProjectDiagram aria-hidden /> Architecture
                            </button>
                          ) : demo && project.demoType === 'external' ? (
                            <a href={demo} target="_blank" rel="noopener noreferrer" className={styles.link} data-track-event="project_demo">
                              <FaExternalLinkAlt aria-hidden /> Live Demo
                            </a>
                          ) : demo ? (
                            <button type="button" onClick={() => setSelectedDemoProject(project)} className={styles.link} data-track-event="project_demo_modal">
                              <FaExternalLinkAlt aria-hidden /> Live Demo
                            </button>
                          ) : null}
                          {repo && (
                            <a href={repo} target="_blank" rel="noopener noreferrer" className={styles.link} data-track-event="project_repo" aria-label={`${project.title} on GitHub`}>
                              <FaGithub aria-hidden /> GitHub
                            </a>
                          )}
                        </div>
                      </div>
                      {image && (
                        <button type="button" className={styles.thumb} onClick={() => handleOpenGallery(project)} aria-label={`Open ${project.title} screenshots`}>
                          <Image src={image} alt="" width={224} height={152} />
                        </button>
                      )}
                    </div>
                  </SideIn>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Lightbox Screenshot Modal */}
      <ProjectLightbox
        isOpen={activeLightbox.isOpen}
        images={activeLightbox.images}
        initialIndex={activeLightbox.initialIndex}
        title={activeLightbox.title}
        onClose={() => setActiveLightbox((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Interactive Live Demo Modal */}
      <ProjectLiveDemoModal
        isOpen={Boolean(selectedDemoProject)}
        project={selectedDemoProject}
        onClose={() => setSelectedDemoProject(null)}
      />

      {/* Interactive Architecture & DDD Modal */}
      <ArchitectureModal
        isOpen={Boolean(selectedArchitectureProject)}
        project={selectedArchitectureProject}
        onClose={() => setSelectedArchitectureProject(null)}
      />
    </>
  );
}
