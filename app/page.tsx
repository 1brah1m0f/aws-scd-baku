import Header from '@/components/Header';
import Globe from '@/components/Globe';
import Countdown from '@/components/Countdown';
import Topics from '@/components/Topics';
import Program from '@/components/Program';
import Speakers from '@/components/Speakers';
import Quiz from '@/components/Quiz';
import ShareCard from '@/components/ShareCard';
import Logos from '@/components/Logos';
import { EVENT, TOPICS, dateText } from '@/lib/event';

const Link = ({ url, text, soon }: { url: string; text: string; soon: string }) =>
  url ? <a className="btn hot" href={url} target="_blank" rel="noopener">{text}</a> : <span className="soon">{soon}</span>;

const STATS = [['200–250', 'tələbə'], [String(TOPICS.length), 'mövzu'], ['2', 'paralel zal'], ['1', 'gün']];
const EXPECT = [
  ['Çıxışlar', 'AWS ilə işləyən mühəndislər real işdən danışır.'],
  ['Workshop', 'Noutbuku açıb Bedrock ilə öz köməkçini qurursan.'],
  ['Tələbə layihələri', 'Tələbələr qurduqlarını səhnədə 7 dəqiqəyə göstərir.'],
  ['Tanışlıq', 'Şirkətlər, məzunlar və başqa universitetlərin tələbələri ilə söhbət.'],
];
const PAST = [
  ['cyberai', 'Noyabr 2026', 'CyberAI Hackathon', 'Finalda 10 komanda, 6000 AZN mükafat.', 'CyberAI Hackathon iştirakçıları sertifikatlarla səhnədə'],
  ['gamejam', 'May 2026', 'GameDev Bootcamp', '6 həftə təlim, üç günlük yarış, 16 000 dollar mükafat fondu.', 'GameDev Bootcamp qalibləri çeklərlə səhnədə'],
  ['fireland', 'Noyabr 2025', 'FireLand Hackathon', '20 komanda, 80-dən çox tələbə, iki gün.', 'FireLand Hackathon iştirakçıları noutbuk arxasında'],
];
const OFFER = [
  ['Stend', 'Fasilələrdə tələbələrlə birbaşa söhbət'],
  ['Workshop', 'Öz texnologiyanız üzrə praktiki sessiya'],
  ['Səhnə', 'Açılışda təqdimat, paneldə iştirak'],
  ['Görünürlük', 'Loqo saytda, səhnədə, beyclərdə və postlarda'],
];
const FAQ = [
  ['Dəqiq tarix nə vaxt bilinəcək?', 'Tədbir apreldədir. Gün təsdiqlənən kimi burada və Luhive-də yazacağıq.'],
  ['Proqramlaşdırma bilməliyəm?', 'Xeyr. Bulud əsasları və karyera sessiyaları sıfırdan başlayanlar üçündür. Workshop üçün sadə kod oxuya bilmək kifayətdir.'],
  ['Nə gətirim?', 'Workshopa qatılacaqsansa, noutbuk və adapter. Qalan sessiyalar üçün heç nə lazım deyil.'],
  ['Bütün günü qalmalıyam?', 'Yox, proqramdan yalnız sənə lazım olan hissəyə gələ bilərsən.'],
];

export default function Page() {
  return (
    <>
      <Header />
      <main id="top">
        <header className="hero">
          <div className="copy">
            <h1><span>AWS Student </span><span>Community Day</span></h1>
            <p className="when">{dateText}</p>
            <p className="where">{EVENT.host}</p>
            <div className="act">
              <Link url={EVENT.registerUrl} text={EVENT.registerText} soon="Qeydiyyat tezliklə açılır" />
              <a className="btn ghost" href="#proqram">Proqrama bax</a>
            </div>
            <Logos />
          </div>
          <Globe />
        </header>

        <section className="cd" aria-label="Geri sayım">
          <h2>{EVENT.date ? 'Tədbirə qalıb' : 'Aprelə qalıb'}</h2>
          <Countdown />
        </section>

        <section className="band">
          <p className="big">Tələbələrin tələbələr üçün qurduğu bir günlük bulud konfransı.</p>
          <dl className="stats">{STATS.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
          <div className="four">{EXPECT.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
        </section>

        <section className="band grey" id="movzular"><h2>Mövzular</h2><Topics /></section>
        <section className="band" id="proqram"><h2>Proqram</h2><Program /></section>

        <section className="band grey" id="spikerler">
          <h2>Spikerlər</h2>
          <Speakers />
          <div className="strip">
            <div><h3>Sən də çıxış et</h3><p>AWS ilə nəsə qurmusansa, danış. Səhnə təcrübəsi şərt deyil, hazırlığa komanda kömək edir.</p></div>
            <Link url={EVENT.speakerUrl} text="Müraciət et" soon="Müraciət tezliklə açılır" />
          </div>
        </section>

        <section className="band" id="evvel">
          <h2>Odlar Yurdunda əvvəlki tədbirlər</h2>
          <div className="past">{PAST.map(([f, d, h, p, alt]) => (
            <article key={f}><img src={`/foto/${f}.webp`} alt={alt} width={1000} height={680} loading="lazy" /><time>{d}</time><h3>{h}</h3><p>{p}</p></article>
          ))}</div>
        </section>

        <section className="band orange" id="test">
          <div className="split"><div><h2>Buludu nə qədər bilirsən?</h2><p className="lead">5 sual, bir dəqiqə.</p></div><Quiz /></div>
        </section>

        <section className="band grey" id="kart"><ShareCard /></section>

        <section className="band dark" id="sponsorlar">
          <h2>Sponsorlar üçün</h2>
          <p className="lead">Tədbiri tələbələr təşkil edir. Maliyyə, yemək, hədiyyə, texnika və ya spiker ilə dəstək ola bilərsiniz.</p>
          <div className="four">{OFFER.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
          <Link url={EVENT.sponsorUrl} text="Sponsor ol" soon="Müraciət tezliklə açılır" />
        </section>

        <section className="venue" id="mekan">
          <div>
            <h2>Məkan</h2>
            <p className="lead">{EVENT.host}<br />{EVENT.address}</p>
            <p>Zal dəqiqləşəndə burada yazılacaq.</p>
            <a className="btn" href={EVENT.mapUrl} target="_blank" rel="noopener">Yolu göstər</a>
          </div>
          <iframe src={EVENT.mapEmbed} title={`Xəritə: ${EVENT.host}`} loading="lazy" />
        </section>

        <section className="band" id="suallar">
          <div className="split"><h2>Suallar</h2>
            <div>{FAQ.map(([q, a]) => <details key={q} name="faq"><summary>{q}<i aria-hidden /></summary><p>{a}</p></details>)}</div></div>
        </section>

        <section className="band dark last">
          <h2>Apreldə görüşərik</h2>
          <p className="lead">Luhive-də icmaya qoşul, tarix və qeydiyyat açılanda xəbəri ilk sən al.</p>
          <Link url={EVENT.registerUrl} text={EVENT.registerText} soon="Qeydiyyat tezliklə açılır" />
        </section>
      </main>
      <footer className="foot">
        <Logos />
        <nav aria-label="Alt menyu"><a href="/qaydalar">Davranış qaydaları</a><a href={EVENT.luhive} target="_blank" rel="noopener">Luhive</a><a href="https://www.instagram.com/oyu.incubation/" target="_blank" rel="noopener">Instagram</a><a href="#top">Yuxarı</a></nav>
      </footer>
    </>
  );
}
