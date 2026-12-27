'use client';
import DotField from '../dots/DotField';
import { ICONS } from '../dots/icons';
import Join from '../Join';
import { EVENT, PROGRAM } from '@/lib/event';
import { word } from '@/lib/raster';
import { SPEAKERS } from '@/lib/speakers';
import { T } from '@/lib/text';
import s from './Speakers.module.css';

const dots = { gap: (w: number) => w / 34, ink: '#131416', dim: '#cfd0cb', hot: '#f04e00', className: 'fill' };

const SITES: Record<string, string> = { 'linkedin.com': 'LinkedIn', 'github.com': 'GitHub', 'instagram.com': 'Instagram', 'x.com': 'X', 'youtube.com': 'YouTube', 'medium.com': 'Medium' };
/** "LinkedIn" for a profile there, otherwise the address itself: "example.com" */
const site = (url: string) => {
  const host = new URL(url).hostname.replace(/^www\./, '');
  return SITES[host.split('.').slice(-2).join('.')] || host;
};
const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('');

export default function Speakers() {
  const t = T.spk;
  return (
    <section className="band" id="speakers">
      <h2>{t.title}</h2>
      <ul className={s.list} data-one={SPEAKERS.length === 1 || undefined}>
        {SPEAKERS.map((p) => {
          const talk = PROGRAM.find((x) => x.id === p.session);
          return (
            <li key={p.name}>
              <div className={s.photo}>
                {p.photo ? <img src={p.photo} alt={p.name} width={600} height={750} loading="lazy" /> : <DotField id={p.name} paint={word(initials(p.name), 0.8)} {...dots} />}
              </div>
              <div className={s.who}>
                <h3>{p.name}</h3>
                <p>{p.role}</p>
                {p.link && <a href={p.link} target="_blank" rel="noopener">{site(p.link)}</a>}
                <p className={s.talk}>{p.topic || (talk ? T.sessions[talk.id][0] : t.soon)}</p>
                {talk && <a href="#schedule">{talk.from}, {T.halls[talk.hall][0]}</a>}
              </div>
            </li>
          );
        })}
        <li className={s.more}>
          <div className={s.mic}><DotField id="mic" paint={ICONS.mic} {...dots} /></div>
          <div className={s.who}>
            <h3>{t.more}</h3>
            <p>{t.moreText}</p>
            <div className={s.follow}><Join url={EVENT.luhive} text={t.follow} className="btn" /></div>
          </div>
        </li>
      </ul>
    </section>
  );
}
