---
name: Apolo Stylo
description: Vidriera de perfumes originales; cada frasco iluminado sobre un escenario marfil dentro de un ambiente oscuro y cálido.
colors:
  gold: "#d4af37"
  gold-bright: "#e6c65c"
  ink: "#14100c"
  ink-raised: "#1c1712"
  ink-high: "#251f18"
  cream: "#f3ebdd"
  cream-muted: "#c9bda9"
  cream-faint: "#9a8e7c"
  line: "rgb(243 235 221 / 0.1)"
  line-strong: "rgb(243 235 221 / 0.2)"
  stage: "#ede6da"
  stage-deep: "#ddd3c3"
  stage-ink: "#1f1a14"
  stage-ink-muted: "#6b5f4f"
  stock: "#8fbf8a"
  nostock: "#d98b7a"
typography:
  display:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "5.25rem"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    fontFeature: "\"ss01\""
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
  price:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.1
    fontFeature: "\"tnum\", \"lnum\""
  wordmark:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 500
    letterSpacing: "0.28em"
rounded:
  hairline: "6px"
  inset: "14px"
  card: "18px"
  panel: "20px"
  stage: "24px"
  pill: "9999px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  panel-sm: "20px"
  panel-md: "24px"
  section: "96px"
  section-lg: "128px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.gold-bright}"
  button-primary-compact:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.cream-muted}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  chip-active:
    backgroundColor: "rgb(212 175 55 / 0.1)"
    textColor: "{colors.cream}"
  input-search:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "0 16px 0 44px"
    height: "44px"
  card-product:
    backgroundColor: "{colors.stage}"
    textColor: "{colors.cream}"
    rounded: "{rounded.card}"
  panel:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.cream}"
    rounded: "{rounded.panel}"
    padding: "24px"
  notes-card:
    backgroundColor: "#ffffff"
    textColor: "{colors.stage-ink}"
    rounded: "{rounded.inset}"
    padding: "16px"
  badge-discount:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  badge-decant:
    backgroundColor: "rgb(20 16 12 / 0.85)"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
---

# Design System: Apolo Stylo

## Overview

**Creative North Star: "El Mostrador de Noche"**

Una perfumería de noche: el ambiente es oscuro y cálido, color espresso, y cada frasco está parado sobre un escenario marfil propio, iluminado desde arriba y apoyado sobre un piso suave. Lo primero que ve la gente es un frasco real con su precio, no un logo centrado ni una pared de tarjetas iguales. La página se recorre como una vidriera: el producto en luz, el texto en crema, el oro sólo donde hay algo para hacer o para pagar.

La densidad es de tienda, no de revista: grillas de dos columnas en el celular, cuatro en escritorio, precios grandes y legibles, stock siempre a la vista. La tipografía hace el trabajo de lujo (un Bodoni de alto contraste para nombres y títulos) y la interfaz se queda quieta y prolija (Hanken Grotesk en tamaños chicos, sin mayúsculas forzadas). La profundidad sale de líneas finas y escalones tonales del fondo, casi nunca de sombras.

