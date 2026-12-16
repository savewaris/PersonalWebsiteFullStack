import { prisma } from '@/lib/prisma';
import type { SocialLink } from '@prisma/client';

export async function getSocialLinks(): Promise<SocialLink[]> {
  try {
    const socials = await prisma.socialLink.findMany({ where: { isVisible: true }, orderBy: { order: 'asc' } });
    if (socials.length === 0) {
      return [
        { id: '1', platform: 'GitHub', url: 'https://github.com/savewaris', icon: null, actionType: 'redirect', order: 1, isVisible: true, isFeatured: false, createdAt: new Date(), updatedAt: new Date() },
        { id: '2', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/waris-khamkaweepart/', icon: null, actionType: 'redirect', order: 2, isVisible: true, isFeatured: false, createdAt: new Date(), updatedAt: new Date() },
        { id: '3', platform: 'Instagram', url: 'https://www.instagram.com/save.waris/', icon: null, actionType: 'redirect', order: 3, isVisible: true, isFeatured: false, createdAt: new Date(), updatedAt: new Date() },
      ];
    }
    return socials;
  } catch (error) {
    console.error('[DATA_ERROR:socials]:', error);
    return [
      { id: '1', platform: 'GitHub', url: 'https://github.com/savewaris', icon: null, actionType: 'redirect', order: 1, isVisible: true, isFeatured: false, createdAt: new Date(), updatedAt: new Date() },
      { id: '2', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/waris-khamkaweepart/', icon: null, actionType: 'redirect', order: 2, isVisible: true, isFeatured: false, createdAt: new Date(), updatedAt: new Date() },
      { id: '3', platform: 'Instagram', url: 'https://www.instagram.com/save.waris/', icon: null, actionType: 'redirect', order: 3, isVisible: true, isFeatured: false, createdAt: new Date(), updatedAt: new Date() },
    ];
  }
}

/** Unfiltered real rows for Admin (no fallback seeds, hidden rows included). */
export async function getAllSocialLinks(): Promise<SocialLink[]> {
  try {
    return await prisma.socialLink.findMany({ orderBy: { order: 'asc' } });
  } catch (error) {
    console.error('[DATA_ERROR:allSocials]:', error);
    return [];
  }
}
