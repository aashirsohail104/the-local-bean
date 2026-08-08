# Feature 001 design QA notes

## Product photography and license

The catalogue now uses four real photographs downloaded as 960×1200 WebP files and served locally through `next/image` with stable 4:5 containers, intrinsic source dimensions, responsive `sizes`, and an inline blur placeholder. All are available under the [Pexels license](https://www.pexels.com/license/) (free personal and commercial use; attribution is not required but is recorded here):

- `first-light-coffee-bag.webp` — [Minimalist coffee bag with blank label](https://www.pexels.com/photo/minimalist-coffee-bag-with-blank-label-in-hand-29795384/), Prolific People.
- `field-note-coffee-bag.webp` — [Artisan coffee bag with beans and fruit](https://www.pexels.com/photo/artisan-coffee-bag-with-beans-and-fresh-fruit-29795294/), Prolific People.
- `ember-coffee-bag.webp` — [Artisan coffee bag and mug](https://www.pexels.com/photo/artisan-coffee-bag-and-mug-on-wooden-table-29795387/), Prolific People.
- `house-still-coffee-bag.webp` — [Coffee packaging on industrial shelving](https://www.pexels.com/photo/white-and-black-plastic-pack-4829069/), cottonbro studio.

Every photograph has descriptive product-specific alternative text in `lib/products.ts`.

## 21st.dev adaptation record

- **Cinematic Product Scroll Section** by **a.karamooz3232** — [21st.dev](https://21st.dev/@a.karamooz3232/components/cinematic-product-scroll-section), full code consulted. Retained the editorial numbering, oversized serif/sans hierarchy, asymmetric product rhythm, image desaturation/reveal treatment, and structured collection metadata. Removed anime.js, lucide, sticky 250vh panels, elastic easing, gradient blobs, duplicate image layers, and clip-path animation. Rebuilt with local data, `next/image`, the existing motion stack, one accent, and transform/opacity/color-only feedback.
- **Newsletter Section** by **originui** — [21st.dev](https://21st.dev/@originui/components/newsletter-section), full code consulted. Retained the accessible pending/status pattern and concentrated signup composition. Removed shadcn defaults, icon dependency, decorative SVG gradient/blur, local-only submit state, and rounded card shell. Existing Server Action contract remains exact.
- **Newsletter Band** by **7ovr** — [21st.dev](https://21st.dev/@7ovr/components/newsletter-2), metadata consulted only because the daily component-code limit was reached. Rebuilt the split editorial band pattern by hand around the existing consent, honeypot, and Server Action fields.
- Inspiration metadata also consulted: **Spatial Product Showcase** by daiwiikharihar, **Classy Hero** by jatin-yadav05, **lumina-interactive-list** by hardikkashiyani123456788, **Hero with Product Mockup** by vaib215, **Commerce Hero** by bankkroll, and **Newsletter Signup** by 7ovr. No code copied.
- `search_logo` consulted **Instagram** from svgl.app. The footer intentionally retains a typographic social link instead of adding a stock icon, in line with the anti-icon-grid mandate.

No shadcn primitives were introduced, so no shadcn ADR is needed. The 21st.dev code retrieval quota was exhausted after two successful retrievals; the third result was adapted from metadata as required.

## Motion architecture

Routes remain server components and intentionally have no route transition. This preserves App Router simplicity and avoids gratuitous motion. Client motion is limited to transform and opacity: reveal/hover feedback, the required product-showcase `useScroll` + `useTransform`, form-error `AnimatePresence`, and subtle R3F depth. Reduced-motion users receive static states.

## Design Language Mandate check

- One coffee-orange accent on near-black surfaces: pass.
- Restrained custom-eased transform/opacity motion: pass.
- Large confident type and whitespace: pass.
- Subtle R3F depth with CSS fallback: pass.
- Fine-pointer custom cursor plus keyboard-equivalent focus states: pass.
- 8px grid and named site/copy/display/bean-shadow tokens: pass; SVG artwork exception documented above.

## Intentional layout exceptions

The hero minimum height, copy measures, artwork aspect ratios, and responsive `clamp()` values are named or local composition constraints rather than spacing increments. The cursor diameter and centered negative origin are pointer geometry. These values remain intentional to preserve framing and responsive type.

## Runtime visual tokens

Three.js cannot parse CSS `oklch()` strings, so the R3F scene uses documented sRGB equivalents of the approved raised-surface and single coffee-orange accent tokens. Typography uses stable platform serif/sans stacks to prevent the hero headline from repainting after a downloadable font swap; the large editorial scale and hierarchy remain unchanged.
