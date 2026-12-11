## Contexto

El informe de posicionamiento señala cuatro defectos que sí se pueden corregir en código, no en entrevistas: (1) proyectas 4 títulos distintos según plataforma, (2) prometes contratación vía EOR (Deel) desde Venezuela, lo que expone a revisión legal del empleador, (3) las cifras de DropAudio CCS no cuadran entre canales, y (4) exhibes certificados básicos de 2024 junto a 5 años de experiencia senior. El portafolio es tu activo comercial principal, así que es donde más rinde arreglarlo.

Decisiones ya tomadas contigo:
- **Eje único:** `Senior Backend & Real-Time Systems Engineer` · `TypeScript/Node · Python · Rust`, con IoT industrial y offline-first como dominio/prueba.
- **DropAudio CCS:** una sola historia, fundador y arquitecto, con línea explícita de que la operación diaria la lleva el equipo.
- **Reseñas:** `275+` (52 Marketplace · 84 Google · 139 web), la cifra del sitio en vivo.

## Fase 1 — Portafolio: título único (`my_resume_landing`)

Reemplazar por el título unificado todos los puntos donde hoy convive más de uno:

- `src/composables/useI18n.ts:56` y `:366` (hero home), `:58` y `:368` (`roleFreelance`, hoy un título distinto), `:284`/`:594` (`Plataformas Full-Stack` → `Backend, Tiempo Real & Plataformas`), `:327`/`:637` (heading de contacto).
- `src/App.vue:19,29,42,46` (títulos SEO); `index.html:20,25,30,53,64,82` (`og:site_name`, `jobTitle`, `hasOccupation`); `public/humans.txt:3`; `public/llms.txt:1`; `public/site.webmanifest:2`.
- `motion/og/index.html` (línea de rol de la portada social) — el JPG de `public/og-cover.jpg` queda desfasado hasta que re-renderices; lo marco como paso opcional.

**No se toca:** el cargo real en `useI18n.ts:203`/`:513` (`Lead Performance & Systems Engineer` en Ea2technology) — es el puesto que tuviste, no un titular de marketing.

## Fase 2 — Portafolio: eliminar la promesa de EOR

Reescribir la nota de contratación en `src/components/Portfolio.vue:94` y `:106` (se renderiza dos veces: `805`, `1298`):

- Fuera: "vía EOR como Deel" y "No necesitas entidad en Venezuela".
- Dentro: contratación directa B2B como contratista independiente (W-8BEN), facturación mensual en USD.

Mismo tratamiento en `src/composables/structuredData.ts:25-28` (respuesta FAQ que dice "contracts through Deel, Payoneer or crypto"), `public/llms.txt:11,30`, `useI18n.ts:157`/`:467` (línea de tarifas) y `cv-source/Daniel_Silva_Senior_Backend_Engineer_CV_EN.html:33`.

## Fase 3 — Portafolio: cifras y credenciales

- `120+` → `275+` con desglose donde quepa: `caseStudies.ts:40`, `useI18n.ts:88`/`:398`, `Portfolio.vue:338-339`, `public/llms.txt:63`, `README.md:148`/`:272` (hoy dice `126`), `cv-source/...CV_EN.html:87`, `docs/plan-casos-de-estudio.md:29`.
- `Portfolio.vue:213`: `flagMetricDefs` con `102+` es código muerto (ningún template lo usa) → se elimina junto con `flagMetrics`/`flagValues` si el type-check confirma que no hay referencias.
- `useI18n.ts:245-250` (ES) y `:555-560` (EN): quitar las cinco entradas Platzi, dejar `Introducción a la IA Generativa — Duke/Coursera (2025)`. Son arrays independientes; ningún test ni JSON-LD los referencia.

## Fase 4 — Portafolio: relato DropAudio y solapamiento laboral

- `caseStudies.ts:42-43` y `projectDetails.ts:71-72`: pasar de "un distribuidor vendía por WhatsApp" a primera persona de fundador, alineado con `useI18n.ts:88`/`:398` y `caseStudies.ts:38`.
- Añadir en el caso (y en `projectDetails.ts:90-92`) la línea de operación delegada: ventas y entregas las lleva el equipo; tu rol es producto, arquitectura e infraestructura.
- `useI18n.ts:215`/`:525` (VIC, Ene 2023 — Jul 2025) y `:226`/`:536` (RenéDessés, Ene—Sep 2021): añadir la aclaración de consultoría por horas autorizada en paralelo, para que el solapamiento con Ea2technology no se lea como doble empleo.
- `useI18n.ts:240`/`:550` (graduación Abr 2025): añadir media línea de "trabajo profesional en paralelo a la carrera", el mismo encuadre que ya usa el README de GitHub.

## Fase 5 — GitHub (vía `gh api`)

- README de perfil (`Dan178A`): titular a `Senior Backend & Real-Time Systems Engineer` y tagline alineado; el resto del README que ya reescribimos se mantiene.
- `LICENSE` MIT en los 7 repos nuevos (`syncshell`, `kipugrid`, `cloakreel`, `pinlens`, `foliopress`, `bridgemind`, `meshpulse`).
- Renombrar `System_Stabilitation_Interpolation` → `System_Stabilization_Interpolation` (GitHub redirige; arregla el typo que rompía el enlace).
- Archivar `Dan178a_` (vacío) y `demo-skills-superpowers-gstack-mattpocock`; dejar el fork `RMA-MANAGEMENT-SYSTEM`.
- `agentdesk`: rama por defecto `main` en vez de `feature/agentdesk`.

## Verificación

1. `npx vue-tsc --build` — sin errores de tipo.
2. `npx vitest run` — los dos specs deben pasar (el de ecosistema fija 7 sistemas, 575 tests y el `<h2>`; no se toca).
3. `npm run build` y luego `grep -riE "deel|EOR|120\+|102\+|126 verified|Full-Stack" dist/` — debe salir vacío salvo falsos positivos justificados.
4. Abrir el build en el navegador (ES y EN, home y `/services`) para revisar el hero, la sección de educación y el caso DropAudio.
5. Comprobar los enlaces del README de GitHub y que las descripciones nuevas sigan en inglés.

## Fuera de alcance

LinkedIn, Upwork y GetOnBoard no se pueden editar desde aquí: te dejaré el texto exacto del titular para pegar. Tampoco re-renderizo `og-cover.jpg` ni traduzco los README de los repos nuevos en esta pasada, salvo que lo pidas.
