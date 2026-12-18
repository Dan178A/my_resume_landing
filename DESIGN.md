# DESIGN.md — Portafolio de Daniel Silva

El objetivo del sitio es uno: que un cliente que puede pagar agende una llamada, y que un reclutador encuentre el CV en un clic. Cada decisión de diseño se mide contra eso.

## Paleta (DropAudio CCS)

Los tokens viven en `src/assets/main.css`. En componentes se usan siempre variables, nunca hex sueltos.

| Rol | Token | Valor |
|---|---|---|
| Fondo | `--color-bg` | `#0C0B09` |
| Superficie | `--color-bg-raised` | `#16130D` |
| Texto | `--color-text` | `#FAF9F7` |
| Texto secundario | `--color-text-muted` | `#BDB4A4` |
| Acento (oro) | `--color-accent` | `#CDA860` |
| Vino (detalle) | `--violet-400` | `#D36A76` |
| Cobre | `--amber-400` | `#C08A5B` |

Transparencias: `rgba(var(--accent-rgb), 0.3)`. Canales disponibles: `--accent-rgb`, `--wine-rgb`, `--bg-rgb`, `--bone-rgb`, `--copper-rgb`, `--raised-rgb`, `--text-rgb`.

Categorías de proyecto: web = oro, ai = vino, cv = hueso, api = cobre (`--cat-*`); open source comparte el oro (`--cat-oss`).

Un solo acento por vista. El oro es para la acción principal y las cifras; el vino solo para detalles (antes/después, alertas).

## Tipografía

- **Space Grotesk** (`--font-display`): títulos, el texto de los casos, el hero y los paquetes.
- **JetBrains Mono** (`--font-mono` / `--font-body`): datos, stack, etiquetas técnicas. No usarla en párrafos largos nuevos.
- Sin mayúsculas con tracking para etiquetas. Sin degradados en texto salvo cifras de resultado.
- Cuerpo mínimo 16 px.

## Layout

- Contenedor: `min(1200px, 90vw)`.
- Puntos de corte: **640, 720, 768, 900 px**. No agregar nuevos sin motivo.
- Hero alineado a la izquierda, video de fondo a la derecha con velo; el texto nunca queda sobre líneas del video.
- Orden de secciones de la portada (`/` y `/es`): hero → impacto → sobre mí → casos → sistemas → experiencia → proyectos → ecosistema → formación → stack → FAQ → contacto.
- Orden de secciones de servicios (`/services` y `/es/services`): hero → casos → servicios → FAQ → contacto (oferta, luego objeciones, luego formulario).
- La sección de casos abre con un índice de once entradas numeradas (`01`–`11`); cada caso muestra su número `NN / 11`, su cifra protagonista y su ficha técnica. Bajo cada video de caso va un `figcaption` con el resumen técnico (`caseStudies.ts` → `media.caption`, distinto del `alt` del video) y se estiliza como `.eco__caption`.
- Sobre mí (`#about`, solo portada): reutiliza `.section` + `.section-header`, un solo párrafo por columna de ~62–72 ch, sin tarjetas; el enlace a servicios lleva `data-track="services_click"`.
- FAQ visible (`#faq`, portada y servicios): lista con divisores, sin tarjetas; `h2` (`faq-title`) + `h3` pregunta + `p` respuesta a 16 px y ~62 ch. La fuente es `structuredData.ts` → `faqs`, la misma del `FAQPage` JSON-LD; los textos visibles y los estructurados no pueden divergir. Al final del bloque va el CTA de agenda.
- Tarjetas solo cuando la tarjeta es la interacción (proyectos, paquetes).
- Catálogo online (`/online-catalog` y `/es/catalogo-online`): landing de producto con hero → demo interactiva (`#demo`) → qué incluye (`#how`) → precios (`#pricing`) → FAQ (`#faq`) → contacto (`#contact`). La demo (catálogo, carrito, pedidos y panel admin) corre 100% en el cliente y persiste en `localStorage`; su estado inicial debe renderizarse en SSR para que el HTML prerenderizado muestre el catálogo semilla. Estilos propios en `src/components/CatalogDemo.vue` usando los mismos tokens; las imágenes de producto viven en `public/demo-catalog/`.

## Ecosistema open source

- Sección `#ecosystem` entre proyectos y formación: siete sistemas públicos presentados como conjunto, no como una lista de repositorios.
- Usa el sistema existente, sin piezas nuevas: `.section-header` (h2, subtítulo y `header-decoration`), tarjetas `.project-card` con `win-bar` (`ecosystem/NN-repo.md` + chip de CI), `.project-card__proof` para el conteo de pruebas y `.project-card__footer` con la ficha técnica y los enlaces a Código y CI.
- La franja de cifras es una línea mono centrada (7 repos · 7 pipelines · 500+ pruebas · 0 credenciales), no cuatro tarjetas: evita repetir el patrón de «impacto».
- El tablero de compilación (`public/cases/ecosistema.<lang>.mp4`) usa el mismo marco que los casos y se reproduce solo a la vista; con movimiento reducido queda el póster.
- Fuente única de verdad: `src/composables/ecosystem.ts`. Alimenta la sección, la categoría «Open Source» del catálogo y las fichas del modal.
- El resumen y las viñetas de las tarjetas van a 16 px (`--text-base`): es texto de lectura, no etiqueta.

## Conversión

- La acción principal en todo el sitio es **Agendar llamada** (`bookingHref`). Usa `VITE_BOOKING_URL` (Cal.com/Calendly); sin ella cae a WhatsApp con el mensaje escrito.
- Aparece en: nav (escritorio), hero, contacto y barra fija en móvil.
- Precios por rango y visibles (sección servicios, `useI18n.ts` → `services`). Orden comercial: auditoría → sistema a medida (destacado con `featured: true`) → fraccional → landing como complemento de entrada. Si cambian, actualizar también `public/llms.txt`, el `FAQPage` de `structuredData.ts` y el JSON-LD de `index.html`.
- No se publican testimonios que la persona no haya escrito o aprobado.
- Medición: Google Analytics 4 (`src/composables/useAnalytics.ts`, variable `VITE_GA_ID`). Eventos: `book_call` (cualquier `data-track="book_call"`), `generate_lead` (formulario enviado), `cv_open`, `services_click`, `home_click`, `whatsapp_click`, `email_click`, `linkedin_click`, `github_click`. Toda acción nueva de conversión lleva `data-track`.

## Movimiento

- Un solo momento con movimiento por vista: el video del hero y los videos de casos/proyectos (HyperFrames, `motion/`).
- Videos en español e inglés según la URL; se reproducen solo a la vista y se respetan `prefers-reduced-motion` (queda el póster).
- Sin cursores parpadeantes, palabras rotando, anillos girando ni puntos pulsando.

## Videos (HyperFrames)

- Fuente: `motion/build.py` genera `motion/<caso>/<es|en>/index.html` y `motion/hero/index.html`.
- Cada caso de estudio tiene su propia pieza en ES/EN: `dropaudio`, `reel-studio`, `monitoring`, `stabilization`, `kipugrid`, `foliopress`, `bridgemind`, `syncshell`, `pinlens`, `meshpulse` y `cloakreel`. Las tarjetas del catálogo reutilizan la misma pieza como vista previa.
- Flujo: `npx hyperframes check` → `npx hyperframes render --quality looks` → ffmpeg a H.264 CRF 27 sin audio → `public/cases/<caso>.<lang>.mp4` + póster `.jpg`.
- Paleta y textos de los videos siguen este documento.
