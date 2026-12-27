import { preload } from 'react-dom';
import './globals.css';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { siteMeta } from '@/lib/meta';
import { T } from '@/lib/text';

export const metadata = siteMeta;
export const viewport = { themeColor: '#131416' };

export default function Layout({ children }: { children: React.ReactNode }) {
  preload('/fonts/geologica-latin.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#top">{T.skip}</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
