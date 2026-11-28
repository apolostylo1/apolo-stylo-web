# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Principal: gente que descubre Apolo Stylo en Instagram (un posteo o una historia), entra desde el celular y recorre el catálogo para ver qué hay y cuánto cuesta. Lo que buscan es encontrar una fragancia que les guste a un precio que les cierre, y después abrir una conversación por WhatsApp para comprarla. El celular es la puerta de entrada principal.

## Product Purpose

Apolo Stylo es una tienda de perfumes de Argentina. La web es su catálogo y vidriera: muestra los perfumes, decants y promociones vigentes con precio y stock, y lleva al visitante a WhatsApp para cerrar la venta. Funciona bien cuando alguien que llegó desde Instagram encuentra algo y abre un chat de WhatsApp para consultarlo.

## Positioning

- **Originales garantizados.** Todo lo que se vende es 100% original. Es un compromiso central de la marca.
- **Atención personal.** Cada venta pasa por una conversación uno a uno por WhatsApp, donde se ayuda al cliente a elegir su fragancia. La web inicia esa conversación; no la reemplaza.

## Operating Context

- El tráfico llega mayormente desde Instagram ([@apolo.stylo](https://www.instagram.com/apolo.stylo)), desde el celular.
- Pedidos, consultas, pago y entrega se resuelven por WhatsApp (+54 9 11 2282-3596). Los botones de productos, promociones y pedidos especiales abren WhatsApp con un mensaje ya escrito.
- Envíos a todo el país.

## Capabilities and Constraints

- **Tipos de catálogo:** perfumes en frasco completo (`data/perfumes.ts`, unos 50, con notas olfativas), decants de 5 ml (`data/Decants.ts`, unos 26) y promociones con precio normal y precio promo (`data/promociones.ts`). Categorías: Árabe y Diseñador (el código también menciona nicho).
- **Cada producto tiene** nombre, marca, categoría, descripción, precio en pesos, indicador de stock y foto (`public/perfumes/`, `public/decants/`).
- **Pedidos especiales:** si un perfume no está en el catálogo, el cliente lo pide por WhatsApp y la tienda lo consigue.
- **No hay carrito, checkout ni pago online.** Todas las ventas pasan por WhatsApp.
- **El contenido del catálogo está en archivos de datos TypeScript** que se editan a mano. No hay CMS.
- **Tecnología:** Next.js 16 (App Router), React 19, Tailwind CSS 4, react-icons. Rutas: `/` (inicio con el catálogo), `/perfume/[slug]` (una página por producto, generada desde los archivos de datos) y `/promociones`.
- **Medios de pago, retiro, costos y plazos de envío** no se publican en la web; se hablan por WhatsApp. No ponerlos en el sitio.

## Brand Commitments

- **Nombre:** Apolo Stylo (en títulos, "APOLO STYLO"). Logo: `public/logo.png`.
- **Idioma:** español rioplatense con voseo ("Encontrá tu aroma ideal", "escribinos", "lo buscamos para vos"). Tono cálido, directo y cercano.
- **Promesa de originalidad:** "Productos originales" / "Perfumes árabes y de diseñador originales" tiene que seguir siendo cierto y estar a la vista.

## Evidence on Hand

- Fotos y precios reales de todo el catálogo (ver los archivos de datos y `public/`).
- Cuenta de Instagram activa y número de WhatsApp.
- **No hay testimonios, reseñas, cantidad de ventas ni prensa.** No inventar nada de eso.

## Product Principles

1. **Todo camino termina en un chat de WhatsApp.** Cualquier producto, promoción o consulta tiene que estar a un toque de un mensaje de WhatsApp ya escrito.
2. **Primero el celular, porque Instagram es la puerta de entrada.** La web se juzga en un teléfono, segundos después de tocar un link en una historia.
3. **Precio y disponibilidad primero.** La gente entra a ver qué hay en stock y cuánto cuesta. Las dos cosas tienen que ser obvias.
4. **Confianza a través de la originalidad.** La garantía de originalidad es la promesa central. Sostenerla con honestidad y nunca diluirla con afirmaciones que no se puedan comprobar.
5. **La web inicia una conversación personal.** Los textos y botones invitan a hablar con una persona, no a un checkout impersonal.
