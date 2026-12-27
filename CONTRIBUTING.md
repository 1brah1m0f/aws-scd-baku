# Layihəyə kömək etmək

Yalnız yazı, spiker və ya sponsor dəyişirsinizsə, [docs/CONTENT.md](docs/CONTENT.md) kifayətdir. Kod yazmaq istəmirsinizsə, [issue açın](https://github.com/1brah1m0f/aws-scd-baku/issues/new/choose), məlumatı biz əlavə edək.

## Addımlar

1. Saytı [README](README.md#kompüterdə-işə-salmaq) üzrə kompüterinizdə işə salın.
2. `main` branch-indən yeni branch açın:

   ```bash
   git switch main
   git pull
   git switch -c sponsor-acme
   ```

3. Dəyişikliyi edin və saytda baxın: həm geniş ekranda, həm telefon enində.
4. Yoxlayın:

   ```bash
   npm run typecheck
   npm run build
   ```

5. Commit edin, branch-i göndərin və `main` üçün pull request açın. Eyni iki yoxlama GitHub-da da işləyir.

Repozitoriyaya yazmaq icazəniz yoxdursa, əvvəlcə onu fork edin.

## Qaydalar

- Bir pull request bir mövzu haqqında olsun.
- Commit mesajı nəyin dəyişdiyini desin: `Add Acme to sponsors`.
- Saytın yazıları `lib/text.ts` faylında qalsın, komponentin içinə yazmayın.
- Kodun şərhləri ingiliscədir.
- Təsdiqlənməmiş spiker, sponsor və ya tarix əlavə etməyin.
- Şəkli və ya loqonu sahibinin icazəsi ilə qoyun.
- Yeni paket qoşmazdan əvvəl issue-da soruşun.

Görünüşü dəyişirsinizsə, əvvəl [docs/DESIGN.md](docs/DESIGN.md), kodun quruluşu üçün [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) faylını oxuyun. AI aləti ilə işləyənlər üçün [AGENTS.md](AGENTS.md) var.
