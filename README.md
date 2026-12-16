# maxcren-preview

A redesign preview of six maxcren.com pages: Home, Mixing & mastering, Copyright filing, Articles, About, and FAQ. It is static HTML, CSS and JS with no dependencies and no build step.

This is a preview only. Nothing here deploys to maxcren.com or touches the main repository.

## Preview

```bash
npm start          # http://localhost:4173  (Node 18+, no install needed)
```

You can also open the GitHub Pages URL listed on this repository, or run `python3 -m http.server` in this folder.

## What's here

```
index.html  mixing-mastering.html  copyright.html  articles.html  about.html  faq.html
assets/css/site.css     design tokens + every shared component (one file)
assets/js/site.js       mobile nav, scroll reveal, demo player, list filters (no deps)
assets/fonts|audio|img  copied from the live site (Inter, 3 demo MP3s, logo)
design/CRITIQUE.md      critique of the live pages against apple.com, under 300 words
design/SYSTEM.md        design system: color, type, space, motion, components
design/mockups.html     annotated captures of all six pages, desktop + mobile
server.mjs              zero-dependency local server (supports extensionless URLs)
```

## Implementation notes

- **Forms are not rebuilt.** The intake form, the copyright form, the eligibility checker and the newsletter form are marked in the HTML with `<!-- PREVIEW MOUNT: ... -->`. Drop the existing live markup and scripts in at those spots unchanged. In the preview, those buttons link to the live forms.
- **Links.** Links between the six pages are relative `*.html` files, so the preview works on GitHub Pages. For the live site, change `page.html` to `/page`. Every other route (articles, free sample, dashboard, legal) already points to `https://maxcren.com/...`, and the domain can be stripped.
- **Not included:** language switcher, account and admin menu, feedback modal. The account links went into the footer (Dashboard). Add the switcher back to `.nav-inner` if it's needed.
- **Copy.** Written in the first person singular. Every price, turnaround time and claim was read from the live pages on 2026-12-16. Check them again before shipping.
- **Measured (Lighthouse 12, local):** Accessibility, Best Practices and SEO score 100 on all six pages, mobile and desktop. Performance is 100 on desktop and 99–100 on mobile. CLS is 0.000 and TBT is 0 ms. Fonts use `font-display: optional` with preload, so text never reflows.
- **Tested** at 320, 390, 1440 and 3840px wide, with no horizontal overflow. `prefers-reduced-motion` turns off every animation.
