import type { Metadata } from 'next';
import { AnalyticsBeacon } from '@/components/AnalyticsBeacon';
import { PostHogAnalytics } from '@/components/PostHogAnalytics';
import './globals.css';

function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://waris.dev';
  try {
    return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return new URL('https://waris.dev');
  }
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: 'Waris Khamkaweepart | Full Stack Developer & Agentic Architect',
  description:
    'Portfolio of Waris Khamkaweepart, a Full Stack Developer building pixel-perfect, accessible, and performant web applications.',
  keywords: ['Waris Khamkaweepart', 'Full Stack Developer', 'Software Engineer', 'React', 'Next.js', 'Portfolio'],
  openGraph: {
    title: 'Waris Khamkaweepart | Full Stack Developer',
    description: 'Building pixel-perfect, accessible, and performant web applications.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Waris Khamkaweepart Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Waris Khamkaweepart | Full Stack Developer',
    description: 'Building pixel-perfect, accessible, and performant web applications.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AnalyticsBeacon />
        <PostHogAnalytics />
        {children}
      </body>
    </html>
  );
}
