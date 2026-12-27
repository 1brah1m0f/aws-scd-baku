# Design

How the site looks and why. For how it is built, see [ARCHITECTURE.md](ARCHITECTURE.md).

## The idea

The page has two graphic languages and no others.

1. **Dots.** The land on the hero globe is made of dots. The same dots draw the day counter, the topic pictures, the microphone after the speakers, the initials of a speaker without a photo, the "WHO IS NEXT?" sign after the sponsors, the 404 number, the fire on the Flame Towers and the site icon. If a section needs a picture, try dots first.
2. **The Baku skyline**, a thin line drawing of Ismailiyya Palace, the Maiden Tower, the Flame Towers and the Heydar Aliyev Center. It appears in the hero, on share cards, on the schedule image and on the link cover.

The hero joins them: the globe rises behind the city like a moon, with lines from Baku to AWS regions.

## Colour

Tokens are in `:root` in `app/globals.css`.

| Token | Value | Use |
|---|---|---|
| `--ink` | `#131416` | Text, dark sections, main buttons, strong rules |
| `--or-light` | `#fb8a1c` | Orange sections, the main button on dark, chosen sessions, clock line, lit dots of the all-day session, text selection, focus ring on dark |
| `--or` | `#f04e00` | Small accents. No stylesheet uses the token now. The same value is written directly where a canvas or SVG needs it: dots near the pointer on light, the fire, the venue on the map, the site icon |
| `--grey` | `#e8e8e4` | Venue section, behind photos and image previews |
| `--line` | `#13141633` | Thin rules on light backgrounds |
| `--ring` | `--ink`, `--or-light` inside `.dark` | Focus outline |

Fixed greys on dark: `#c9cace` for secondary text. Session cells are `#26282d`, `#34373d` for sessions everyone attends and `#17181b` for the all-day one. Hover is `#3a3e45` (`#22242a` on the all-day one). While time runs through a cell it fills with `#4b5059` or `#565c66`.

WCAG contrast, computed from the hex values. Normal text needs 4.5, large text and interface parts need 3.

| Pair | Ratio | Allowed for |
|---|---|---|
| Ink on white | 18.43 | Everything |
| Ink on `--grey` | 15.00 | Everything |
| Ink on `--or-light` | 7.68 | Everything, and the reverse |
| Ink on `--or` | 5.09 | Everything |
| `#c9cace` on ink | 11.25 | Everything |
| White on `#26282d` / `#34373d` / `#17181b` | 14.75 / 11.93 / 17.75 | Everything |
| White on `#3a3e45` / `#4b5059` / `#565c66` | 10.74 / 8.11 / 6.73 | Everything |
| `#b93a00` on white (FAQ hover) | 5.73 | Everything |
| `--or` on white | 3.62 | Large text and interface parts only |
| `--or` on `--grey` | 2.95 | Decoration only. The venue on the map also has a white edge and a label |
| `--or-light` on white, white on `--or-light` | 2.40 | Never for text |

Text on orange is ink, never white.

## Type

One family, Geologica, self-hosted as a variable font in `public/fonts/`.

- Body: 17px, line height 1.5, weight 400. Secondary text is 15px. Below that there are only share card labels (13 to 14px), the map credit (13px) and the topic names on small phones (from 13px).
- `h1` and `h2`: weight 600, letter spacing -0.045em, line height 1. The hero title and the closing heading use 700.
- `h2`: `clamp(34px, 4.4vw, 66px)`. The closing heading grows to 150px.
- Times use `tabular-nums`.
- Hierarchy comes from size and weight. Sentence case everywhere.

## Shape and spacing

- Radius: 6px for buttons, inputs and panels, 5px for session cells and photos, 4px for small labels and thumbnails, 8px for the dialog. No pills.
- Side margin: `--pad`, 4.4vw with a minimum of 18px. From 1760px the content stops at 1600px.
- Section padding: `.band`, `clamp(64px, 7.5vw, 120px)`. A section may reduce one side to sit closer to its neighbour.
- Lists are separated by rules (1px `--line` or 2px ink), not by boxes.
- Shadows only on things that float: the plan bar, the large share card, the image preview in the dialog.
- Buttons are at least 52px high; smaller controls are at least 42px. The topic names on phones are lower, 25px at least, so that all four fit beside the picture.

## Section order

