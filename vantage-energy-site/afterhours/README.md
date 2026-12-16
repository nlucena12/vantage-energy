# Vantage Energy

Edit the pages, shared styles, JavaScript and assets in `public/`. The homepage animation uses the office photograph and respects reduced motion.

Run `npm run build` from `vantage-energy-site/` to copy the site to `dist/`. For local review, run `python -m http.server 8080 -d dist` from that same directory and open http://localhost:8080/. Rebuild after editing.

Netlify uses the existing base directory, build command and publish folder. Confirm form detection is enabled and test the savings-check form on Netlify.

The previous Astro source is still available through `npm run dev:legacy` and `npm run build:legacy`.
