import type { Metadata } from 'next';
import { EVENT, Lang } from './event';
import { T, dateText } from './text';

export const meta = (l: Lang): Metadata => {
  const t = T[l], description = `${dateText(l)}, ${t.host}. ${t.desc}`, images = [{ url: l === 'az' ? '/cover.jpg' : '/cover-en.jpg', width: 2000, height: 1050, alt: EVENT.fullName }];
  return {
    metadataBase: new URL(EVENT.url), title: EVENT.fullName, description, alternates: { canonical: l === 'az' ? '/' : '/en', languages: { az: '/', en: '/en' } },
    openGraph: { title: EVENT.fullName, description, images, locale: l === 'az' ? 'az_AZ' : 'en_US', type: 'website' }, twitter: { card: 'summary_large_image', images },
  };
};
export const rulesMeta = (l: Lang): Metadata => ({ title: `${T[l].rules.title}, ${EVENT.name}`, alternates: { canonical: l === 'az' ? '/qaydalar' : '/en/rules', languages: { az: '/qaydalar', en: '/en/rules' } } });