| Section | Background | Why here |
|---|---|---|
| Hero | Ink | What, when, where, and how to join |
| Days | Light orange | The most urgent fact, as large as it can be |
| About | White | Who runs it, who it is for, what to bring |
| Topics | White | Is it for me? |
| Schedule | Ink | The main tool: choose sessions, build a plan |
| Speakers | White | Who talks |
| Sponsors | White | Who supports it. After the logos, the "WHO IS NEXT?" sign in dots invites the next one, then what a sponsor gets. The sign is a picture of text, visitors cannot type into it |
| Venue | Grey | How to get there |
| FAQ | White | What is still unclear |
| Share card | Light orange | For people who have decided to come |
| Closing, footer | Ink | One last way to join, beside the large Flame Towers |

Dark opens, centres and closes the page. Orange appears twice, once near each end. Do not put two dark or two orange sections side by side. White neighbours are separated by space.

## Motion on load and scroll

| Moment | What happens | How |
|---|---|---|
| Hero, on load | Once, the globe and the city rise into place in 850ms. The `h1` is there from the first frame and is never hidden | CSS animation, no JavaScript |
| Hero | The globe sets behind the city | CSS, `animation-timeline: scroll()` |
| Days | The number assembles from falling dots, and comes apart when you scroll back | A scroll listener, `DotField` with `assemble` |
| About | Words darken one after another as you read | CSS, a named `view-timeline`; each word has an index `--i` |
| Topics | The dot screen turns into the picture of the topic being read. The whole section is pinned from 821px wide and 600px high; on smaller screens a slim bar with the picture and the names stays on top | `position: sticky`, a scroll listener, `DotField` |
| Schedule | An orange line runs behind the sessions and shows the time. A session fills while its time runs, then returns to normal. Up to 940px there is no line and only the all-day session fills; the current start time is marked orange | A scroll listener with `requestAnimationFrame`, `useClock.ts` |
| Venue | The map moves closer | CSS, `animation-timeline: view()` |
| Closing | The Flame Towers catch fire from the bottom up. Once they are fully in view, the flag plays one time, under 5 seconds, and the fire stands still again | A scroll listener, `FlameShow` with `scene="close"` |

The CSS scroll ones sit inside `@supports (animation-timeline: ...)` and `@media (prefers-reduced-motion: no-preference)`. Without either, the finished state shows. With reduced motion the load entrance and the clock line are off, the sessions do not fill, the Days number is complete at once and the closing towers show a still fire.

## Motion rules

- Motion needs a cause: scroll, pointer, click, a key or a changed value. There are two exceptions: the hero entrance on load, and the hero globe, which keeps turning and has a pause button. Do not add a third.
- An idle page is still, apart from the globe. What a cause starts must come to rest: the Globe and Invite share cards about 5 seconds after they appear or are touched, the closing show in under 5 seconds, the towers in the hero in 11.
- Interface transitions last 0.15 to 0.35s with `--ease`. The topic text takes up to 0.5s, the photo zoom on hover 0.6s.
- Hover styles go behind `@media(hover:hover)`, so that a tap does not leave them stuck on a phone. Buttons, session cells and the small card previews do this. The menu links, `.seg` buttons, FAQ, topic names, logos, photos and a few single buttons do not yet.
- With reduced motion, the globe starts paused, dots change without easing and ignore the pointer, share cards stand still, and `globals.css` turns off CSS animations and transitions.
- One scroll moment per section at most. Speakers, Sponsors, FAQ and Share card have none, and that is intended.

## Logos

- Transparent background. No box, plate, border or shadow behind a logo.
- White set on dark, ink set on light and orange. The Incubation Center logo has one file for both.
- Do not recolour a sponsor's logo to fit the page. Use a version the sponsor provides.
- Logos should look equally heavy, not equally high. The sponsor wall works the height out from `w` and `h` in `lib/sponsors.ts`: a wide logo gets less height. Crop empty space around the logo.
- `Logos.tsx` holds the organisers. Sponsors come from `lib/sponsors.ts`; the steps are in [CONTENT.md](CONTENT.md).

## Words

- Plain sentences, the way a student would say them. Short, direct, "you" and "we".
- Say what is not known yet: "We are still settling the exact day."
- Nothing invented: no made-up numbers, quotes, sponsors or topics. Only confirmed speakers.
- Buttons say what happens: "See the schedule", "Download image".
- No slogans, no exclamation marks to create excitement.

## Do not add

- Gradient blobs, glows, mesh backgrounds
- Glass cards or blurred panels
- Small uppercase labels above headings
- Fade-in or slide-up on every section
- Grids of identical cards with an icon, a title and a line of text
- Emoji as icons
- Placeholder people, "Speaker TBA" cards, stock portraits
- A third graphic language: illustrations, 3D shapes, icon packs
