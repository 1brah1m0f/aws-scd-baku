// All wording on the site.
import { EVENT, SessionId, TARGET } from './event';

export const T = {
  month: 'April 2027',
  host: 'Odlar Yurdu University',
  address: '13 Koroglu Rahimov Street, Baku',
  register: 'Join on Luhive',
  desc: 'An AWS day run by students: cloud, AI, DevOps and careers.',
  skip: 'Skip to content',
  nav: {
    label: 'Main menu', join: 'Join', open: 'Menu', close: 'Close',
    links: { schedule: 'Schedule', speakers: 'Speakers', sponsors: 'Sponsors', venue: 'Venue', faq: 'FAQ' },
  },
  hero: {
    see: 'See the schedule', soon: 'Registration opens soon', tba: 'day to be announced',
    city: 'Baku skyline: Ismailiyya Palace, Maiden Tower, Flame Towers and Heydar Aliyev Center',
    globe: 'Globe with lines from Baku to AWS regions around the world',
    here: 'Baku, we are here', pause: 'Pause the globe', play: 'Spin the globe',
    flames: 'Light up the Flame Towers', by: 'Organised by Odlar Yurdu University, OYU Startup and Incubation Center and the AWS Student Builder Group at OYU',
  },
  days: {
    month: ['day until April', 'days until April'], day: ['day until we meet', 'days until we meet'], today: 'days left, we meet today',
    text: 'We are still settling the exact day. It will be posted here and on Luhive first.',
    textSet: 'Doors open at 09:00. Bring a friend.',
  },
  about: {
    big: 'We are students and we run this event ourselves. One day to talk about cloud, AI and your first job.',
    facts: [
      ['Who', 'We expect 200+ students. Complete beginners are welcome.'],
      ['When', '09:00 to 17:30. Come for one talk or the whole day.'],
      ['Bring', 'A laptop, if you join the workshop. Otherwise just yourself.'],
    ],
  },
  halls: {
    main: ['Main hall', 'Talks, the panel and student projects'],
    ws: ['Workshop', 'Bring your laptop, build an AI assistant'],
    second: ['Second hall', 'Stands, coffee and company people, all day'],
  },
  sessions: {
    net: ['Networking', 'Sit down, talk, look around the stands. Come and go as you like.'],
    reg: ['Registration', 'Get your badge, have a coffee, meet people'],
    open: ['Opening', 'A quick hello and we start'],
    key: ['Keynote', 'What students can do with cloud and AI'],
    cloud: ['Your first AWS project', 'We open an account and put a site online'],
    ws1: ['Workshop: Amazon Bedrock', 'We build an AI assistant that knows your files. Group 1'],
    lunch: ['Lunch', 'Food and a chat'],
    sls: ['Serverless and CI/CD', 'You push the code, the site updates itself'],
    ws2: ['Workshop: Amazon Bedrock', 'Same as the morning workshop. Group 2'],
    light: ['Lightning talks', 'Students show their projects, 7 minutes each'],
    panel: ['Panel: your first job', 'Companies and graduates talk, you ask questions'],
    end: ['Closing', 'We say goodbye, then more chat in the second hall'],
  } satisfies Record<SessionId, [string, string]>,
  topics: {
    title: 'What we will talk about',
    // icon: a drawing in components/dots/icons.ts
    list: [
      { icon: 'cloud', name: 'Getting into cloud', text: 'What cloud is, why you need it and how it works. If you know nothing yet, start here.', learn: ['Opening an AWS account safely', 'Putting your site on S3', 'Seeing where the money goes'] },
      { icon: 'chat', name: 'AI', text: 'Taking a ready model and building an assistant that knows your files.', learn: ['Picking the right model', 'Getting answers from your own files', 'Building a simple agent'] },
      { icon: 'loop', name: 'Serverless and DevOps', text: 'You wrote the code. How do other people get to use it?', learn: ['Writing an API with Lambda', 'Making deploys automatic', 'Checking the logs when something breaks'] },
      { icon: 'steps', name: 'Careers and startups', text: 'How to find your first job and how to start on an idea. Ask anything.', learn: ['Showing a project well on your CV', 'Knowing which certificate you need', 'Finding your first user'] },
    ],
  },
  prog: {
    title: 'Schedule', filter: 'Choose a hall', all: 'All', now: 'on now',
    lead: 'Tap what you want to come to and it becomes your plan. If two sessions run at the same time, you can keep one.',
    note: 'The schedule is not final yet. Times and topics may change.',
    plan: 'My plan', clear: 'Clear', cleared: 'Your plan is empty',
    added: (t: string) => `Added: ${t}`, removed: (t: string) => `Removed: ${t}`, swapped: (t: string, old: string) => `${t} replaced ${old}, they run at the same time.`,
    ics: 'Add to calendar', copy: 'Copy', copied: 'Copied', copyFail: 'Could not copy. Try sharing it as an image.',
    pick: 'Same time, pick one', free: 'No workshop now, come to the main hall.', show: 'Show', hide: 'Hide',
    sharePlan: 'Share as image', share: 'Schedule as an image',
  },
  pic: {
    close: 'Close', which: 'What are you sharing?', full: 'Full schedule', size: 'Size', share: 'Share', save: 'Download image', alt: 'Schedule image',
    fail: 'The image did not load. Check your internet, then close this and open it again.',
    phone: 'Pick Instagram from the list that opens.', desk: 'The image downloads to your computer. On your phone you can send it straight to Instagram.',
    day: 'All day', until: (h: string) => `until ${h}`, note: 'Times may still change',
  },
  spk: {
    title: 'Speakers', more: 'More speakers are on the way',
    moreText: 'We add people here as they confirm. New names go up on Luhive first.', follow: 'Follow on Luhive',
    soon: 'We will post the topic soon',
  },
  card: {
    title: 'Tell people you’re coming', lead: 'Type your name, pick a design and add your photo if you like. Then share it as a post or a story.',
    name: 'Your name', nameEx: 'For example, Aysel Guliyeva', friend: 'Who are you inviting?', friendEx: 'Your friend’s name',
    photo: 'Add your photo', photo2: 'Change photo', bad: 'That image did not open. Pick a JPG or PNG.',
    verb: 'Text', color: 'Colour', size: 'Size', go: 'Download and share',
    note: 'This card is not a registration. We don’t send your name or photo anywhere, they stay with you.',
    alt: 'Share card', pick: 'Choose a design',
    verbs: ['I’m going', 'I’m speaking', 'I’m organising'],
    themes: { narinci: 'Orange', qara: 'Black', boz: 'Grey' },
    names: { qlobus: 'Globe', baki: 'Baku', foto: 'Photo', say: 'Countdown', bilet: 'Ticket', cagiris: 'Invite' },
    you: 'Your Name', ticket: ['Date', 'Venue', 'Organiser'], qr: 'Schedule online', pal: 'My friend', come: ['come', 'with me'],
  },
  sp: {
    title: 'Sponsors', cta: 'Meet your future colleagues',
    offer: [
      ['Stand', 'You talk to students face to face in the second hall all day'],
      ['Workshop', 'You show students your technology by using it with them'],
      ['Stage', 'You introduce yourself at the opening and speak on the panel'],
      ['Logo', 'People see you on the site, the stage, the badges and our posts'],
    ],
    write: 'Write to us', dm: 'Message us on Instagram',
    ask: 'We expect 200+ students. You can take one of these or all four. Tell us what you want to show and we will plan it together.',
    next: 'WHO IS NEXT?', nextText: 'More sponsors will be announced. Your company can be one of them.',
  },
  place: {
    title: 'Where it is', metro: 'The nearest metro is Ganjlik, about 600 metres in a straight line.',
    text: 'We will post how to find the halls closer to the event.', map: 'Open in Google Maps',
    alt: 'Street map around Odlar Yurdu University with Ganjlik and Nariman Narimanov metro stations',
    credit: 'Map data © OpenStreetMap contributors',
    // left and top in percent, printed by scripts/map.mjs
    pins: [
      { name: 'Odlar Yurdu University', x: 47.1, y: 54.9, main: true },
      { name: 'Ganjlik', x: 30.9, y: 42.4 },
      { name: 'Nariman Narimanov', x: 77.7, y: 26 },
    ],
  },
  faq: {
    title: 'Got a question?',
    list: [
      ['What date is it?', 'It will be in April, we are still settling the day. We will post it here and on Luhive as soon as we know.'],
      ['Do I need to know how to code?', 'No. The cloud and career talks are for complete beginners. For the workshop, being able to read simple code is enough.'],
      ['What should I bring?', 'If you are joining the workshop, bring your laptop and charger. If not, you don’t need anything.'],
      ['Do I have to stay until the end?', 'No. Come to what interests you and leave when you want.'],
    ],
  },
  last: ['See you in April', 'Join us on Luhive. We will tell you there when the date is set and registration opens.'],
  foot: { label: 'Footer menu', top: 'Back to top', code: 'Source code' },
  lost: {
    code: '404', title: 'This region does not exist',
    text: 'Neither does az-baku-1, but we are working on that one.', home: 'Back to the home page',
  },
  rules: {
    title: 'Code of conduct', lead: 'It applies to everyone: guests, speakers, sponsors and us.',
    list: [
      ['Speak with respect', 'Don’t put anyone down for their age, gender, looks, language, religion or how much they know.'],
      ['Ask before you post', 'If you want to share a close-up photo of someone, get their permission first.'],
      ['No means no', 'If someone does not want to keep talking, don’t insist.'],
      ['Ask questions', 'There are no stupid questions. When someone asks one, don’t laugh, help.'],
      ['Tell us if something is wrong', 'If something bothers you, or you see that someone else is uncomfortable, go to an organiser with a badge. We will help.'],
    ],
    end: 'If someone breaks a rule, we warn them first. If they do it again, we ask them to leave.', home: 'Home page',
  },
};

/** The words after the number of days */
export const daysText = (n: number) => (EVENT.date && n === 0 ? T.days.today : T.days[EVENT.date ? 'day' : 'month'][n === 1 ? 0 : 1]);

export const dateText = () =>
  EVENT.date
    ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Baku' }).format(Date.parse(TARGET))
    : T.month;
