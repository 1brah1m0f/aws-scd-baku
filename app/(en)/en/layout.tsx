import '@fontsource-variable/geologica';
import '../../globals.css';
import { meta } from '@/lib/meta';

export const metadata = meta('en');
export const viewport = { themeColor: '#131416' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
