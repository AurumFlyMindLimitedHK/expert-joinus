# expert-joinus

The invitation page for founding experts of Flymind Expert, served at **joinus.flymind.ai**
(international) and **joinus.flymind.ru** (Russia). One page, rendered with Next.js, that sends
specialists to Telegram or WhatsApp. The design is the designer's package in `design-reference/`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Every host serves the page: hosts ending in `.ru` get the `.ru` origin
(canonical, preview and sitemap URLs), every other host the `.ai` one. To see the `.ru` origin
locally:

```bash
curl -H "Host: joinus.flymind.ru" http://localhost:3000/
```

## Check it

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

CI runs the same four on every pull request and push (`.github/workflows/deployment.yaml`).

## How it works

| Path | What |
| --- | --- |
| `src/proxy.ts` | Maps `/` (and `/en`, once approved) onto the internal `/[site]/[locale]` route; any other path redirects home, keeping the query string |
| `src/app/[site]/[locale]/` | The root layout and the page, prerendered for both origins |
| `src/app/robots.ts`, `sitemap.ts` | Answer for the origin the request came to |
| `src/components/` | The page's sections, `joinus.css` (the designer's CSS, ported) and the images |
| `src/messages/ru.json`, `en.json` | The copy |
| `src/lib/config.ts` | The two origins and the English gate |
| `src/lib/routing.ts` | Which origin a host belongs to, and where a path goes (tested) |

## Rules for the copy

- The Russian copy is approved by the founder: don't change it without approval. `copy.test.ts`
  fails if a string drifts from the designer's package, so update `design-reference/` with any
  approved change.
- The English copy is a draft. Set `JOINUS_EN_APPROVED` in `src/lib/config.ts` to `true` once it is
  approved; `/en` then goes live, with hreflang links between the two.
- `src/components/joinus.css` is global and imported once, by the root layout.

## Docker

```bash
docker build -t expert-joinus .
docker run --rm -p 3000:3000 expert-joinus
```

The image runs Next's standalone server as user `nextjs` (uid 1001) on port 3000.

## Deployment

A push to `main` deploys to DigitalOcean (joinus.flymind.ai) and Selectel (joinus.flymind.ru). See
[DEPLOYMENT.md](DEPLOYMENT.md).
