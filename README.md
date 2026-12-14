# jaouad-zerhouni.github.io

Personal academic website of **Jaouad Zerhouni**, PhD student in AI applied to solar energy (ENSAM Meknès).

Live at **https://jaouad-zerhouni.github.io**

## Stack

- [Astro](https://astro.build): static site, zero JavaScript framework
- Four languages (EN, FR, ES, IT), plain CSS with light and dark themes; self-hosted fonts (Inter, Fraunces, JetBrains Mono)
- Deployed with GitHub Actions to GitHub Pages ([.github/workflows/deploy.yml](.github/workflows/deploy.yml))

## Updating the content

All content is in [`src/data/profile.ts`](src/data/profile.ts): bio, news, publications, experience, education and skills.
To add a publication, add an entry to `publications`. The BibTeX entry and the counters are generated automatically.

- Logos: `public/logos/org` (institutions) and `public/logos/tools` (tools)
- Research photos: `public/images/research` (credits are shown on each image)

## Languages

The site is published in English (`/`), French (`/fr/`), Spanish (`/es/`) and Italian (`/it/`).

- Interface text (menus, section titles, buttons): [`src/i18n/ui.ts`](src/i18n/ui.ts)
- Translated content: [`src/i18n/content.ts`](src/i18n/content.ts). Each language overrides only the fields that change; lists are matched by position with `src/data/profile.ts`.

When you add an item in `profile.ts` (a news item, a publication tag…), add its translation at the same position in `content.ts`; otherwise the English text is shown.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```
