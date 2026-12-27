import Header from './Header';
import Globe from './Globe';
import Countdown from './Countdown';
import Topics from './Topics';
import Program from './Program';
import Speakers from './Speakers';
import Quiz from './Quiz';
import ShareCard from './ShareCard';
import Sponsors from './Sponsors';
import Logos from './Logos';
import { EVENT, HALLS, Lang } from '@/lib/event';
import { T, dateText } from '@/lib/text';

export const Go = ({ url, text, soon }: { url: string; text: string; soon: string }) =>
  url ? <a className="btn hot" href={url} target="_blank" rel="noopener">{text}</a> : <span className="soon">{soon}</span>;

export default function Home({ lang }: { lang: Lang }) {
  const t = T[lang], nums = ['200–250', String(t.topics.list.length), String(HALLS.length), '1'], join = <Go url={EVENT.registerUrl} text={t.register} soon={t.hero.soon} />;
  return (
    <>
      <Header lang={lang} other={lang === 'az' ? '/en' : '/'} />
      <main id="top">
        <header className="hero">
          <div className="copy">
            <h1><span>AWS Student </span><span>Community Day</span></h1>
            <ul className="facts">
              <li><svg viewBox="0 0 24 24" aria-hidden><rect x="2.5" y="4.5" width="19" height="17" rx="3" /><path d="M2.5 10h19M7.5 2v5M16.5 2v5M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.7h.01M12 17.7h.01" /></svg>{dateText(lang)}</li>
              <li><svg viewBox="0 0 24 24" aria-hidden><path d="M12 22.5C9 18 4.5 14.5 4.5 9.3a7.5 7.5 0 0 1 15 0C19.5 14.5 15 18 12 22.5z" /><circle cx="12" cy="9.3" r="2.7" /></svg>{t.host}</li>
            </ul>
            <img className="city" src="/baki.svg" width={901} height={290} alt={t.hero.city} />
            <div className="act">{join}<a className="btn ghost" href="#proqram">{t.hero.see}</a></div>
            <Logos />
          </div>
          <Globe lang={lang} />
        </header>

        <section className="cd" aria-label={t.count.label}>
          <h2>{EVENT.date ? t.count.day : t.count.month}</h2>
          <Countdown units={t.count.units} label={t.count.label} />
        </section>

        <section className="band">
          <p className="big">{t.big}</p>
          <dl className="stats">{nums.map((n, i) => <div key={i}><dt>{t.stats[i]}</dt><dd>{n}</dd></div>)}</dl>
          <div className="three">{HALLS.map((h) => <div key={h}><h3>{t.halls[h][0]}</h3><p>{t.halls[h][1]}</p></div>)}</div>
        </section>

        <section className="band grey" id="movzular"><h2>{t.topics.title}</h2><Topics lang={lang} /></section>
        <section className="band" id="proqram"><h2>{t.prog.title}</h2><Program lang={lang} /></section>

        <section className="band grey" id="spikerler">
          <h2>{t.spk.title}</h2>
          <Speakers lang={lang} />
          <div className="strip">
            <div><h3>{t.spk.cta}</h3><p>{t.spk.text}</p></div>
            <Go url={EVENT.speakerUrl} text={t.spk.apply} soon={t.spk.soon} />
          </div>
        </section>

        <section className="band" id="evvel">
          <h2>{t.past.title}</h2>
          <div className="past">{t.past.list.map(([f, d, h, p, alt]) => (
            <article key={f}><img src={`/foto/${f}.webp`} alt={alt} width={1000} height={680} loading="lazy" /><time>{d}</time><h3>{h}</h3><p>{p}</p></article>
          ))}</div>
        </section>

        <section className="band orange" id="test">
          <div className="split"><div><h2>{t.quiz.title}</h2><p className="lead">{t.quiz.lead}</p></div><Quiz lang={lang} /></div>
        </section>

        <section className="band grey" id="kart"><ShareCard lang={lang} /></section>
        <section className="band dark" id="sponsorlar"><Sponsors lang={lang} /></section>

        <section className="venue" id="mekan">
          <div>
            <h2>{t.place.title}</h2>
            <p className="lead">{t.host}<br />{t.address}</p>
            <p>{t.place.text}</p>
            <a className="btn" href={EVENT.mapUrl} target="_blank" rel="noopener">{t.place.map}</a>
          </div>
          <iframe src={`${EVENT.mapEmbed}&hl=${lang}`} title={`${t.place.alt}: ${t.host}`} loading="lazy" />
        </section>

        <section className="band" id="suallar">
          <div className="split"><h2>{t.faq.title}</h2>
            <div>{t.faq.list.map(([q, a]) => <details key={q} name="faq"><summary>{q}<i aria-hidden /></summary><p>{a}</p></details>)}</div></div>
        </section>

        <section className="band dark last"><h2>{t.last[0]}</h2><p className="lead">{t.last[1]}</p>{join}</section>
      </main>
      <footer className="foot">
        <Logos />
        <nav aria-label={t.foot.label}><a href={lang === 'az' ? '/qaydalar' : '/en/rules'}>{t.rules.title}</a><a href={EVENT.luhive} target="_blank" rel="noopener">Luhive</a><a href="https://www.instagram.com/oyu.incubation/" target="_blank" rel="noopener">Instagram</a><a href="#top">{t.foot.top}</a></nav>
      </footer>
    </>
  );
}
