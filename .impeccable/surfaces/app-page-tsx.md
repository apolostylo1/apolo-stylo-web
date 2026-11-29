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

FIRST VIEWPORT (2026-11-29, pinned by the user's brief): Header with centered wordmark, links row below and WhatsApp on the right. Left: serif H1 "Encontrá tu aroma ideal.", one line of copy, gold "Ver promociones" and outline "Ver catálogo completo". Right: featured carousel on the ivory stage with name, price, stock and a discreet "Consultar" link below. Benefits strip right under the hero. Mobile order: header, headline, buttons, featured, benefits.

FORM: Editorial product showcase (pinned by the user's reference images, structure only). Signature interaction: the featured carousel (arrows or swipe) swaps bottle, name and price with a soft crossfade. Motion grammar: one exponential ease-out on swaps and hovers, nothing else.
seed: none (pinned): "SaaS tecnológico moderno-minimalista, oscuro, premium" + reference "igualar la sensación visual, estilo, composición y nivel de detalle"; user chose "Oscuro cálido" and "Página propia".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
