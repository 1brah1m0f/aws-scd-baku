import '@fontsource-variable/geologica';
import '../globals.css';
import { meta } from '@/lib/meta';

export const metadata = meta('az');
export const viewport = { themeColor: '#131416' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="az" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
