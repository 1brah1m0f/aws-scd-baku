import type { Metadata } from 'next';
import { EVENT } from './event';
import { T, dateText } from './text';

const description = `${dateText()}, ${T.host}, Baku. ${T.desc}`;
const images = [{ url: '/cover.jpg', width: 2000, height: 1050, alt: EVENT.fullName }];

export const siteMeta: Metadata = {
  metadataBase: new URL(EVENT.url),
  title: { default: EVENT.fullName, template: `%s, ${EVENT.name}` },
  description,
  alternates: { canonical: '/' },
  openGraph: { title: EVENT.fullName, description, images, locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image', images },
};

/** schema.org data. Search engines need an exact day, so there is none until EVENT.date is set. */
export const eventJsonLd = () => EVENT.date ? {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: EVENT.fullName,
  description: T.desc,
  startDate: `${EVENT.date}T09:00:00+04:00`,
  endDate: `${EVENT.date}T17:30:00+04:00`,
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  image: `${EVENT.url}/cover.jpg`,
  url: EVENT.url,
  location: { '@type': 'Place', name: T.host, address: T.address },
  organizer: { '@type': 'Organization', name: 'AWS SBG at OYU', url: EVENT.luhive },
} : null;
