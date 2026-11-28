---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/perfume/[slug]/page.tsx","app/promociones/page.tsx"]
---

# Storefront: home, product page, promociones

Mode: Persuade (storefront). Visitor arrives from Instagram on a phone, wants to see what's available and its price, then open WhatsApp.

Scope: full redesign of home (`app/page.tsx`), new per-product route (`app/perfume/[slug]`), `app/promociones`. Products, prices, brands, product photos, WhatsApp flow preserved. Featured carousel folds into the hero showcase; product modal replaced by the product page.

Confirmed answers (user, 2026-11-28): warm dark ground (reference palette inverted); gold #D4AF37 kept exactly as today (primary buttons, titles, borders); own page per product.

## Direction contract

THESIS: A fragrance counter at night: each bottle stands lit on a pale stage inside a warm dark room. The page refuses the category's centered-logo hero and the uniform card wall; the first thing you see is a real bottle with its price.

OWN-WORLD: Espresso-black ground (#14100C family), cream text (#F3EBDD), gold #D4AF37 for actions, prices and active states. Product photos sit on a warm ivory stage (#EDE6DA, photos multiplied in) with a soft floor. Hairline borders in cream at low alpha, radii 14–20px, pill buttons, almost no shadow. Bodoni Moda for product names and headings; Hanken Grotesk for UI; tabular numerals for prices.

STORY: The visitor understands this is a store of original Arab, designer and niche fragrances, sees real bottles with prices and stock, believes it's careful and trustworthy, and taps WhatsApp about a specific product.

FIRST VIEWPORT: Desktop: left column, a large serif headline "Encontrá tu aroma ideal", one line of copy, the selected product name and meta, the featured-scent chips, then a gold "Consultar" pill with the price and a "Ver catálogo completo" text link. Right: the selected featured bottle on the ivory stage, with its notes card. Mobile: wordmark bar, headline, a one-line identity statement, the stage, name, chips and a full-width gold CTA, all above the fold.

FORM: Editorial product showcase (pinned by the user's reference image). Signature interaction: the featured-scent chips swap the bottle, name, notes and price with a soft crossfade. Motion grammar: one exponential ease-out on swaps and hovers, nothing else.
seed: none (pinned): "SaaS tecnológico moderno-minimalista, oscuro, premium" + reference "igualar la sensación visual, estilo, composición y nivel de detalle"; user chose "Oscuro cálido" and "Página propia".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
