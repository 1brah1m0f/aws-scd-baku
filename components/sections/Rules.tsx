import Link from 'next/link';
import { T } from '@/lib/text';

export default function Rules() {
  const t = T.rules;
  return (
    <main className="band rules" id="top">
      <h1>{t.title}</h1>
      <p className="lead">{t.lead}</p>
      <ul>{t.list.map(([name, text]) => <li key={name}><h2>{name}</h2><p>{text}</p></li>)}</ul>
      <p>{t.end}</p>
      <Link className="btn" href="/">{t.home}</Link>
    </main>
  );
}
