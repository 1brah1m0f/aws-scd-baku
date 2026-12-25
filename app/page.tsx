import Header from '@/components/Header';
import Countdown from '@/components/Countdown';
import Topics from '@/components/Topics';
import Program from '@/components/Program';
import Speakers from '@/components/Speakers';
import ShareCard from '@/components/ShareCard';
import { EVENT, PROGRAM } from '@/lib/event';

const Link = ({ url, text, soon }: { url: string; text: string; soon: string }) =>
  url ? <a className="btn" href={url} target="_blank" rel="noopener">{text}</a> : <span className="soon">{soon}</span>;

const z = (s: string) => new Date(s).toISOString().replace(/[-:]|\.\d+/g, '');
const gcal = `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: EVENT.name, dates: `${z(EVENT.start)}/${z(EVENT.end)}`, location: EVENT.place })}`;

const OFFER = [
  ['Stend', 'Fasilələrdə tələbələrlə birbaşa söhbət, CV toplamaq'],
  ['Workshop', 'Öz texnologiyanız üzrə praktiki sessiya'],
  ['Səhnə', 'Açılışda təqdimat, paneldə iştirak'],
  ['Görünürlük', 'Loqo saytda, səhnədə, beyclərdə və paylaşımlarda'],
];
const FAQ = [
  ['Proqramlaşdırma bilməliyəm?', 'Xeyr. Bulud əsasları və karyera sessiyaları sıfırdan başlayanlar üçündür. Workshop üçün sadə kod oxuya bilmək kifayətdir.'],
  ['Nə gətirim?', 'Workshopa qatılacaqsansa, noutbuk və adapter.'],
  ['Harada keçiriləcək?', `${EVENT.place}. Zal dəqiqləşəndə burada yazılacaq.`],
  ['Bütün günü qalmalıyam?', 'Yox, proqramdan yalnız sənə lazım olan hissəyə gələ bilərsən.'],
];

export default function Page() {
  return (
    <>
      <Header />
      <main id="top">
        <header className="hero">
          <div className="top">
            <h1>{EVENT.name}</h1>
            <dl>
              <div><dt>Tarix</dt><dd>{EVENT.dateText}</dd></div>
              <div><dt>Başlayır</dt><dd>{EVENT.timeText}</dd></div>
              <div><dt>Məkan</dt><dd><a href={EVENT.mapUrl} target="_blank" rel="noopener">{EVENT.place}</a></dd></div>
            </dl>
          </div>
          <Countdown />
          <div className="act">
            <Link url={EVENT.registerUrl} text={EVENT.registerText} soon="Qeydiyyat tezliklə açılır" />
            <a className="btn line" href={gcal} target="_blank" rel="noopener">Təqvimə əlavə et</a>
            {EVENT.registerNote && <p className="note">{EVENT.registerNote}</p>}
          </div>
        </header>

        <section className="band ink">
          <p className="big">Bir gün, 200–250 tələbə. Səhər AWS ilə işləyənləri dinləyirsən, günorta noutbuku açıb özün qurursan, axşam şirkətlərlə danışırsan.</p>
        </section>

        <section className="band" id="movzular"><h2>Mövzular</h2><Topics /></section>
        <section className="band grey" id="proqram"><h2>Proqram</h2><Program /></section>
        <section className="band" id="spikerler"><h2>Spikerlər</h2><Speakers /></section>

        <section className="band grey two" id="muraciet">
          <div>
            <h2>Spiker yerləri açıqdır</h2>
            <p className="lead">AWS ilə nəsə qurmusansa və ya karyera yolunu bölüşmək istəyirsənsə, müraciət et. Səhnə təcrübəsi şərt deyil, çıxışı hazırlamağa komanda kömək edir.</p>
            <Link url={EVENT.speakerUrl} text="Müraciət et" soon="Müraciət tezliklə açılır" />
          </div>
          <ul className="rows">{PROGRAM.filter((s) => s.open).map((s) => <li key={s.id}><time>{s.from}</time><b>{s.title}</b><span>açıq</span></li>)}</ul>
        </section>

        <section className="band" id="kart"><ShareCard /></section>

        <section className="band ink two" id="sponsorlar">
          <div>
            <h2>Sponsorlar üçün</h2>
            <p className="lead">Tədbiri tələbələr təşkil edir. Dəstək maliyyə, məkan, yemək, hədiyyə və ya spiker şəklində ola bilər.</p>
            <Link url={EVENT.sponsorUrl} text="Sponsor ol" soon="Müraciət tezliklə açılır" />
          </div>
          <ul className="rows wide">{OFFER.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ul>
        </section>

        <section className="band two" id="suallar">
          <h2>Suallar</h2>
          <div>{FAQ.map(([q, a]) => <details key={q} name="faq"><summary>{q}<i aria-hidden /></summary><p>{a}</p></details>)}</div>
        </section>
      </main>
      <footer className="foot"><span>{EVENT.host}</span><span>{EVENT.dateText}, {EVENT.timeText}</span><a href="https://oyu.luhive.com" target="_blank" rel="noopener">Luhive səhifəmiz</a><a href="#top">Yuxarı</a></footer>
    </>
  );
}
