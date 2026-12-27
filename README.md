# Quan Tran's portfolio

My portfolio as a full-stack software engineer, live at [quantrantech.vercel.app](https://quantrantech.vercel.app).

- **Case studies** for [TradeWork](https://quantrantech.vercel.app/work/tradework), [Clinic Management](https://quantrantech.vercel.app/work/clinic-management) and [this website](https://quantrantech.vercel.app/work/portfolio)
- **An interactive load test** that replays recorded TradeWork results and shows how each fix moved the bottleneck
- **Every page prerendered** as HTML, with no content service or database behind it

## Built with

SvelteKit 3, Svelte 5, TypeScript, Tailwind CSS 4 and Vite. Hosted on Vercel.

## Run it

You need Node.js 24.

```sh
npm install
npm run dev
```

## Check it

| Command             | What it does                                                            |
| ------------------- | ----------------------------------------------------------------------- |
| `npm run lint`      | Formatting and lint rules                                               |
| `npm run check`     | Types and Svelte warnings                                               |
| `npm run test:unit` | Unit tests for the map geometry and the load test data                  |
| `npm run build`     | Production build                                                        |
| `npm run test:e2e`  | Browser and accessibility tests against the build, on desktop and phone |

The browser tests need Chromium once: `npx playwright install chromium`. GitHub Actions runs all of these on every pull request.

## Where things are

| Path                          | Content                                       |
| ----------------------------- | --------------------------------------------- |
| `src/routes`                  | Pages                                         |
| `src/lib/data`                | Projects, contact details and load test data  |
| `src/lib/line-map.ts`         | Geometry of the line map on the home page     |
| `src/lib/components`          | Shared components                             |
| `static/quan-tran-resume.pdf` | Resume                                        |
| `static/social`               | Preview images for shared links               |
| `vercel.json`                 | Redirects from the old site, security headers |

The load test numbers come from the reports in [TradeWork's docs/perf](https://github.com/benztranwot/TradeWork/tree/main/docs/perf).
