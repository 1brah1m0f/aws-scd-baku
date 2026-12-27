# AWS Student Community Day Odlar Yurdu

Tələbələrin Odlar Yurdu Universitetində keçirdiyi AWS gününün saytı. Tədbir 2027-ci ilin aprelində olacaq, dəqiq gün hələ təsdiqlənməyib.

Sayt: https://aws-scd-baku.vercel.app

![Saytın linki paylaşılanda görünən şəkil](public/cover.jpg)

## Kompüterdə işə salmaq

Node.js 22 və ya daha yeni versiya lazımdır.

```bash
git clone https://github.com/1brah1m0f/aws-scd-baku.git
cd aws-scd-baku
npm install
npm run dev
```

Sonra brauzerdə http://localhost:3000 ünvanını açın. Sayt Next.js və TypeScript ilə yazılıb.

## Nəyi harada dəyişmək olar

| Nə | Harada |
| --- | --- |
| Tarix, linklər, sessiyaların saatı və zalı | `lib/event.ts` |
| Saytın yazıları, sessiyaların adı, suallar | `lib/text.ts` |
| Spikerlər | `lib/speakers.ts`, şəkillər `public/spikerler/` |
| Sponsorlar | `lib/sponsors.ts`, loqolar `public/logo/` |
| Xəritə | `scripts/map.mjs`, sonra `npm run map` |
| Paylaşım şəkli | `scripts/assets.mjs`, sonra `npm run assets` |

Hər birinin addımları və hazır nümunələri [docs/CONTENT.md](docs/CONTENT.md) faylındadır.

## Sənədlər

- [docs/CONTENT.md](docs/CONTENT.md): məzmunu dəyişmək
- [CONTRIBUTING.md](CONTRIBUTING.md): dəyişikliyi layihəyə göndərmək
- [docs/DESIGN.md](docs/DESIGN.md): dizayn qaydaları
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): kodun quruluşu
- [AGENTS.md](AGENTS.md) və [CLAUDE.md](CLAUDE.md): AI alətləri ilə işləyənlər üçün

## Gizli bir şey

Ana səhifə açıq olanda klaviaturada bir şəhərin adını yazın. Hansı şəhər olduğunu tapmaq çətin deyil.
