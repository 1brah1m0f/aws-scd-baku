// Sponsorlar. Yenisini əlavə etmək üçün loqonu public/logo/ qovluğuna qoy və siyahıya sətir yaz.
// url boşdursa, kart link olmur. name yalnız loqonun içində ad yoxdursa yazılır, w və h loqonun ölçüsüdür
import type { Lang } from './event';
export type Sponsor = { id: string; logo: string; alt: string; w: number; h: number; name?: string; tall?: boolean; url?: string; text: Record<Lang, string> };
export const SPONSORS: Sponsor[] = [
  { id: 'luhive', logo: 'luhive.webp', alt: 'Luhive', w: 450, h: 92, url: 'https://luhive.com', text: { az: 'İcmalar və tədbirlər üçün platforma', en: 'A platform for communities and events' } },
  { id: 'replit', logo: 'replit.svg', alt: '', w: 80, h: 96, name: 'Replit Baku', text: { az: 'Replit-in Bakıdakı icması', en: 'The Replit community in Baku' } },
  { id: 'asc', logo: 'asc.svg', alt: 'Azerbaijan Startup Community', w: 626, h: 306, tall: true, text: { az: 'Azərbaycanın startap icması', en: 'The startup community of Azerbaijan' } },
];
