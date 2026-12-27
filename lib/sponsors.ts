// To add a sponsor: put a logo with a transparent background into public/logo/ and add a line here.
// `name` is only for logos that do not contain the name. w and h are the logo's own size:
// the page uses their proportions to give every logo the same weight, so crop empty space around the logo.
export type Sponsor = { id: string; logo: string; alt: string; w: number; h: number; name?: string; url?: string; text: string };

export const SPONSORS: Sponsor[] = [
  { id: 'luhive', logo: 'luhive.svg', alt: 'Luhive', w: 94, h: 19, url: 'https://luhive.com', text: 'A platform for communities and events' },
  { id: 'replit', logo: 'replit.svg', alt: '', w: 80, h: 96, name: 'Replit Baku', text: 'The Replit community in Baku' },
  { id: 'asc', logo: 'asc.svg', alt: 'Azerbaijan Startup Community', w: 626, h: 306, text: 'The startup community of Azerbaijan' },
];
