<div align="center">

<img src="public/1699966173589.jpg" width="120" height="120" style="border-radius:50%;object-fit:cover;" alt="Daniel Silva" />

# Daniel Silva — Portfolio & Resume Landing

**Ingeniero de Software y Sistemas** · Tiempo real e IoT industrial · Arquitectura offline-first · IA aplicada

[![Live Demo](https://img.shields.io/badge/🔴_LIVE_DEMO-my--resume--landing.vercel.app-00c896?style=for-the-badge)](https://www.danielsilvarojas.dev/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Daniel_Silva-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/daniel-alejandro-silva-rojas/)
[![GitHub](https://img.shields.io/badge/GitHub-Dan178A-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Dan178A)
[![Email](https://img.shields.io/badge/Email-dsrglrm%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:dsrglrm@gmail.com)

![Vue 3](https://img.shields.io/badge/Vue.js-3.5-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/State-Pinia-FFD24C?style=flat-square&logo=vuedotjs&logoColor=black)
![Vue Router](https://img.shields.io/badge/Router-Vue_Router-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

**[🇪🇸 Leer en Español](#-español)** &nbsp;·&nbsp; **[🇬🇧 Read in English](#-english)**

</div>

<br/>

<div align="center">
  <img src="screencapture-my-resume-landing-vercel-app-2026-09-01-12_27_30.png" alt="Preview del portafolio de Daniel Silva" width="820" />
</div>

<br/>

---

## 🇪🇸 Español

### ✨ Sobre el proyecto

Este repositorio contiene el código fuente de mi **portafolio / landing de currículum**: una single-page application construida con **Vue 3 + Vite + TypeScript** y pre-renderizada con **vite-ssg** para SEO real, que sirve como carta de presentación técnica. No es una plantilla genérica: todo el contenido (experiencia, proyectos, stack) se gestiona como datos tipados en TypeScript, con soporte bilingüe **ES/EN** nativo, animaciones cuidadas (aurora background, tilt 3D, spotlight, marquee), doce casos de estudio —cada uno con su propia animación HyperFrames—, entre ellos mi proyecto insignia (**DropAudio CCS**, e-commerce en producción) y los ocho sistemas open source con CI, y un visor de CV con 4 variantes (idioma × perfil).

> Cinco años, cuatro sistemas privados en producción y ocho sistemas open source con CI: telemetría en tiempo real (1–10 ms), control de hardware IoT industrial en red, ecosistemas offline-first e IA aplicada. Disponible para proyectos freelance y roles senior remotos.

### 🚀 Demo en vivo

**[www.danielsilvarojas.dev →](https://www.danielsilvarojas.dev/)**

### 🧩 Características

| | |
|---|---|
| 🌐 **i18n propio (ES/EN)** | Sistema de traducción ligero sin dependencias, con una URL real por idioma (`/`, `/es`, `/services`, `/es/services`) y persistencia de la preferencia en `localStorage`. |
| 📄 **CV multi-perfil** | Visor de PDF embebido con 4 combinaciones (Español/Inglés × Full Stack/Backend & IA). |
| 🏆 **Caso de estudio destacado** | DropAudio CCS abre la sección de casos con su cifra protagonista, ficha técnica y enlaces a la tienda y al asesor en vivo. |
| 🎬 **Doce casos animados** | Cada caso de estudio tiene su propia animación HyperFrames (ES/EN), una cifra protagonista, stack, pruebas y ficha técnica; las tarjetas del catálogo reutilizan el vídeo como vista previa. |
| 🗂️ **Proyectos filtrables** | Catálogo de 16 proyectos con filtro por categoría (Computer Vision, IA, Web, APIs, Open Source) y modal de detalle enriquecido (arquitectura, stack, cómo ejecutarlo). |
| 🛰️ **Ecosistema open source** | Sección propia para ocho sistemas públicos con enlace directo al código, al pipeline de CI y a su ficha técnica, y un tablero de compilación animado con HyperFrames. |
| 🔌 **Enriquecimiento con la API de GitHub** | Los proyectos públicos consultan metadata en vivo (lenguaje, URL) desde la API de GitHub, con fallback a datos locales si la API falla o el repo es privado. |
| ⚡ **Rendimiento y SEO** | Pre-renderizado estático (`vite-ssg`), JSON-LD estructurado (ProfilePage, FAQPage, SoftwareSourceCode, Service), sitemap, `robots.txt` y `llms.txt` para motores de búsqueda y agentes de IA. |
| 🛒 **Demo de catálogo online** | Landing `/es/catalogo-online` (EN `/online-catalog`) con una demo funcional en el navegador: catálogo con búsqueda y filtros, carrito, pedidos, panel de administración y persistencia en `localStorage`. Oferta: plan mensual desde $30 USD o sistema a medida desde $300 USD. |
| 🎨 **UI premium** | Fondo tipo aurora, efecto tilt 3D en tarjetas, spotlight cursor-aware, marquee de tecnologías y revelado al hacer scroll respetando `prefers-reduced-motion`. |

### 🛠️ Stack tecnológico

**Frontend**
`Vue 3` · `TypeScript` · `Vite 8` · `vite-ssg` (SSG) · `Pinia` · `Vue Router` · `Font Awesome`

**Testing & tooling**
`Vitest` · `@vue/test-utils` · `vue-tsc` · `jsdom`

**Contenido representado en el portafolio** (mi stack real de trabajo)
`Python` · `Rust` · `C++` · `Nuxt 3` · `Supabase / PostgreSQL` · `FastAPI` · `gRPC` · `PyTorch` · `OpenCV` · `Redis` · `AWS` · `Docker` · `Vercel`

### 📁 Estructura del proyecto

```
my_resume_landing/
├── public/                       # Estáticos: CVs (PDF), avatar, robots.txt, sitemap.xml, llms.txt
├── motion/                       # Composiciones HyperFrames (casos y tablero del ecosistema)
├── src/
│   ├── assets/main.css           # Estilos globales y variables de diseño
│   ├── components/
│   │   └── Portfolio.vue         # Landing principal: hero, impacto, experiencia, proyectos, ecosistema, contacto
│   ├── composables/
│   │   ├── useI18n.ts            # Sistema i18n ligero ES/EN (sin dependencias)
│   │   ├── projectDetails.ts     # Contenido enriquecido por proyecto para el modal de detalle
│   │   └── ecosystem.ts          # Ecosistema open source: 8 sistemas, enlaces y fichas técnicas
│   ├── router/index.ts
│   ├── stores/counter.ts
│   ├── __tests__/                # Vitest (App + contrato del ecosistema)
│   ├── App.vue
│   └── main.ts
├── index.html                    # Meta tags, Open Graph, JSON-LD (SEO/GEO)
├── vite.config.ts / vitest.config.ts
└── package.json
```

### ⚙️ Instalación y uso local

Requisitos: Node.js `^20.19.0` o `>=22.12.0`.

```bash
# 1. Clonar el repositorio
git clone https://github.com/Dan178A/my_resume_landing.git
cd my_resume_landing

# 2. Instalar dependencias
npm install

# 3. Levantar el entorno de desarrollo
npm run dev

# 4. Compilar para producción (type-check + build estático)
npm run build

# 5. Previsualizar el build de producción
npm run preview

# 6. Correr las pruebas unitarias (una vez) y verificar el build contra invariantes SEO
npm run test
npm run verify
```

### 📌 Proyectos destacados dentro del portafolio

| Proyecto | Stack | Categoría |
|---|---|---|
| **[DropAudio CCS](https://dropaudioccs.com)** — e-commerce en producción con panel de administración, checkout multimoneda y recomendador de audio | Nuxt 3 · Supabase · PostgreSQL | Web |
| **RealtimeVoiceAssistant** — asistente de voz conversacional en tiempo real con Gemini Live | Rust · Python · Gemini | IA |
| **System_Stabilization_Interpolation** — tesis de grado: estabilización de video con mallas de movimiento | Python · OpenCV | Computer Vision |
| **FlowNet_Video_Stabilization** — estabilización de video con deep learning (optical flow) | Python · PyTorch | Computer Vision |
| **Camara_OCR_Python** — herramienta de inspección industrial con visión por computadora y OCR | Python · OCR | Computer Vision |
| **extract-rif** — microservicio que extrae datos estructurados de documentos fiscales | FastAPI · PaddleOCR | API |
| **bolsa-valores-caracas-api** — API pública con datos de la Bolsa de Valores de Caracas | FastAPI · Selenium | API |
| **[KipuGrid](https://github.com/Dan178A/kipugrid)** — workspace multi-tenant guiado por catálogo, con RLS forzado en PostgreSQL | Go · PostgreSQL 17 · Nuxt 4 | Open Source |
| **[FolioPress](https://github.com/Dan178A/foliopress)** — compilador JSON → Typst → PDF determinista con exportación DOCX | Go · Typst · Next.js 15 | Open Source |
| **[BridgeMind](https://github.com/Dan178A/bridgemind)** — copiloto que nunca escribe SQL: RPC con whitelist y RAG con citas | FastAPI · Qdrant · PostgreSQL | Open Source |
| **[SyncShell](https://github.com/Dan178A/syncshell)** — escritorio offline-first con actualizador atómico y rollback | Tauri 2 · Rust · SQLite | Open Source |
| **[PinLens](https://github.com/Dan178A/pinlens)** — evidencia fotográfica georreferenciada en planos 2D | Go · WebSockets · Next.js 15 | Open Source |
| **[MeshPulse](https://github.com/Dan178A/meshpulse)** — estudio 3D: limpieza de mallas en Rust/WASM y visor Three.js | Rust · WASM · Three.js · Nuxt 4 | Open Source |
| **[CloakReel](https://github.com/Dan178A/cloakreel)** — compuerta anti-fugas fail-closed antes de publicar | Rust · EXIF · ffprobe · Nuxt 4 | Open Source |
| **[VoicePilot](https://github.com/Dan178A/voicepilot)** — agente de voz de IA sobre Twilio ConversationRelay con webhooks firmados y ventana TCPA | FastAPI · Twilio · PostgreSQL 17 | Open Source |

*Los ocho sistemas open source tienen su pipeline de CI en verde y pruebas reales. El detalle completo está en las secciones "Proyectos" y "Ecosistema open source" del [portafolio en vivo](https://www.danielsilvarojas.dev/).*

### 👨‍💻 Sobre mí

**Ingeniero de Software Senior — Full Stack & IA**, con sede en Caracas, Venezuela, disponible para roles remotos.

- **Lead Performance & Systems Engineer** en Ea2technology (Canadá, remoto) — Digital Twin industrial y arquitectura WebSocket full-duplex que redujo la latencia de 200–500 ms a 1–10 ms.
- **Fundador & Arquitecto de Software** de DropAudio CCS — e-commerce en producción sobre Nuxt 3 + Supabase, con 275 reseñas verificadas (52 Marketplace · 84 Google · 139 web).
- **Consultor de Rendimiento & Ingeniero de Algoritmos** (freelance, sector marítimo/petrolero) — motores de estabilización de video con optical flow y FlowNet.
- **B.Sc. en Ciencias de la Computación** — LUZ-IUTA, Universidad del Zulia.

### 📬 Contacto

[![WhatsApp](https://img.shields.io/badge/WhatsApp-Escríbeme-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/584142317561)
[![Email](https://img.shields.io/badge/Email-dsrglrm%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:dsrglrm@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Conectemos-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/daniel-alejandro-silva-rojas/)

<br/>

---

## 🇬🇧 English

### ✨ About the project

This repository holds the source code of my **portfolio / resume landing page**: a single-page application built with **Vue 3 + Vite + TypeScript** and pre-rendered with **vite-ssg** for real SEO, serving as my technical calling card. It's not a generic template — every piece of content (experience, projects, tech stack) is managed as typed TypeScript data, with native **ES/EN** bilingual support, polished animations (aurora background, 3D tilt, cursor-aware spotlight, marquee), twelve case studies —each with its own HyperFrames animation— including my flagship project (**DropAudio CCS**, a live e-commerce platform) and the eight open-source systems with CI, plus a multi-profile resume viewer (4 combinations).

> Five years, four private production systems and eight open-source systems with CI: real-time telemetry (1–10 ms), networked industrial IoT hardware control, offline-first ecosystems and applied AI. Available for freelance projects and senior remote roles.

### 🚀 Live demo

**[www.danielsilvarojas.dev →](https://www.danielsilvarojas.dev/)**

### 🧩 Features

| | |
|---|---|
| 🌐 **Custom i18n (ES/EN)** | Lightweight, dependency-free translation system with a real URL per language (`/`, `/es`, `/services`, `/es/services`) and `localStorage` preference persistence. |
| 📄 **Multi-profile resume** | Embedded PDF viewer with 4 combinations (Spanish/English × Full Stack/Backend & AI). |
| 🏆 **Flagship case study** | DropAudio CCS opens the case-study section with its headline figure, technical sheet and links to the live store and advisor. |
| 🎬 **Twelve animated case studies** | Every case study ships its own HyperFrames animation (ES/EN), a headline figure, stack, tests and a technical sheet; catalog cards reuse the video as a preview. |
| 🗂️ **Filterable project catalog** | 16 projects filterable by category (Computer Vision, AI, Web, APIs, Open Source) with a rich detail modal (architecture, stack, how to run it). |
| 🛰️ **Open-source ecosystem** | A dedicated section for eight public systems with direct links to the code, the CI pipeline and the technical sheet, plus an animated build board rendered with HyperFrames. |
| 🔌 **GitHub API enrichment** | Public projects fetch live metadata (language, URL) from the GitHub API, falling back to local data if the API fails or the repo is private. |
| ⚡ **Performance & SEO** | Static pre-rendering (`vite-ssg`), structured JSON-LD (ProfilePage, FAQPage, SoftwareSourceCode, Service), sitemap, `robots.txt` and `llms.txt` for search engines and AI agents. |
| 🛒 **Online catalog demo** | Landing `/online-catalog` (ES `/es/catalogo-online`) with a working browser demo: searchable catalog, cart, orders, admin panel and `localStorage` persistence. Offer: managed plan from $30 USD/month or custom system from $300 USD. |
| 🎨 **Premium UI** | Aurora-style background, 3D tilt on cards, cursor-aware spotlight, tech marquee, and scroll-reveal animations that respect `prefers-reduced-motion`. |

### 🛠️ Tech stack

**Frontend**
`Vue 3` · `TypeScript` · `Vite 8` · `vite-ssg` (SSG) · `Pinia` · `Vue Router` · `Font Awesome`

**Testing & tooling**
`Vitest` · `@vue/test-utils` · `vue-tsc` · `jsdom`

**Represented throughout the portfolio content** (my day-to-day stack)
`Python` · `Rust` · `C++` · `Nuxt 3` · `Supabase / PostgreSQL` · `FastAPI` · `gRPC` · `PyTorch` · `OpenCV` · `Redis` · `AWS` · `Docker` · `Vercel`

### 📁 Project structure

```
my_resume_landing/
├── public/                       # Static assets: resumes (PDF), avatar, robots.txt, sitemap.xml, llms.txt
├── src/
│   ├── assets/main.css           # Global styles & design tokens
│   ├── components/
│   │   └── Portfolio.vue         # Main landing: hero, impact, experience, projects, contact
│   ├── composables/
│   │   ├── useI18n.ts            # Lightweight, dependency-free ES/EN i18n
│   │   └── projectDetails.ts     # Rich per-project content for the detail modal
│   ├── router/index.ts
│   ├── stores/counter.ts
│   ├── __tests__/App.spec.ts     # Vitest unit tests
│   ├── App.vue
│   └── main.ts
├── index.html                    # Meta tags, Open Graph, JSON-LD (SEO/GEO)
├── vite.config.ts / vitest.config.ts
└── package.json
```

### ⚙️ Local setup

Requirements: Node.js `^20.19.0` or `>=22.12.0`.

```bash
# 1. Clone the repository
git clone https://github.com/Dan178A/my_resume_landing.git
cd my_resume_landing

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Build for production (type-check + static build)
npm run build

# 5. Preview the production build
npm run preview

# 6. Run unit tests (one-shot) and verify the build against SEO invariants
npm run test
npm run verify
```

### 📌 Featured projects inside the portfolio

| Project | Stack | Category |
|---|---|---|
| **[DropAudio CCS](https://dropaudioccs.com)** — production e-commerce with an admin panel, multi-currency checkout and an audio recommender | Nuxt 3 · Supabase · PostgreSQL | Web |
| **RealtimeVoiceAssistant** — real-time conversational voice assistant with Gemini Live | Rust · Python · Gemini | AI |
| **System_Stabilization_Interpolation** — undergraduate thesis: video stabilization with motion meshes | Python · OpenCV | Computer Vision |
| **FlowNet_Video_Stabilization** — deep-learning video stabilization (optical flow) | Python · PyTorch | Computer Vision |
| **Camara_OCR_Python** — industrial inspection tool with computer vision and OCR | Python · OCR | Computer Vision |
| **extract-rif** — microservice extracting structured data from fiscal documents | FastAPI · PaddleOCR | API |
| **bolsa-valores-caracas-api** — public API serving Caracas Stock Exchange data | FastAPI · Selenium | API |
| **[KipuGrid](https://github.com/Dan178A/kipugrid)** — catalog-driven multi-tenant workspace with forced RLS in PostgreSQL | Go · PostgreSQL 17 · Nuxt 4 | Open Source |
| **[FolioPress](https://github.com/Dan178A/foliopress)** — deterministic JSON → Typst → PDF compiler with DOCX export | Go · Typst · Next.js 15 | Open Source |
| **[BridgeMind](https://github.com/Dan178A/bridgemind)** — a copilot that never writes SQL: whitelisted RPC and RAG with citations | FastAPI · Qdrant · PostgreSQL | Open Source |
| **[SyncShell](https://github.com/Dan178A/syncshell)** — offline-first desktop shell with an atomic updater and rollback | Tauri 2 · Rust · SQLite | Open Source |
| **[PinLens](https://github.com/Dan178A/pinlens)** — georeferenced photo evidence anchored to 2D plans | Go · WebSockets · Next.js 15 | Open Source |
| **[MeshPulse](https://github.com/Dan178A/meshpulse)** — 3D studio: mesh cleanup in Rust/WASM with a Three.js viewport | Rust · WASM · Three.js · Nuxt 4 | Open Source |
| **[CloakReel](https://github.com/Dan178A/cloakreel)** — fail-closed leak gate before publishing a deliverable | Rust · EXIF · ffprobe · Nuxt 4 | Open Source |
| **[VoicePilot](https://github.com/Dan178A/voicepilot)** — AI voice intake agent on Twilio ConversationRelay with signed webhooks and a TCPA window | FastAPI · Twilio · PostgreSQL 17 | Open Source |

*All eight open-source systems ship a passing CI pipeline and real tests. Full details live in the "Projects" and "Open-source ecosystem" sections of the [live portfolio](https://www.danielsilvarojas.dev/).*

### 👨‍💻 About me

**Senior Software Engineer — Full Stack & AI**, based in Caracas, Venezuela, available for remote roles.

- **Lead Performance & Systems Engineer** at Ea2technology (Canada, remote) — industrial Digital Twin and a full-duplex WebSocket architecture that cut latency from 200–500 ms to 1–10 ms.
- **Founder & Software Architect** of DropAudio CCS — a production e-commerce platform on Nuxt 3 + Supabase with 275 verified reviews (52 Marketplace · 84 Google · 139 web).
- **Software Performance Consultant & Algorithm Engineer** (freelance, maritime/oil sector) — video stabilization engines using optical flow and FlowNet.
- **B.Sc. in Computer Science** — LUZ-IUTA, University of Zulia.

### 📬 Contact

[![WhatsApp](https://img.shields.io/badge/WhatsApp-Message_me-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/584142317561)
[![Email](https://img.shields.io/badge/Email-dsrglrm%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:dsrglrm@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Let's_connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/daniel-alejandro-silva-rojas/)

<br/>

---

<div align="center">

Diseñado y construido por **Daniel Silva** · Designed and built by **Daniel Silva**

*Código de portafolio personal — disponible para consulta y referencia técnica.*
*Personal portfolio code — available for review and technical reference.*

</div>

---

## ⚙️ Variables de entorno / Environment variables

| Variable | Uso |
|---|---|
| `VITE_WEB3FORMS_KEY` | Access key de [Web3Forms](https://web3forms.com) que entrega el formulario de contacto a dsrglrm@gmail.com. Es **pública por diseño** (se usa desde el navegador). Si está vacía, el formulario cae de vuelta a un `mailto:` prellenado. Configúrala en `.env.local` para desarrollo y en Vercel → Settings → Environment Variables para producción. |

<sub>EN: `VITE_WEB3FORMS_KEY` is the Web3Forms access key that delivers the contact form to dsrglrm@gmail.com. It is public by design (browser-side). When empty, the form falls back to a prefilled `mailto:` link.</sub>
