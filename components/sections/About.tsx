import { T } from '@/lib/text';
import s from './About.module.css';

export default function About() {
  const words = T.about.big.split(' ');
  return (
    <section className={`band ${s.about}`}>
      {/* each word lights up as the sentence scrolls past, see About.module.css */}
      <p className={s.big} style={{ '--n': words.length } as React.CSSProperties}>
        {words.map((w, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{w} </span>)}
      </p>
      <dl className={s.facts}>{T.about.facts.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    </section>
  );
}
