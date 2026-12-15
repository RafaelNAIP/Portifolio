# Rafael Mesquita · Portfolio

My portfolio as a software engineer building AI products, designed as a board game: a pawn walks the page as you scroll, and each section is a square.

**Live: [rafaelmesquita.vercel.app](https://rafaelmesquita.vercel.app)** · [versão em português](https://rafaelmesquita.vercel.app/pt)

![Home page: the headline next to a board with numbered squares and a pawn](docs/screenshot.png)

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 and next-intl. Tests with Vitest, Playwright and axe, run by GitHub Actions.

## Decisions worth a look

- **Typed content in two languages.** Text and data live in [`content/`](content), not in components. English is served at `/`, Portuguese at `/pt`, and the shared types make a missing translation a type error.
- **Contrast is tested.** A [unit test](tests/unit/contrast.test.ts) reads the color tokens of both themes from the stylesheet and checks their contrast ratios. [axe](e2e/a11y.spec.ts) then audits both languages and both themes, on phone and desktop widths.
- **Motion is optional.** Animations are CSS plus a small scroll hook, with no animation library. With reduced motion nothing moves, and without JavaScript all the content is still there.
- **Resumes come from the same source.** `npm run resume` prints both PDFs from `content/`, and CI fails if they are out of date.
- **Local fonts.** The font files are in the repository, so the build requests nothing from Google.

## Run it

Requires Node.js 22.

```bash
npm ci
npm run dev   # http://localhost:3000
```

## Test it

```bash
npx playwright install chromium   # once
npm run typecheck
npm test                          # unit tests
npm run test:e2e                  # builds the site and tests it in a browser
```

After editing anything in `content/`, run `npm run resume` and commit the PDFs.