El movimiento es uno solo: una salida exponencial (ease-out-expo) para cambios de producto, entradas y hovers. El sistema reemplaza deliberadamente el look anterior azul marino frío (#0D1117) con dorado; el dorado de marca se mantuvo, el fondo se volvió cálido.

**Key Characteristics:**
- Fondo espresso cálido, texto crema, nunca blanco puro sobre oscuro.
- Fotos de producto siempre sobre el escenario marfil, multiplicadas para que el blanco de la foto desaparezca.
- Oro (#d4af37) reservado para acciones, precios, estados activos y dos acentos de marca.
- Bodoni Moda para nombres de perfume y títulos; Hanken Grotesk para todo lo demás.
- Botones en píldora, contenedores con radios de 14 a 24px, bordes de línea fina en crema translúcida.
- Una sola curva de movimiento; respeta `prefers-reduced-motion`.

## Colors

Una paleta de ambiente oscuro y cálido con un único acento dorado y un escenario claro que funciona como fuente de luz.

### Primary
- **Oro de Marca** (gold): el color de la acción. Fondo de todos los botones de consulta por WhatsApp, precios, chips y segmentos activos, ícono de las garantías, la palabra en itálica del titular principal y "STYLO" en el wordmark. También es el anillo de foco y el cursor de los campos.
- **Oro Encendido** (gold-bright): sólo como estado hover de lo dorado (botones, nombre de producto en una tarjeta con hover, link "Ver catálogo completo").

### Neutral
- **Espresso** (ink): fondo de toda la página, del header translúcido (80%) y de la barra fija de compra en celular (90%). Es también el `theme-color` del navegador.
- **Espresso Elevado** (ink-raised): superficies que se separan del fondo: panel de precio en la ficha, tarjeta de pedidos especiales, tarjetas de promociones, campos de búsqueda y selector de marca, botón flotante de WhatsApp.
- **Espresso Alto** (ink-high): hover del botón flotante; el escalón más alto del fondo.
- **Crema** (cream): texto principal, titulares, nombres de producto.
- **Crema Apagada** (cream-muted): texto de cuerpo, descripciones, links de navegación en reposo, chips inactivos.
- **Crema Tenue** (cream-faint): metadatos (marca · categoría), labels, contadores, placeholders, íconos de campos, pie legal.
- **Línea** (line) y **Línea Marcada** (line-strong): bordes de una línea (1px) en crema translúcida. Línea para divisores y contornos de paneles; Línea Marcada para contornos de controles (chips, campos, botones outline) y separadores verticales de metadatos.

### Tertiary
- **Escenario Marfil** (stage) y **Piso del Escenario** (stage-deep): el fondo de las fotos de producto. Se componen en la clase `stage`: un brillo blanco radial arriba, un piso radial de stage-deep abajo, y stage de base.
- **Tinta de Escenario** (stage-ink) y **Tinta de Escenario Apagada** (stage-ink-muted): texto sobre las tarjetas blancas que flotan sobre el escenario (notas olfativas, "Ver ficha completa").

### Estados
- **Verde Stock** (stock): punto y texto de "En stock", y la línea "Ahorrás …" en promociones.
- **Terracota Sin Stock** (nostock): punto y texto de "Sin stock". Nunca rojo saturado.

### Named Rules
**La Regla del Oro que Actúa.** El oro marca lo que se puede tocar o lo que se paga: acciones, precios, estado activo. Fuera de eso, sólo dos acentos de marca (la itálica del titular y "STYLO"). Nunca se usa como fondo de una superficie que no sea un botón o un badge.

**La Regla del Escenario Marfil.** Una foto de producto nunca se apoya directo sobre el espresso. Va siempre dentro de un escenario (`stage`), con `mix-blend-multiply` y alineada abajo para que el frasco quede parado sobre el piso.

## Typography

**Display Font:** Bodoni Moda (con Didot, Bodoni 72, Georgia)
**Body Font:** Hanken Grotesk (con ui-sans-serif, system-ui), con el set estilístico `ss01` activado en todo el body.

**Character:** Un Didone de alto contraste, a veces en itálica, que viste los nombres de perfume como en una etiqueta de frasco, contra una grotesca cálida y silenciosa que se encarga de la tienda: precios, filtros, metadatos.

### Hierarchy
- **Display** (400, de 2.75rem en celular a 5.25rem en xl, interlineado 0.98, tracking -0.02em): titular de la portada, nombre del producto en su ficha, título de Promociones. Admite una palabra en itálica dorada.
- **Headline** (400, 3rem a 3.75rem, interlineado 1): títulos de sección ("Catálogo", "También te puede gustar", pedidos especiales en 2.25rem a 3rem). Menú móvil en 1.875rem.
- **Title** (400, 1.125rem a 1.25rem en tarjetas; 1.875rem a 2.25rem en el producto destacado; interlineado ajustado): nombres de producto. Siempre en Bodoni, siempre en crema.
- **Notas olfativas** (Bodoni en itálica, 0.9375rem a 1.25rem): la lista de notas separadas por " · ". Es el único uso habitual de la itálica fuera del titular.
- **Body** (400, 1rem; 1.125rem en pantallas grandes; interlineado 1.75): descripciones y bajadas, con un largo máximo de 60ch en la ficha.
- **Label** (600, 0.75rem a 0.875rem, en minúscula de oración): "Destacados", "Precio", "Notas", encabezados del footer. En crema tenue.
- **Price** (600, numerales tabulares y de altura de mayúscula): 1rem a 1.125rem en tarjeta, 1.875rem en promociones, 2.25rem en la ficha. Siempre en oro.
- **Wordmark** (Bodoni 500, 1.125rem, tracking 0.28em, en mayúsculas): "APOLO STYLO", el único texto en mayúsculas del sistema.

### Named Rules
**La Regla del Nombre en Serif.** Todo nombre de perfume y todo título va en Bodoni Moda; toda la interfaz (botones, chips, campos, precios, labels) va en Hanken Grotesk. No se mezclan.

**La Regla del Precio Tabular.** Todo precio usa numerales tabulares (`.tabular`) en peso 600, para que las cifras se alineen y se lean de un vistazo.

## Layout

Contenedor centrado de 80rem (`max-w-7xl`) con márgenes laterales de 16px, 24px desde 640px y 32px desde 1024px. El header es fijo, de 64px (109px desde 768px), así que el contenido arranca con 80px de aire arriba (128 a 140px desde 768px) y el scroll a anclas deja 5.5rem de margen (8rem desde 768px).

La portada, desde 768px, son dos columnas iguales: a la izquierda titular, bajada y dos botones (primario "Ver promociones" y outline "Ver catálogo completo", con borde crema al 40%); a la derecha el carrusel de destacados. Debajo, la franja de beneficios en tres columnas. En celular se apila: titular, botones, destacado y beneficios. La ficha de producto invierte la proporción (escenario 1.05fr a la izquierda, fijo con `sticky` a 8rem, información a la derecha).

Grilla de catálogo: 2 columnas en celular (12px de separación), 3 desde 768px, 4 desde 1280px (20px de separación). Promociones: 1 columna, 2 desde 768px. Las secciones se separan con 96px a 128px (`mt-24`/`mt-32`), 112px antes del footer y de pedidos especiales.

Los grupos de chips hacen scroll horizontal sin barra en celular, sangrando hasta el borde de la pantalla, y pasan a envolverse en varias líneas desde 640px. En celular, la ficha agrega una barra de compra fija abajo con respeto del área segura.

## Elevation & Depth

El sistema es plano. La profundidad sale de tres escalones tonales del espresso (ink, ink-raised, ink-high), de bordes de 1px en crema translúcida y del contraste entre el ambiente oscuro y el escenario claro, que es lo que "ilumina" cada frasco. Las capas fijas (header, barra de compra móvil) usan espresso translúcido con `backdrop-blur-xl`.

### Shadow Vocabulary
- **Flotante** (`box-shadow: 0 8px 24px rgb(0 0 0 / 0.35)`): sólo el botón flotante de WhatsApp, que es lo único que flota sobre el contenido al hacer scroll.

### Named Rules
**La Regla de la Línea, No la Sombra.** Las superficies se separan con un borde fino y un escalón de tono, no con sombra. El hover de una tarjeta enciende un anillo dorado al 60%, no la levanta.

## Shapes

Formas redondeadas y suaves, con radios que crecen con el tamaño del contenedor: 14px para piezas chicas dentro de otra (tarjeta de notas, escenario interno de promociones), 18px para la tarjeta de producto, 20px para paneles (precio, promociones, estados vacíos), 24px para los escenarios grandes y la tarjeta de pedidos especiales. Todo lo accionable es una píldora completa: botones, chips, segmentos, campos, badges, el botón de menú y el botón flotante. El logo y el contorno de foco usan 6px.

Los bordes son siempre de 1px. Los escenarios recortan su contenido (`overflow-hidden`) para que la foto ampliada en hover no se salga. Los separadores de metadatos son trazos verticales de 1px por 12 a 14px de alto en Línea Marcada.

## Components

### Buttons
Píldoras firmes y cálidas; el dorado lleva la acción y el resto se retira.
- **Shape:** píldora completa (9999px).
- **Primary:** fondo oro, texto espresso en 600, con el ícono de WhatsApp a la izquierda. Tres alturas: 56px para la acción principal de una pantalla (portada, ficha, pedidos especiales, menú móvil), 48px en las tarjetas de promoción, 40 a 44px en el header y estados vacíos.
- **Primary con precio:** variante de la acción principal en la barra fija de la ficha en celular: "Consultar" a la izquierda y el precio tabular en una píldora interna de espresso al 10% a la derecha, separados con `justify-between`.
- **Hover / Focus:** el fondo pasa a Oro Encendido en 300ms. El foco de teclado en todo el sitio es un contorno dorado de 2px a 3px de distancia.
- **Outline:** borde Línea Marcada, texto crema, 48px de alto, 24px de padding; en hover el borde pasa a oro al 60%. Se usa para "Ver más productos" y "Explorar catálogo completo".
- **Link de texto:** crema o crema apagada con flecha; en hover pasa a crema u Oro Encendido y la flecha se corre 2px.

### Chips
- **Style:** píldora de 40px, borde Línea Marcada, texto crema apagada en 0.875rem.
- **State:** activo con borde oro, fondo oro al 10% y texto crema, marcado con `aria-pressed`. Hover inactivo: borde crema al 40% y texto crema. Se usan para filtrar categorías y, en la ficha, para elegir la presentación.
- **Segmento:** "Perfumes / Decants" es un grupo dentro de un contorno píldora con 4px de padding; el segmento activo es oro macizo con texto espresso.

### Cards / Containers
- **Tarjeta de producto:** escenario marfil 4:5 con radio de 18px, el frasco ocupa el centro y se apoya abajo; debajo, sin caja, nombre en Bodoni, marca · categoría en crema tenue, precio dorado y estado de stock. En hover: anillo interno dorado al 60% (500ms), la foto escala a 1.04 (700ms) y el nombre pasa a Oro Encendido. Toda la tarjeta es un link a la ficha.
- **Panel:** fondo Espresso Elevado, borde Línea, radio 20px, padding de 20 a 24px. Contiene el precio y la acción en la ficha; las garantías van debajo de un divisor Línea.
- **Tarjeta de promoción:** panel con 8px de padding que encierra un escenario cuadrado de 14px de radio; en hover el borde pasa a oro al 50%.
- **Shadow Strategy:** ninguna; ver Elevation & Depth.

### Inputs / Fields
- **Style:** píldora de 44px, fondo Espresso Elevado, borde Línea Marcada, texto crema 0.875rem, placeholder e ícono en crema tenue. El selector de marca usa `appearance-none` con un chevron propio a la derecha.
- **Focus:** el borde pasa a oro al 70%; el cursor de texto es dorado.

### Navigation
- **Header:** fijo, espresso al 80% con desenfoque y borde inferior Línea. Desde 768px, dos filas (109px en total): wordmark centrado con el botón dorado "WhatsApp" de 44px a la derecha, y debajo los links centrados. Links en crema apagada 0.875rem; hover crema; página actual en oro (`aria-current`).
- **Mobile:** una fila de 64px: botón de menú circular de 44px a la izquierda, wordmark centrado y botón dorado circular de WhatsApp de 44px a la derecha, siempre visible. El menú se despliega como una hoja de alto completo (animación `sheet`, 380ms) con links en Bodoni 1.875rem separados por divisores Línea, y un botón primario de 56px al pie.

### Escenario (Signature Component)
El escenario marfil es la pieza que define el sistema. Brillo radial blanco arriba, piso radial más oscuro abajo, base marfil; la foto (con fondo blanco) se multiplica encima y se alinea abajo. Sobre él flotan piezas blancas de 14px de radio con un borde negro al 6%: la tarjeta de notas olfativas (label en Tinta de Escenario Apagada, notas en Bodoni itálica en Tinta de Escenario) y la píldora "Ver ficha completa". En la portada, al cambiar de destacado, el escenario y el texto se cruzan con la animación `swap` (600ms: opacidad, desenfoque de 6px, 10px de subida y escala 0.985); la capa animada lleva su propio fondo de escenario para que el multiplicado funcione durante el fundido.

### Estado de stock
Punto de 6px más texto en 0.75rem peso 500: "En stock" en Verde Stock, "Sin stock" en Terracota. Siempre al lado del precio o de los metadatos, nunca escondido.

### Badges
- **Descuento:** píldora oro con texto espresso en 700 y numerales tabulares ("−25%"), arriba a la izquierda del escenario.
- **Decant:** píldora espresso al 85% con texto crema en 600 ("Decant 5 ml"), arriba a la izquierda del escenario.

### Botón flotante de WhatsApp
Círculo de 56px en Espresso Elevado con borde oro al 40% y el logo de WhatsApp en su verde de marca (#25D366). Aparece recién después de 640px de scroll, subiendo 16px con fundido (500ms). Es la única pieza con sombra.

## Do's and Don'ts

### Do:
- **Do** poner cada foto de producto sobre el escenario marfil, con `mix-blend-multiply` y alineada abajo.
- **Do** usar el oro (#d4af37) para botones de consulta, precios y estados activos, y Oro Encendido (#e6c65c) sólo como su hover.
- **Do** escribir nombres de perfume y títulos en Bodoni Moda, y toda la interfaz en Hanken Grotesk.
- **Do** mostrar el precio con numerales tabulares en peso 600 y el estado de stock junto a él.
- **Do** hacer píldoras de todo lo accionable y separar superficies con bordes de 1px en crema translúcida y escalones de espresso.
- **Do** usar una sola curva de movimiento (`cubic-bezier(0.16, 1, 0.3, 1)`): 300ms para colores, 500ms para anillos y bordes, 600 a 700ms para cambios de producto y entradas.
- **Do** escribir labels en minúscula de oración y peso 600, en crema tenue.

### Don't:
- **Don't** apoyar una foto de producto directamente sobre el fondo espresso.
- **Don't** usar blanco puro para texto sobre el fondo oscuro; el texto es crema (#f3ebdd).
- **Don't** volver al azul marino frío (#0D1117) del sitio anterior.
- **Don't** separar superficies con sombras; la única sombra es la del botón flotante de WhatsApp.
- **Don't** poner labels en mayúsculas con tracking amplio; las mayúsculas espaciadas son exclusivas del wordmark.
- **Don't** usar el oro como fondo de secciones o paneles.
- **Don't** usar un rojo saturado para "Sin stock"; el sistema usa terracota (#d98b7a).
