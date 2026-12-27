import { EVENT, Session, at } from './event';
import { T } from './text';

const stamp = (t: number) => new Date(t).toISOString().replace(/[-:]|\.\d+/g, '');
const esc = (text: string) => text.replace(/[\\;,]/g, '\\$&');

/** The format allows 75 bytes a line. 60 characters stay below that, the rest goes to the next line after a space */
const fold = (line: string) => line.replace(/.{60}(?=.)/gu, '$&\r\n ');

const calendar = (list: Session[]) => [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AWS SCD Baku//EN',
  ...list.flatMap((s) => [
    'BEGIN:VEVENT', `UID:${s.id}@aws-scd-baku`, `DTSTAMP:${stamp(Date.now())}`, `DTSTART:${stamp(at(s.from))}`, `DTEND:${stamp(at(s.to))}`,
    `SUMMARY:${esc(T.sessions[s.id][0])}`, `LOCATION:${esc(`${T.halls[s.hall][0]}, ${T.host}`)}`,
    `DESCRIPTION:${esc(`${EVENT.fullName}. ${T.sessions[s.id][1]}`)}`, 'END:VEVENT',
  ]),
  'END:VCALENDAR',
].map(fold).join('\r\n') + '\r\n';

/** Saves the chosen sessions as a calendar file */
export function downloadPlan(list: Session[]) {
  const url = URL.createObjectURL(new Blob([calendar(list)], { type: 'text/calendar' })), a = document.createElement('a');
  a.href = url; a.download = 'aws-scd-baku.ics'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
