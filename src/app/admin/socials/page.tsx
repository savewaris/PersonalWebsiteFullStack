import { getAllSocialLinks } from '@/lib/data';
import SocialsClient from './SocialsClient';

export default async function SocialsPage() {
  const socials = await getAllSocialLinks();
  return <SocialsClient initialSocials={socials} />;
}
