import { EVENT } from '@/lib/event';
import { T } from '@/lib/text';

type Props = { url?: string; text?: string; soon?: string; className?: string };

/** A link button, or a plain note while the link in lib/event.ts is still empty */
export default function Join({ url = EVENT.registerUrl, text = T.register, soon = T.hero.soon, className = 'btn hot' }: Props) {
  return url ? <a className={className} href={url} target="_blank" rel="noopener">{text}</a> : <span className="soon">{soon}</span>;
}
