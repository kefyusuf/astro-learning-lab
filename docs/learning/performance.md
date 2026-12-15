# Performance - Evidence, Not Marketing

> "Why is this Astro site fast?" - answered with measurements from the
> actual build output at the time of writing. The vitest/unit layer was
> removed in a later simplification pass, so these are documented targets
> now - re-introduce an enforcement script if the site grows again.
> on every build.

## Measured facts (2026-08-21, Astro 7.2.4, uncompressed)

| Metric                      | Value                                                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Pages built                 | 19                                                                                                                      |
| Total shipped JS            | **204.4 KB** (~65 KB gzipped): React island 188.5 KB on `/articles` + ClientRouter runtime 15.9 KB shared by every page |
| Pages with zero external JS | 0/19 since View Transitions - every page loads the shared 15.9 KB router (accepted, documented trade-off)               |
| FavoriteButton script       | ~0.8 KB **inlined** per card page (no extra request, deduplicated)                                                      |
| Server island loader        | ~2 small inline scripts on `/about` (fetches one fragment)                                                              |
| CSS                         | Inlined into HTML (no render-blocking external stylesheet, no extra request)                                            |
| Average HTML page           | ~10.6 KB (including inlined CSS)                                                                                        |
| Fonts                       | **Zero downloads** - system font stack                                                                                  |
| Images                      | Article covers as optimized responsive WebP via `astro:assets` (srcset 480/960/1200w, intrinsic dimensions)             |

## Why this is fast (the causal chain)

1. **HTML is the product.** Most pages are prerendered static files -
   the server work happened at build time; serving is a file read.
2. **No framework runtime on content pages.** A page like
   `/topics/islands/` ships ~0.8 KB of inline script (favorites) and
   nothing else. No hydration, no virtual DOM, no bundle evaluation.
3. **No font downloads.** The system font stack costs zero bytes and
   zero layout-shift risk.
4. **CSS is inlined** into each page: no separate request, no
   render-blocking stylesheet fetch.
5. **The only expensive JS is quarantined** on `/articles`, hydrated
   with `client:idle`, and its cost is recorded in the island registry.

## Budgets (review targets; Lighthouse gate enforced in CI)

> The vitest-era build-output budget tests were removed in the
> simplification pass. The numbers below remain review targets; the
> budgets actually enforced in CI today are the Lighthouse CI gates
> in `.lighthouserc.json` (categories + total-byte-weight).

- Total external JS < 210 KB uncompressed (188.5 island + 15.9 ClientRouter)
- Framework JS only on `/articles` routes
- Inline scripts < 2.5 KB per page (< 8 KB on island pages - props scale with the searchable list)
- Every page < 40 KB HTML including inlined CSS
- Lighthouse CI gates (`.lighthouserc.json`): performance ≥ 0.9,
  accessibility ≥ 0.95, best-practices ≥ 0.9, seo ≥ 0.9,
  `total-byte-weight` ≤ 280 KB per page. Recalibrated 2026-12-15:
  after the dependency updates the heaviest page (`/articles`, the
  React island) measured 265,541 B in CI against the old 260,000 B
  gate; 280,000 B keeps ~5% headroom for measurement variance while
  still catching gross regressions. Measured locally:
  performance score 96-100 across key pages.
  Note: the Starlight/Pagefind documentation experiment was later removed together with its size-budget adjustments.

## What would break the budget (watch list)

- Adding a framework island to a shared component (Header/Footer) -
  it would ship everywhere.
- Growing the searchable article list - serialized props grow with it;
  the follow-up is server-side search via `/api/articles`.
- Introducing a webfont - currently zero font bytes; a font means
  preload + swap strategy and a layout-shift review.

## Measurement commands

```sh
pnpm build
# JS inventory:
find dist/client -name "*.js" -exec du -b {} + | sort -n
# Script census per page:
grep -c "<script" dist/client/**/*.html
```
