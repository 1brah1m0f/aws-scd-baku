import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/geologica';
import './globals.css';
import { EVENT } from '@/lib/event';

const description = `${EVENT.dateText}, ${EVENT.timeText}. Odlar Yurdu Universitetində bulud, süni intellekt, DevOps və karyera üzrə tələbə konfransı.`;
export const metadata: Metadata = { title: EVENT.name, description, openGraph: { title: EVENT.name, description, locale: 'az_AZ', type: 'website' } };
export const viewport: Viewport = { themeColor: '#e8e8e4' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="az"><body>{children}</body></html>;
}
