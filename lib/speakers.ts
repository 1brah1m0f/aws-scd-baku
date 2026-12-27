// Confirmed speakers only. A session shows its speaker as soon as `session` matches an id in lib/event.ts.
// topic: only if the talk has another title than the session. With neither, the page says the topic comes soon.
// photo: a file in public/, portrait, about 600 px wide.
export type Speaker = { name: string; role: string; topic?: string; session?: string; photo?: string; link?: string };

export const SPEAKERS: Speaker[] = [
  {
    name: 'Avaz Asgarov',
    role: 'AI engineer',
    photo: '/spikerler/avaz-asgarov.avif',
    link: 'https://www.linkedin.com/in/avaz-asgarov/',
  },
];
