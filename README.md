# Personal Portfolio

Single-page portfolio built with Next.js (App Router), TypeScript and Tailwind CSS, exported as a static site for GitHub Pages.

## Edit your content

All text lives in [`src/data/site.ts`](src/data/site.ts). Everything in `[square brackets]` or marked `PLACEHOLDER` is not real yet. Replace it before you publish. The portrait is `src/assets/portrait.webp`.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # static output in ./out
```

## Deploy to GitHub Pages

1. Push this project to a GitHub repository on the `main` branch.
2. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Each push to `main` runs `.github/workflows/deploy.yml`, which builds the site with the right base path (`/<repo-name>`) and publishes it.

## Structure

```
src/
  app/            layout, page, global styles, favicon
  assets/         optimized images
  components/
    sections/     Hero, Navbar, About, Portfolio, Testimonials, Faq, Footer
    ui/           Icon, Container, SectionLabel, SplitHeading, Tag
  data/site.ts    all site content
```
