import { T } from '@/lib/text';
import s from './Faq.module.css';

export default function Faq() {
  return (
    <section className={`band ${s.faq}`} id="faq">
      <h2>{T.faq.title}</h2>
      <div>{T.faq.list.map(([q, a]) => <details key={q} name="faq"><summary>{q}<i aria-hidden /></summary><p>{a}</p></details>)}</div>
    </section>
  );
}
