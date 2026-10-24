# saulius d3v portfolio

The live portfolio is the minimal Navy Explorer site in [`web/`](web/). It contains the case studies index, individual case studies, and all project images. The earlier Next.js source remains in the repository for reference.

## Preview locally

```bash
python3 -m http.server 8000 -d web
```

Open http://localhost:8000.

## Deploy

Vercel serves `web/` as a static site using the root `vercel.json`. The production domain is https://saulius-d3v-portfolio.vercel.app. The Vercel project is `saulius-d3v-portfolio`; deploy from this repository with `vercel deploy --prod`.
