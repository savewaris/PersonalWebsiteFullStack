import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import styles from './page.module.css';

export const revalidate = 0;

export default async function AdminDashboard() {
  const [
    skillsCount,
    projectsCount,
    experienceCount,
    educationCount,
    messagesCount,
    unreadMessagesCount,
    hobbiesCount,
    languagesCount,
    socialsCount,
    certificationsCount,
    pageViewsCount,
    clicksCount,
    recentSkills,
    recentProjects,
    recentExperience,
    recentEducation,
    recentCertifications,
    recentMessages,
    recentSocials,
  ] = await Promise.all([
    safeQuery(prisma.skill.count(), 0),
    safeQuery(prisma.project.count(), 0),
    safeQuery(prisma.experience.count(), 0),
    safeQuery(prisma.education.count(), 0),
    safeQuery(prisma.message.count(), 0),
    safeQuery(prisma.message.count({ where: { read: false } }), 0),
    safeQuery(prisma.hobby.count(), 0),
    safeQuery(prisma.language.count(), 0),
    safeQuery(prisma.socialLink.count(), 0),
    safeQuery(prisma.certification.count(), 0),
    safeQuery(prisma.pageView.count(), 0),
    safeQuery(prisma.clickEvent.count(), 0),
    safeQuery(prisma.skill.findMany({
      select: { id: true, name: true, proficiency: true },
      orderBy: { proficiency: 'desc' },
      take: 4,
    }), []),
    safeQuery(prisma.project.findMany({
      select: { id: true, title: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }), []),
    safeQuery(prisma.experience.findMany({
      select: { id: true, role: true, company: true },
      orderBy: { startDate: 'desc' },
      take: 3,
    }), []),
    safeQuery(prisma.education.findMany({
      select: { id: true, degree: true, institution: true },
      orderBy: { startDate: 'desc' },
      take: 3,
    }), []),
    safeQuery(prisma.certification.findMany({
      select: { id: true, title: true, issuer: true },
      orderBy: { issueDate: 'desc' },
      take: 3,
    }), []),
    safeQuery(prisma.message.findMany({
      select: { id: true, name: true, message: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }), []),
    safeQuery(prisma.socialLink.findMany({
      select: { id: true, platform: true, url: true },
      orderBy: { order: 'asc' },
      take: 3,
    }), []),
  ]);

  const cards = [
    {
      title: 'Analytics',
      count: pageViewsCount,
      countLabel: 'views',
      extraBadge: `${clicksCount.toLocaleString()} clicks`,
      extraBadgeNeutral: true,
      href: '/admin/analytics',
      items: [`${pageViewsCount} Pageviews recorded`, `${clicksCount} Outbound conversions`],
      emptyText: 'No telemetry recorded yet',
    },
    {
      title: 'Skills',
      count: skillsCount,
      href: '/admin/skills',
      items: recentSkills.map((s) => `${s.name} (${s.proficiency}%)`),
      emptyText: 'No skills added yet',
    },
    {
      title: 'Projects',
      count: projectsCount,
      href: '/admin/projects',
      items: recentProjects.map((p) => p.title),
      emptyText: 'No projects added yet',
    },
    {
      title: 'Experience',
      count: experienceCount,
      href: '/admin/experience',
      items: recentExperience.map((e) => `${e.role} at ${e.company}`),
      emptyText: 'No experience added yet',
    },
    {
      title: 'Education',
      count: educationCount,
      href: '/admin/education',
      items: recentEducation.map((e) => `${e.degree} (${e.institution})`),
      emptyText: 'No education added yet',
    },
    {
      title: 'Certifications',
      count: certificationsCount,
      href: '/admin/certifications',
      items: recentCertifications.map((c) => `${c.title} (${c.issuer})`),
      emptyText: 'No certifications added yet',
    },
    {
      title: 'Socials & Contact',
      count: socialsCount,
      href: '/admin/socials',
      items: recentSocials.map((s) => s.platform),
      emptyText: 'No social channels added',
    },
    {
      title: 'Messages',
      count: messagesCount,
      extraBadge: unreadMessagesCount > 0 ? `${unreadMessagesCount} unread` : undefined,
      href: '/admin/messages',
      items: recentMessages.map((m) => `${m.name}: ${m.message.slice(0, 30)}...`),
      emptyText: 'No messages yet',
    },
    {
      title: 'Hobbies & Interests',
      count: hobbiesCount + languagesCount,
      href: '/admin/hobbies',
      items: [`${hobbiesCount} Hobbies`, `${languagesCount} Languages`],
      emptyText: 'No personal entries',
    },
  ];

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Admin Overview</h1>
      <p className={styles.subtitle}>Manage your portfolio projects, skills, career history, social channels, and contact inquiries.</p>

      <div className={styles.statsGrid}>
        {cards.map((card) => (
          <Link key={card.title} href={card.href} prefetch={true} className={styles.statCard}>
            <div className={styles.cardHeader}>
              <h3>{card.title}</h3>
              <div style={{ display: 'flex', gap: '6px' }}>
                {card.extraBadge && (
                  <span className={styles.countBadge} style={'extraBadgeNeutral' in card ? undefined : { background: 'rgba(239, 68, 68, 0.2)', color: '#f87171' }}>
                    {card.extraBadge}
                  </span>
                )}
                <span className={styles.countBadge}>
                  {card.count.toLocaleString()}
                  {'countLabel' in card ? ` ${card.countLabel}` : ''}
                </span>
              </div>
            </div>
            <ul className={styles.previewList}>
              {card.items.length > 0 ? (
                card.items.map((item, idx) => <li key={idx} title={item}>{item}</li>)
              ) : (
                <li className={styles.emptyItem}>{card.emptyText}</li>
              )}
            </ul>
            <span className={styles.viewAll}>View all →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
