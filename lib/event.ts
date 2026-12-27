// Facts about the event. Wording lives in lib/text.ts.
export const EVENT = {
  name: 'AWS Student Community Day',
  fullName: 'AWS Student Community Day Odlar Yurdu',
  short: 'AWS SCD Odlar Yurdu',
  // Fill in when the day is known: '2027-04-15'. The counter then targets that day,
  // plans can be saved to a calendar, and search engines get the event data.
  date: '',
  month: '2027-04',
  url: 'https://aws-scd-baku.vercel.app',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Odlar+Yurdu+Universiteti+Bak%C4%B1',
  luhive: 'https://oyu.luhive.com',
  instagram: 'https://www.instagram.com/oyu.incubation/',
  // Point this at the event's own Luhive page once it exists
  registerUrl: 'https://oyu.luhive.com',
  // A form or mailto: link for companies. While empty, the sponsor button opens Instagram
  sponsorUrl: '',
};

// Midnight in Baku, so the counter changes with the calendar day
export const TARGET = `${EVENT.date || `${EVENT.month}-01`}T00:00:00+04:00`;
/** Calendar days until the event: 1 on the day before, 0 on the day itself. The page counter and the share cards show the same number. */
export const daysLeft = () => Math.max(0, Math.ceil((Date.parse(TARGET) - Date.now()) / 864e5));
export const at = (time: string) => Date.parse(`${EVENT.date || `${EVENT.month}-01`}T${time}:00+04:00`);

export type Hall = 'main' | 'ws' | 'second';
export const HALLS: Hall[] = ['main', 'ws', 'second'];

type Slot<Id> = {
  id: Id;
  from: string;
  to: string;
  hall: Hall;
  /** Open for hours: never clashes with another session */
  all?: boolean;
  /** Everyone goes, so the timetable stretches it over all halls */
  wide?: boolean;
};

// The function keeps the ids as exact strings, so typecheck fails when lib/text.ts misses the wording for one
const program = <Id extends string>(list: Slot<Id>[]) => list;

export const PROGRAM = program([
  { id: 'reg', from: '09:00', to: '10:00', hall: 'second', wide: true },
  { id: 'net', from: '10:00', to: '17:30', hall: 'second', all: true },
  { id: 'open', from: '10:00', to: '10:20', hall: 'main' },
  { id: 'key', from: '10:20', to: '11:00', hall: 'main' },
  { id: 'cloud', from: '11:10', to: '12:30', hall: 'main' },
  { id: 'ws1', from: '11:10', to: '12:30', hall: 'ws' },
  { id: 'lunch', from: '12:30', to: '13:30', hall: 'second', wide: true },
  { id: 'sls', from: '13:30', to: '14:50', hall: 'main' },
  { id: 'ws2', from: '13:30', to: '14:50', hall: 'ws' },
  { id: 'light', from: '15:00', to: '15:50', hall: 'main' },
  { id: 'panel', from: '16:00', to: '17:00', hall: 'main' },
  { id: 'end', from: '17:00', to: '17:30', hall: 'main' },
]);
export type Session = (typeof PROGRAM)[number];
export type SessionId = Session['id'];

/** Sessions that cannot be in one plan together with `s` */
export const clashes = (s: Session) =>
  s.all ? [] : PROGRAM.filter((o) => o.id !== s.id && !o.all && at(o.from) < at(s.to) && at(s.from) < at(o.to));
