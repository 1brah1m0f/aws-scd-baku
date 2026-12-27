import Header from './Header';
import type { Lang } from '@/lib/event';
import { T } from '@/lib/text';

export default function Rules({ lang }: { lang: Lang }) {
  const t = T[lang].rules;
  return (
    <>
      <Header lang={lang} other={lang === 'az' ? '/en/rules' : '/qaydalar'} />
      <main className="band rules">
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
        <ol>{t.list.map(([h, p]) => <li key={h}><h2>{h}</h2><p>{p}</p></li>)}</ol>
        <p>{t.end}</p>
        <a className="btn" href={lang === 'az' ? '/' : '/en'}>{t.home}</a>
      </main>
    </>
  );
}
