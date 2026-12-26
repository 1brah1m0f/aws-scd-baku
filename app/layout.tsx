import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/geologica';
import './globals.css';
import { EVENT, dateText } from '@/lib/event';

const description = `${dateText}, ${EVENT.host}. Bulud, süni intellekt, DevOps və karyera üzrə tələbə konfransı.`;
const images = [{ url: '/cover.jpg', width: 2000, height: 1050, alt: EVENT.fullName }];
export const metadata: Metadata = { metadataBase: new URL(EVENT.url), title: EVENT.fullName, description, openGraph: { title: EVENT.fullName, description, images, locale: 'az_AZ', type: 'website' }, twitter: { card: 'summary_large_image', images } };
export const viewport: Viewport = { themeColor: '#131416' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="az" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
