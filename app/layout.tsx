import type { Metadata, Viewport } from 'next';
import './styles/fonts.css';
import './styles/base.css';
import './styles/header.css';
import './styles/sections.css';
import './styles/projects.css';
import './styles/navigator.css';
import './styles/extras.css';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const site = `https://alina-eng-art.github.io${base}/`;
const title = 'Аліна // dev — фулстек-розробниця';
const description = 'Фронтенд, бекенд і фулстек-проєкти: React, Vue, Next.js, Node.js, NestJS.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: 'website', title, description, url: site, images: [`${site}og-image.png`] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: `${base}/favicon.svg` },
};
export const viewport: Viewport = { themeColor: '#070913' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
