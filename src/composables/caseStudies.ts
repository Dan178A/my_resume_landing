/* Casos de estudio: los proyectos que más dicen de cómo trabajo, contados como
   problema → qué construí → resultado. Las cifras salen de projectDetails.ts y
   de llms.txt; no agregar números que no estén respaldados ahí. */

import type { Bilingual } from './projectDetails'

export interface CaseLink {
    label: Bilingual
    href: string
    icon: string
}

export interface CaseStudy {
    id: string
    /* Nombre del proyecto en `projects` / `projectDetails`, para abrir el detalle. */
    project?: string
    cat: 'cv' | 'ai' | 'web' | 'api'
    kind: Bilingual
    title: Bilingual
    /* La cifra protagonista: opcionalmente un "antes" y siempre un "después". */
    outcome: { from?: string | Bilingual; to: string | Bilingual; label: Bilingual }
    problem: Bilingual
    built: Bilingual
    result: Bilingual
    facts: Bilingual[]
    stack: string[]
    links: CaseLink[]
    media: { src: Bilingual; poster: Bilingual; alt: Bilingual; caption: Bilingual }
    /* true = oculto temporalmente en la web (se conserva aquí para reactivarlo). */
    hidden?: boolean
}

const allCaseStudies: CaseStudy[] = [
    {
        id: 'dropaudio',
        project: 'DropAudio CCS',
        cat: 'web',
        kind: { es: 'Producto propio, en producción', en: 'My own product, in production' },
        title: { es: 'DropAudio CCS', en: 'DropAudio CCS' },
        outcome: { to: '275', label: { es: 'reseñas verificadas de clientes reales · diciembre 2026', en: 'verified reviews from real customers · December 2026' } },
        problem: {
            es: 'Mi tienda de audio KZ vendía por WhatsApp y hojas de cálculo: sin catálogo navegable, con precios en tres monedas que cambian a diario y entregas coordinadas a mano.',
            en: 'My KZ audio store sold through WhatsApp and spreadsheets: no browsable catalog, prices in three currencies that change daily, and deliveries coordinated by hand.',
        },
        built: {
            es: 'Una sola app en Nuxt 3 y Supabase con la tienda pública y el panel de administración: recomendador de audífonos en 3 pasos, comparador técnico, checkout en USDT, Zinli y Pago Móvil con tasas BCV en vivo, inventario, entregas por km y avisos push.',
            en: 'A single Nuxt 3 and Supabase app covering the public store and the admin panel: a 3-step headphone recommender, a technical comparator, checkout in USDT, Zinli and Pago Móvil with live BCV rates, inventory, per-km deliveries and push alerts.',
        },
        result: {
            es: 'La tienda opera a diario con 275 reseñas verificadas a diciembre de 2026. Si Supabase cae, el catálogo de respaldo sigue vendiendo y el checkout igual arma el pedido por WhatsApp. Ventas y entregas las lleva el equipo; mi rol es producto, arquitectura e infraestructura.',
            en: 'The store runs every day with 275 verified reviews as of December 2026. If Supabase goes down, the backup catalog keeps selling and checkout still builds the order over WhatsApp. Sales and deliveries are handled by the team; my role is product, architecture and infrastructure.',
        },
        facts: [
            { es: '19 modelos en catálogo', en: '19 models in the catalog' },
            { es: 'Escritura protegida con RLS e is_admin()', en: 'Writes locked down with RLS and is_admin()' },
            { es: 'Recordatorios de entrega con pg_cron y Web Push', en: 'Delivery reminders via pg_cron and Web Push' },
        ],
        stack: ['Nuxt 3', 'Supabase', 'PostgreSQL', 'Tailwind', 'Vercel', 'Web Push'],
        links: [
            { label: { es: 'Ver la tienda', en: 'Visit the store' }, href: 'https://dropaudioccs.com', icon: 'fa-solid fa-arrow-up-right-from-square' },
            { label: { es: 'Probar el asesor', en: 'Try the advisor' }, href: 'https://dropaudioccs.com/asesorate', icon: 'fa-solid fa-wand-magic-sparkles' },
            { label: { es: 'Tablero de diseño', en: 'Design board' }, href: '/dropaudioccs-portafolio', icon: 'fa-solid fa-object-group' },
        ],
        media: {
            src: { es: '/cases/dropaudio.es.mp4', en: '/cases/dropaudio.en.mp4' }, poster: { es: '/cases/dropaudio.es.jpg', en: '/cases/dropaudio.en.jpg' },
            alt: { es: 'Animación del recomendador de DropAudio: tres preguntas, un audífono sugerido y el pago en tres monedas.', en: 'DropAudio recommender animation: three questions, a suggested headphone and checkout in three currencies.' },
            caption: { es: 'Flujo real: recomendador de 3 pasos, ficha de producto y checkout con tasas BCV/USDT en vivo.', en: 'Live flow: 3-step recommender, product page and checkout with live BCV/USDT rates.' },
        },
    },
    {
        id: 'reel-studio',
        project: 'dropaudio-reel-studio',
        cat: 'ai',
        kind: { es: 'Herramienta interna con IA local', en: 'Internal tool with local AI' },
        title: { es: 'DropAudio Reel Studio', en: 'DropAudio Reel Studio' },
        outcome: { from: '2 h', to: '15 min', label: { es: 'de edición por cada reel', en: 'of editing per reel' } },
        problem: {
            es: 'Cada reel de la tienda exigía revisar a mano todo lo grabado en el teléfono para encontrar las tomas usables. Eran unas 2 horas por pieza.',
            en: 'Every reel for the store meant manually reviewing all the phone footage to find usable takes. About two hours per piece.',
        },
        built: {
            es: 'Una app de escritorio que transcribe con faster-whisper, describe y puntúa cada toma con modelos de visión que corren en la misma máquina, escribe el guion y entrega el proyecto armado en CapCut a 1080×1920.',
            en: 'A desktop app that transcribes with faster-whisper, describes and scores each take with vision models running on the same machine, writes the script and delivers the assembled 1080×1920 CapCut project.',
        },
        result: {
            es: 'El montaje baja a unos 15 minutos y casi todo corre sin supervisión. El material nunca sale de la computadora.',
            en: 'Editing drops to about 15 minutes, mostly unattended. Footage never leaves the computer.',
        },
        facts: [
            { es: 'Fotogramas estáticos descartados antes de llamar al modelo', en: 'Static frames skipped before any model call' },
            { es: 'Análisis reanudable: un corte cuesta un archivo, no la corrida', en: 'Resumable analysis: a crash costs one file, not the run' },
            { es: 'Guion por reglas como respaldo si el modelo falla', en: 'Rule-based script fallback if the model fails' },
        ],
        stack: ['Python', 'faster-whisper', 'Ollama', 'pyCapCut', 'ffmpeg', 'PyInstaller'],
        links: [
            { label: { es: 'Ver el código', en: 'View the code' }, href: 'https://github.com/Dan178A/dropaudio-reel-studio', icon: 'fa-brands fa-github' },
        ],
        media: {
            src: { es: '/cases/reel-studio.es.mp4', en: '/cases/reel-studio.en.mp4' }, poster: { es: '/cases/reel-studio.es.jpg', en: '/cases/reel-studio.en.jpg' },
            alt: { es: 'Animación del flujo de Reel Studio: tomas puntuadas, guion y línea de tiempo de CapCut.', en: 'Reel Studio pipeline animation: scored takes, script and CapCut timeline.' },
            caption: { es: 'Pipeline local: transcripción, puntuación de tomas, guion y línea de tiempo exportada a CapCut.', en: 'Local pipeline: transcription, take scoring, script and timeline exported to CapCut.' },
        },
    },
    {
        id: 'monitoring',
        /* Desactivado temporalmente. Poner en false (o borrar) para volver a mostrarlo. */
        hidden: false,
        /* Genérico a propósito: trabajo para un cliente bajo confidencialidad. No nombrar
           cliente, sector, equipo inspeccionado ni cifras del código, y no mostrar capturas
           ni dibujos del sistema, sin autorización escrita del cliente. */
        cat: 'cv',
        kind: { es: 'Sistema industrial para un cliente', en: 'Industrial system for a client' },
        title: { es: 'Monitoreo industrial con control de cámaras en red', en: 'Industrial monitoring with networked camera control' },
        outcome: { to: { es: '5 años', en: '5 years' }, label: { es: 'operando en planta, sin soporte técnico en sitio', en: 'running on the plant floor, with no on-site tech support' } },
        problem: {
            es: 'Operar cámaras industriales repartidas entre dos equipos en red, en un lugar donde nadie puede ir a reiniciar nada si algo se cuelga.',
            en: 'Operating industrial cameras split across two networked machines, somewhere nobody can go restart anything if it hangs.',
        },
        built: {
            es: 'Una app de escritorio en Python donde el mismo ejecutable asume su rol en cada equipo sin configuración manual, transfiere las imágenes por bloques y pone un timeout explícito en cada frontera de red.',
            en: 'A Python desktop app where the same executable takes its role on each machine with no manual setup, transfers images in chunks and puts an explicit timeout on every network boundary.',
        },
        result: {
            es: 'Una cámara apagada ya no congela la interfaz. El sistema lleva cinco años en uso real y se distribuye con instalador versionado.',
            en: 'A powered-off camera no longer freezes the interface. The system has been in real use for five years and ships with a versioned installer.',
        },
        facts: [
            { es: 'Rol automático al arrancar: servidor o cliente', en: 'Automatic role at startup: server or client' },
            { es: 'Transferencia de imágenes por bloques con reensamblado', en: 'Chunked image transfer with reassembly' },
            { es: 'Pruebas automatizadas con pytest', en: 'Automated tests with pytest' },
        ],
        stack: ['Python', 'PyQt5', 'OpenCV', 'TCP', 'pytest'],
        links: [],
        media: {
            src: { es: '/cases/monitoring.es.mp4', en: '/cases/monitoring.en.mp4' }, poster: { es: '/cases/monitoring.es.jpg', en: '/cases/monitoring.en.jpg' },
            alt: { es: 'Animación: dos equipos en red controlan cámaras y cada enlace tiene su propio timeout.', en: 'Animation: two networked machines control cameras and every link has its own timeout.' },
            caption: { es: 'Dos equipos, un ejecutable: transferencia de imágenes por bloques y timeouts en cada enlace.', en: 'Two machines, one executable: chunked image transfer and timeouts on every link.' },
        },
    },
    {
        id: 'stabilization',
        project: 'FlowNet_Video_Stabilization',
        cat: 'cv',
        kind: { es: 'Investigación aplicada', en: 'Applied research' },
        title: { es: 'Estabilización de video', en: 'Video stabilization' },
        outcome: { to: '2 enfoques', label: { es: 'clásico y con deep learning, comparables lado a lado', en: 'classic and deep learning, comparable side by side' } },
        problem: {
            es: 'El video grabado con el teléfono tiembla. Mi tesis de grado proponía pesos adaptativos predichos por IA, pero el código original solo corría por consola y no los implementaba.',
            en: 'Handheld phone video shakes. My undergraduate thesis proposed AI-predicted adaptive weights, but the original code only ran from the command line and did not implement them.',
        },
        built: {
            es: 'Dos estabilizadores: uno por malla, flujo óptico e interpolación, con una red que predice sus pesos y una interfaz web de antes y después; y otro que estima el movimiento de cámara con un PWC-Net destilado y suaviza la trayectoria con optimización cuadrática.',
            en: 'Two stabilizers: one using a mesh, optical flow and interpolation, with a network predicting its weights and a before/after web UI; and one that estimates camera motion with a distilled PWC-Net and smooths the path with quadratic programming.',
        },
        result: {
            es: 'Los resultados se miden con MSE, RMSE, PSNR y SSIM, y la versión con GPU estabiliza videos nuevos sin reentrenar.',
            en: 'Results are measured with MSE, RMSE, PSNR and SSIM, and the GPU version stabilizes new videos without retraining.',
        },
        facts: [
            { es: 'Progreso en vivo por SSE desde FastAPI', en: 'Live progress over SSE from FastAPI' },
            { es: 'Corrección geométrica y fotométrica combinadas', en: 'Geometric and photometric correction combined' },
            { es: 'Tesis de grado, Universidad del Zulia', en: 'Undergraduate thesis, University of Zulia' },
        ],
        stack: ['Python', 'PyTorch', 'OpenCV', 'scikit-learn', 'FastAPI', 'CUDA'],
        links: [
            { label: { es: 'Código con deep learning', en: 'Deep learning code' }, href: 'https://github.com/Dan178A/FlowNet_Video_Stabilization', icon: 'fa-brands fa-github' },
            { label: { es: 'Código de la tesis', en: 'Thesis code' }, href: 'https://github.com/Dan178A/System_Stabilization_Interpolation', icon: 'fa-brands fa-github' },
        ],
        media: {
            src: { es: '/cases/stabilization.es.mp4', en: '/cases/stabilization.en.mp4' }, poster: { es: '/cases/stabilization.es.jpg', en: '/cases/stabilization.en.jpg' },
            alt: { es: 'Animación: la trayectoria temblorosa de la cámara se convierte en una curva suave.', en: 'Animation: the shaky camera path turns into a smooth curve.' },
            caption: { es: 'Estimación de movimiento por malla y flujo óptico, comparada antes/después sobre video real.', en: 'Mesh and optical-flow motion estimation, compared before/after on real footage.' },
        },
    },

    /* --- Ecosistema open source: un caso por sistema, con su propia animación --- */
    {
        id: 'kipugrid',
        project: 'kipugrid',
        cat: 'web',
        kind: { es: 'Open source · SaaS multi-tenant', en: 'Open source · multi-tenant SaaS' },
        title: { es: 'KipuGrid', en: 'KipuGrid' },
        outcome: {
            from: { es: 'filtros en la app', en: 'filters in the app' },
            to: { es: 'RLS en el motor', en: 'RLS in the engine' },
            label: { es: 'el aislamiento entre organizaciones lo impone PostgreSQL', en: 'isolation between organizations is enforced by PostgreSQL' },
        },
        problem: {
            es: 'Un workspace guiado por catálogo suele apoyarse en el código para no mezclar datos entre clientes: un `WHERE` olvidado y la fuga ya ocurrió.',
            en: 'A catalog-driven workspace usually relies on application code to keep tenants apart: one forgotten `WHERE` and the leak already happened.',
        },
        built: {
            es: 'Migraciones con `FORCE ROW LEVEL SECURITY` en todas las tablas de `core`, un rol `kipu_app` sin privilegios y `WithTenantTx`, que fija el usuario con `SET LOCAL` en cada transacción. Los filtros se compilan contra una whitelist y viajan como parámetros de pgx.',
            en: 'Migrations with `FORCE ROW LEVEL SECURITY` on every `core` table, an unprivileged `kipu_app` role and `WithTenantTx`, which sets the user with `SET LOCAL` in each transaction. Filters compile against a whitelist and travel as pgx parameters.',
        },
        result: {
            es: 'Seis pruebas de integración contra PostgreSQL real demuestran que la organización A nunca ve ni modifica datos de la B, incluso con 40 transacciones concurrentes y sin contexto de usuario.',
            en: 'Six integration tests against real PostgreSQL prove organization A never sees or modifies B’s data, even with 40 concurrent transactions and no user context.',
        },
        facts: [
            { es: '6 pruebas de aislamiento contra PostgreSQL real', en: '6 isolation tests against real PostgreSQL' },
            { es: '40 transacciones concurrentes sin cruces', en: '40 concurrent transactions, no crossed data' },
            { es: 'Rol sin SUPERUSER, sin BYPASSRLS y sin ser dueño', en: 'Role with no SUPERUSER, no BYPASSRLS, no ownership' },
        ],
        stack: ['Go 1.23+', 'PostgreSQL 17', 'RLS', 'Nuxt 4', 'Vue 3'],
        links: [
            { label: { es: 'Código en GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Dan178A/kipugrid', icon: 'fa-brands fa-github' },
            { label: { es: 'CI en verde', en: 'Passing CI' }, href: 'https://github.com/Dan178A/kipugrid/actions/workflows/ci.yml', icon: 'fa-solid fa-circle-check' },
        ],
        media: {
            src: { es: '/cases/kipugrid.es.mp4', en: '/cases/kipugrid.en.mp4' },
            poster: { es: '/cases/kipugrid.es.jpg', en: '/cases/kipugrid.en.jpg' },
            alt: { es: 'Animación: dos organizaciones atraviesan una puerta FORCE RLS hacia PostgreSQL y no cruzan datos.', en: 'Animation: two organizations cross a FORCE RLS gate into PostgreSQL and never cross data.' },
            caption: { es: 'Dos organizaciones en la misma base: FORCE ROW LEVEL SECURITY filtra cada fila en PostgreSQL 17.', en: 'Two organizations in one database: FORCE ROW LEVEL SECURITY filters every row in PostgreSQL 17.' },
        },
    },
    {
        id: 'foliopress',
        project: 'foliopress',
        cat: 'web',
        kind: { es: 'Open source · generación de documentos', en: 'Open source · document generation' },
        title: { es: 'FolioPress', en: 'FolioPress' },
        outcome: {
            from: { es: 'Word y capturas del DOM', en: 'Word and DOM captures' },
            to: { es: 'PDF determinista', en: 'deterministic PDF' },
            label: { es: 'la misma entrada produce el mismo byte', en: 'same input, same bytes' },
        },
        problem: {
            es: 'Los informes técnicos se maquetan a mano en Word o se capturan del navegador; el resultado cambia con el zoom, rompe saltos de página y no es reproducible.',
            en: 'Technical reports are laid out by hand in Word or captured from the browser; the result changes with zoom, breaks page jumps and is not reproducible.',
        },
        built: {
            es: 'Un contrato JSON en milímetros que el servidor valida y compila a Typst en un directorio aislado, con fuentes empaquetadas y `--creation-timestamp 0`. El mismo árbol de bloques produce también DOCX, y los activos se resuelven por UUID validado.',
            en: 'A JSON contract in millimetres that the server validates and compiles to Typst in an isolated directory, with bundled fonts and `--creation-timestamp 0`. The same block tree also produces DOCX, and assets resolve through validated UUIDs.',
        },
        result: {
            es: 'Setenta y cinco ejecuciones de prueba contra Typst real, sin skips: PDF válido, paginación consistente, índice con encabezados y salida reproducible byte a byte. Los intentos de path traversal quedan inalcanzables.',
            en: 'Seventy-five test runs against real Typst, no skips: valid PDF, consistent pagination, heading-driven table of contents and byte-for-byte reproducible output. Path traversal attempts are unreachable.',
        },
        facts: [
            { es: '75 ejecuciones de prueba contra Typst real', en: '75 test runs against real Typst' },
            { es: 'Salida reproducible byte a byte', en: 'Byte-for-byte reproducible output' },
            { es: 'Activos por UUID; path traversal imposible', en: 'UUID assets; path traversal impossible' },
        ],
        stack: ['Go 1.23+', 'Typst 0.15', 'Next.js 15', 'React 19', 'Tiptap'],
        links: [
            { label: { es: 'Código en GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Dan178A/foliopress', icon: 'fa-brands fa-github' },
            { label: { es: 'CI en verde', en: 'Passing CI' }, href: 'https://github.com/Dan178A/foliopress/actions/workflows/ci.yml', icon: 'fa-solid fa-circle-check' },
        ],
        media: {
            src: { es: '/cases/foliopress.es.mp4', en: '/cases/foliopress.en.mp4' },
            poster: { es: '/cases/foliopress.es.jpg', en: '/cases/foliopress.en.jpg' },
            alt: { es: 'Animación: los bloques JSON entran a Typst y salen como páginas de PDF y DOCX.', en: 'Animation: JSON blocks enter Typst and come out as PDF and DOCX pages.' },
            caption: { es: 'Contrato JSON en milímetros → Typst → PDF reproducible byte a byte, más export DOCX.', en: 'Millimetre JSON contract → Typst → byte-reproducible PDF, plus DOCX export.' },
        },
    },
    {
        id: 'bridgemind',
        project: 'bridgemind',
        cat: 'api',
        kind: { es: 'Open source · copiloto seguro', en: 'Open source · secure copilot' },
        title: { es: 'BridgeMind', en: 'BridgeMind' },
        outcome: {
            from: { es: 'SQL generado por el modelo', en: 'model-generated SQL' },
            to: { es: 'RPC con whitelist', en: 'whitelisted RPC' },
            label: { es: 'el modelo elige una intención; nunca escribe SQL', en: 'the model picks an intent; it never writes SQL' },
        },
        problem: {
            es: 'Consultar manuales y datos operativos en lenguaje natural es útil, pero permitir que un modelo escriba SQL abre la puerta a inyecciones y fugas entre clientes.',
            en: 'Querying manuals and operational data in natural language is useful, but letting a model write SQL opens the door to injection and cross-tenant leaks.',
        },
        built: {
            es: 'Un router determinista (`direct`, `clarify`, `rag`, `rpc_query`), un despachador con diccionario cerrado de funciones y validación Pydantic, identidad resuelta en servidor e inyectada con `SET LOCAL` por llamada, y RAG en Qdrant con `org_id` obligatorio y citas de documento y página.',
            en: 'A deterministic router (`direct`, `clarify`, `rag`, `rpc_query`), a dispatcher with a closed function dictionary and Pydantic validation, server-side identity injected with `SET LOCAL` per call, and Qdrant RAG with mandatory `org_id` and document/page citations.',
        },
        result: {
            es: 'Ciento siete pruebas con PostgreSQL 17 y Qdrant reales: aislamiento RLS entre dos organizaciones, concurrencia de 8 hilos sobre un pool compartido sin fugas, inyecciones rechazadas y citas verificables.',
            en: 'One hundred and seven tests with real PostgreSQL 17 and Qdrant: RLS isolation between two organizations, 8-thread concurrency on a shared pool with no leaks, injections rejected and verifiable citations.',
        },
        facts: [
            { es: 'Whitelist cerrada + validación Pydantic estricta', en: 'Closed whitelist + strict Pydantic validation' },
            { es: 'SET LOCAL por llamada; 8 hilos sin fugas', en: 'SET LOCAL per call; 8 threads, no leaks' },
            { es: 'Citas con documento y página', en: 'Citations with document and page' },
        ],
        stack: ['Python 3.12', 'FastAPI', 'PostgreSQL 17', 'Qdrant', 'React 19'],
        links: [
            { label: { es: 'Código en GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Dan178A/bridgemind', icon: 'fa-brands fa-github' },
            { label: { es: 'CI en verde', en: 'Passing CI' }, href: 'https://github.com/Dan178A/bridgemind/actions/workflows/ci.yml', icon: 'fa-solid fa-circle-check' },
        ],
        media: {
            src: { es: '/cases/bridgemind.es.mp4', en: '/cases/bridgemind.en.mp4' },
            poster: { es: '/cases/bridgemind.es.jpg', en: '/cases/bridgemind.en.jpg' },
            alt: { es: 'Animación: una pregunta se enruta a rpc_query y atraviesa la whitelist hasta una cita verificable.', en: 'Animation: a question routes to rpc_query and crosses the whitelist to a verifiable citation.' },
            caption: { es: 'Router determinista, RPC con whitelist y RAG con citas: el modelo nunca escribe SQL.', en: 'Deterministic router, whitelisted RPC and RAG with citations: the model never writes SQL.' },
        },
    },
    {
        id: 'syncshell',
        project: 'syncshell',
        cat: 'web',
        kind: { es: 'Open source · escritorio offline-first', en: 'Open source · offline-first desktop' },
        title: { es: 'SyncShell', en: 'SyncShell' },
        outcome: {
            from: { es: 'actualización manual', en: 'manual updates' },
            to: { es: 'swap atómico', en: 'atomic swap' },
            label: { es: 'SHA-256, zip-slip y rollback en un solo binario', en: 'SHA-256, zip-slip and rollback in a single binary' },
        },
        problem: {
            es: 'Las apps de campo se actualizan sin técnico en sitio: una descarga corrupta o un binario bloqueado puede dejar el sistema a medias, sin vuelta atrás.',
            en: 'Field apps update without a technician on site: a corrupt download or a locked binary can leave the system half-updated, with no way back.',
        },
        built: {
            es: 'Un core en Rust con SQLite en WAL, outbox idempotente por UUID y un actualizador que verifica SHA-256 antes de extraer, rechaza zip-slip y usa archivos `.pending` para completar el swap en el siguiente arranque, con rollback si el healthcheck falla.',
            en: 'A Rust core with SQLite in WAL mode, a UUID idempotent outbox and an updater that verifies SHA-256 before extracting, rejects zip-slip and uses `.pending` files to finish the swap on next start, rolling back if the healthcheck fails.',
        },
        result: {
            es: 'Cuarenta y tres pruebas Rust, 15 en Go y 17 de interfaz: zip-slip con rutas reales, swap con un binario bloqueado en Windows y rollback ante un healthcheck fallido. La app expone solo cuatro comandos IPC.',
            en: 'Forty-three Rust tests, 15 in Go and 17 UI: zip-slip with real paths, a swap while a binary is locked on Windows and rollback on a failed healthcheck. The app exposes only four IPC commands.',
        },
        facts: [
            { es: 'Outbox idempotente con idempotency_key', en: 'Idempotent outbox with an idempotency_key' },
            { es: 'SHA-256 y zip-slip antes de tocar el disco', en: 'SHA-256 and zip-slip before touching disk' },
            { es: 'Swap .pending con rollback probado en Windows', en: '`.pending` swap with rollback tested on Windows' },
        ],
        stack: ['Tauri 2', 'Rust', 'SQLite WAL', 'Vue 3', 'Go'],
        links: [
            { label: { es: 'Código en GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Dan178A/syncshell', icon: 'fa-brands fa-github' },
            { label: { es: 'CI en verde', en: 'Passing CI' }, href: 'https://github.com/Dan178A/syncshell/actions/workflows/ci.yml', icon: 'fa-solid fa-circle-check' },
        ],
        media: {
            src: { es: '/cases/syncshell.es.mp4', en: '/cases/syncshell.en.mp4' },
            poster: { es: '/cases/syncshell.es.jpg', en: '/cases/syncshell.en.jpg' },
            alt: { es: 'Animación: un paquete pasa por SHA-256, zip-slip y swap, con un badge de rollback.', en: 'Animation: a package goes through SHA-256, zip-slip and swap, with a rollback badge.' },
            caption: { es: 'Outbox SQLite en WAL, actualizador SHA-256 con swap .pending y rollback tras healthcheck.', en: 'SQLite WAL outbox, SHA-256 updater with .pending swap and rollback after healthcheck.' },
        },
    },
    {
        id: 'pinlens',
        project: 'pinlens',
        cat: 'web',
        kind: { es: 'Open source · evidencia en planos', en: 'Open source · evidence on plans' },
        title: { es: 'PinLens', en: 'PinLens' },
        outcome: {
            from: { es: 'píxeles de pantalla', en: 'screen pixels' },
            to: { es: '(0..1, 0..1)', en: '(0..1, 0..1)' },
            label: { es: 'cada pin es una fracción del plano, invariante al zoom', en: 'every pin is a fraction of the plan, invariant under zoom' },
        },
        problem: {
            es: 'Cientos de fotos de obra o de peritaje quedan sueltas, sin saber dónde se tomaron, y cualquier comparación antes/después se hace a mano.',
            en: 'Hundreds of construction or inspection photos end up loose, with no idea where each was taken, and any before/after comparison is done by hand.',
        },
        built: {
            es: 'Un watcher con `fsnotify`, un worker pool que lee EXIF y genera miniaturas en Go puro, un hub WebSocket que avisa al canvas y pines guardados en coordenadas normalizadas, con historial de capturas append-only.',
            en: 'An `fsnotify` watcher, a worker pool that reads EXIF and builds thumbnails in pure Go, a WebSocket hub notifying the canvas, and pins stored in normalized coordinates with an append-only capture history.',
        },
        result: {
            es: 'Cuarenta y siete pruebas Go con PostgreSQL real: conversión pantalla→normalizado invariante ante zoom, pan y tamaño, rechazo fuera de rango, historial inmutable por trigger y un pánico real del codificador con imágenes 1×1 convertido en test de regresión.',
            en: 'Forty-seven Go tests with real PostgreSQL: screen→normalized conversion invariant under zoom, pan and size, out-of-range rejection, trigger-enforced immutable history and a real encoder panic on 1×1 images turned into a regression test.',
        },
        facts: [
            { es: 'Conversión pantalla→normalizado probada', en: 'Screen→normalized conversion tested' },
            { es: 'Worker pool con EXIF y miniaturas en Go puro', en: 'Worker pool with EXIF and thumbnails in pure Go' },
            { es: 'Historial append-only por trigger', en: 'Append-only history enforced by a trigger' },
        ],
        stack: ['Go 1.23+', 'fsnotify', 'WebSockets', 'PostgreSQL 17', 'Next.js 15'],
        links: [
            { label: { es: 'Código en GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Dan178A/pinlens', icon: 'fa-brands fa-github' },
            { label: { es: 'CI en verde', en: 'Passing CI' }, href: 'https://github.com/Dan178A/pinlens/actions/workflows/ci.yml', icon: 'fa-solid fa-circle-check' },
        ],
        media: {
            src: { es: '/cases/pinlens.es.mp4', en: '/cases/pinlens.en.mp4' },
            poster: { es: '/cases/pinlens.es.jpg', en: '/cases/pinlens.en.jpg' },
            alt: { es: 'Animación: los pines aparecen sobre la retícula del plano con la etiqueta (0..1, 0..1).', en: 'Animation: pins appear on the plan grid with the (0..1, 0..1) label.' },
            caption: { es: 'Ingesta EXIF con worker pool, WebSocket al canvas y pines en coordenadas (0..1, 0..1) invariantes al zoom.', en: 'EXIF ingest with worker pool, WebSocket to canvas and pins in zoom-invariant (0..1, 0..1) coordinates.' },
        },
    },
    {
        id: 'meshpulse',
        project: 'meshpulse',
        cat: 'cv',
        kind: { es: 'Open source · estudio 3D', en: 'Open source · 3D studio' },
        title: { es: 'MeshPulse', en: 'MeshPulse' },
        outcome: {
            from: { es: '24 vértices', en: '24 vertices' },
            to: { es: '8', en: '8' },
            label: { es: 'tras el weld de un cubo, sin triángulos degenerados', en: 'after welding a cube, with no degenerate triangles' },
        },
        problem: {
            es: 'Los modelos STL y OBJ llegan con vértices duplicados, normales invertidas y triángulos degenerados; limpiarlos exige abrir una suite de escritorio.',
            en: 'STL and OBJ models arrive with duplicate vertices, flipped normals and degenerate triangles; cleaning them means opening a desktop suite.',
        },
        built: {
            es: 'Un motor en Rust compilado a WebAssembly: weld por tolerancia con hash espacial de 27 celdas, normales ponderadas por área, suavizado Laplaciano y decimación. Entrega `Float32Array`/`Uint32Array` directos a `BufferGeometry` y exporta STL/OBJ.',
            en: 'A Rust engine compiled to WebAssembly: tolerance weld with a 27-cell spatial hash, area-weighted normals, Laplacian smoothing and decimation. It hands `Float32Array`/`Uint32Array` straight to `BufferGeometry` and exports STL/OBJ.',
        },
        result: {
            es: 'Treinta y cuatro pruebas Rust y 18 web: el cubo de referencia pasa de 24 a 8 vértices, las normales quedan unitarias y orientadas, el bounding box se conserva y el test del puente compara el `.wasm` real con el motor nativo.',
            en: 'Thirty-four Rust tests and 18 web: the reference cube goes from 24 to 8 vertices, normals stay unit and oriented, the bounding box is preserved and the bridge test compares the real `.wasm` with the native engine.',
        },
        facts: [
            { es: 'Weld con hash espacial de 27 celdas', en: 'Weld with a 27-cell spatial hash' },
            { es: 'Buffers planos a BufferGeometry, sin JSON', en: 'Flat buffers into BufferGeometry, no JSON' },
            { es: 'Puente WASM comparado con el motor nativo', en: 'WASM bridge compared with the native engine' },
        ],
        stack: ['Rust', 'WebAssembly', 'Three.js', 'Nuxt 4', 'wasm-bindgen'],
        links: [
            { label: { es: 'Código en GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Dan178A/meshpulse', icon: 'fa-brands fa-github' },
            { label: { es: 'CI en verde', en: 'Passing CI' }, href: 'https://github.com/Dan178A/meshpulse/actions/workflows/ci.yml', icon: 'fa-solid fa-circle-check' },
        ],
        media: {
            src: { es: '/cases/meshpulse.es.mp4', en: '/cases/meshpulse.en.mp4' },
            poster: { es: '/cases/meshpulse.es.jpg', en: '/cases/meshpulse.en.jpg' },
            alt: { es: 'Animación: una malla con vértices duplicados se limpia y el contador baja de 24 a 8.', en: 'Animation: a mesh with duplicate vertices is cleaned and the counter drops from 24 to 8.' },
            caption: { es: 'Motor Rust/WASM: weld con hash espacial, normales y decimación; cubo de 24 a 8 vértices.', en: 'Rust/WASM engine: spatial-hash weld, normals and decimation; cube from 24 to 8 vertices.' },
        },
    },
    {
        id: 'cloakreel',
        project: 'cloakreel',
        cat: 'api',
        kind: { es: 'Open source · compuerta anti-fugas', en: 'Open source · leak gate' },
        title: { es: 'CloakReel', en: 'CloakReel' },
        outcome: {
            from: { es: 'revisar a ojo', en: 'manual review' },
            to: { es: 'exit ≠ 0', en: 'exit ≠ 0' },
            label: { es: 'fail-closed: nunca reporta limpio por omisión', en: 'fail-closed: it never reports clean by default' },
        },
        problem: {
            es: 'Publicar una demo con el nombre de un cliente bajo NDA, una ruta local o coordenadas GPS es un error que no se ve hasta que ya está indexado.',
            en: 'Shipping a demo with an NDA client name, a local path or GPS coordinates is a mistake nobody sees until it is already indexed.',
        },
        built: {
            es: 'Un escáner CLI en Rust que recorre el objetivo respetando `.gitignore`, busca la denylist con Aho-Corasick, audita EXIF y etiquetas de video con `ffprobe` y enmascara cada hallazgo. Si la denylist no existe o está vacía, falla con código distinto de cero.',
            en: 'A Rust CLI that walks the target respecting `.gitignore`, matches the denylist with Aho-Corasick, audits EXIF and video tags with `ffprobe` and masks every finding. If the denylist is missing or empty, it fails with a non-zero code.',
        },
        result: {
            es: 'Sesenta y una pruebas Rust y 26 web. La CI genera el Hub estático, comprueba que no aparezcan borradores y ejecuta la compuerta sobre la salida: limpio ⇒ 0, fuga plantada ⇒ 1, denylist vacía ⇒ 2.',
            en: 'Sixty-one Rust tests and 26 web. CI builds the static Hub, verifies no drafts leak and runs the gate over the output: clean ⇒ 0, planted leak ⇒ 1, empty denylist ⇒ 2.',
        },
        facts: [
            { es: 'Denylist vacía ⇒ exit 2, nunca “limpio”', en: 'Empty denylist ⇒ exit 2, never “clean”' },
            { es: 'Enmascarado también en JSON y rutas', en: 'Masked in JSON and paths too' },
            { es: 'El Hub se audita antes de publicar', en: 'The Hub is audited before publishing' },
        ],
        stack: ['Rust', 'Aho-Corasick', 'EXIF', 'ffprobe', 'Nuxt 4'],
        links: [
            { label: { es: 'Código en GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Dan178A/cloakreel', icon: 'fa-brands fa-github' },
            { label: { es: 'CI en verde', en: 'Passing CI' }, href: 'https://github.com/Dan178A/cloakreel/actions/workflows/ci.yml', icon: 'fa-solid fa-circle-check' },
        ],
        media: {
            src: { es: '/cases/cloakreel.es.mp4', en: '/cases/cloakreel.en.mp4' },
            poster: { es: '/cases/cloakreel.es.jpg', en: '/cases/cloakreel.en.jpg' },
            alt: { es: 'Animación: la terminal del escáner muestra un hallazgo enmascarado y los códigos de salida 0, 1 y 2.', en: 'Animation: the scanner terminal shows a masked finding and exit codes 0, 1 and 2.' },
            caption: { es: 'Escáner Rust fail-closed: denylist Aho-Corasick, EXIF/ffprobe y códigos de salida 0/1/2.', en: 'Fail-closed Rust scanner: Aho-Corasick denylist, EXIF/ffprobe and exit codes 0/1/2.' },
        },
    },
    {
        id: 'voicepilot',
        project: 'voicepilot',
        cat: 'ai',
        kind: { es: 'Open source · agente de voz', en: 'Open source · voice agent' },
        title: { es: 'VoicePilot', en: 'VoicePilot' },
        outcome: {
            from: { es: 'solo decir hola', en: 'just saying hello' },
            to: { es: 'llamada firmada', en: 'signed call' },
            label: { es: 'webhook validado, seis tools, ventana TCPA y entrega HMAC-SHA256', en: 'validated webhook, six tools, TCPA window and HMAC-SHA256 delivery' },
        },
        problem: {
            es: 'La mayoría de demos de agentes de voz se quedan en «el LLM dice hola»: no validan la firma de Twilio, no respetan la ventana horaria de llamadas ni entregan el resultado a un CRM. Agendar callbacks, transferir a una persona y reintentar la entrega es la parte difícil.',
            en: 'Most voice-agent demos stop at "the LLM says hello": they do not validate Twilio signatures, do not honor the legal calling window and do not deliver the result to a CRM. Scheduling callbacks, transferring to a human and retrying delivery is the hard part.',
        },
        built: {
            es: 'Un servicio FastAPI sobre Twilio ConversationRelay: webhooks con `X-Twilio-Signature` fail-closed, WebSocket `/ws/relay/{call_id}`, `AgentSession` con seis tools (calificar lead, formulario de admisión, callback, alerta, transferencia y búsqueda de llamante), ventana TCPA 08:00–21:00 local con opt-out, `CallOutcome` en JSON estricto y webhook `call.completed` firmado con HMAC-SHA256, idempotente y con 3 reintentos.',
            en: 'A FastAPI service on Twilio ConversationRelay: fail-closed `X-Twilio-Signature` webhooks, WebSocket `/ws/relay/{call_id}`, an `AgentSession` with six tools (qualify lead, intake form, callback, alert, transfer and caller lookup), an 08:00–21:00 local TCPA window with opt-out, a strict-JSON `CallOutcome` and an HMAC-SHA256-signed, idempotent, 3-retry `call.completed` webhook.',
        },
        result: {
            es: 'Doscientos nueve pruebas sin credenciales: `FakeLLM`, `FakeTwilioClient` y webhooks simulados reproducen una llamada completa, y CI las corre en SQLite y contra PostgreSQL 17 real. El simulador offline reproduce seis escenarios: calificar, formulario, callback, transferencia, consulta y buzón de voz.',
            en: 'Two hundred and nine credential-free tests: `FakeLLM`, `FakeTwilioClient` and simulated webhooks replay a full call, and CI runs them on SQLite and against real PostgreSQL 17. The offline simulator covers six scenarios: qualify, form, callback, transfer, question and voicemail.',
        },
        facts: [
            { es: 'Webhooks Twilio firmados, fail-closed', en: 'Signed Twilio webhooks, fail-closed' },
            { es: 'Ventana TCPA 08:00–21:00 local, con DST y opt-out', en: 'TCPA window 08:00–21:00 local, DST-aware plus opt-out' },
            { es: '209 pruebas offline; PostgreSQL 17 en CI', en: '209 offline tests; PostgreSQL 17 in CI' },
        ],
        stack: ['Python 3.12', 'FastAPI', 'Twilio ConversationRelay', 'PostgreSQL 17', 'SQLAlchemy async', 'Docker'],
        links: [
            { label: { es: 'Código en GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Dan178A/voicepilot', icon: 'fa-brands fa-github' },
            { label: { es: 'CI en verde', en: 'Passing CI' }, href: 'https://github.com/Dan178A/voicepilot/actions/workflows/ci.yml', icon: 'fa-solid fa-circle-check' },
        ],
        media: {
            src: { es: '/cases/voicepilot.es.mp4', en: '/cases/voicepilot.en.mp4' },
            poster: { es: '/cases/voicepilot.es.jpg', en: '/cases/voicepilot.en.jpg' },
            alt: { es: 'Animación: una llamada entra por Twilio, atraviesa el agente con seis tools y sale como webhook firmado.', en: 'Animation: a call enters through Twilio, crosses the agent with six tools and leaves as a signed webhook.' },
            caption: { es: 'Webhook firmado → ConversationRelay → agente con 6 tools → call.completed con HMAC-SHA256.', en: 'Signed webhook → ConversationRelay → 6-tool agent → HMAC-SHA256 call.completed.' },
        },
    },
]

/* Solo los casos visibles; los marcados con `hidden: true` no se renderizan. */
export const caseStudies: CaseStudy[] = allCaseStudies.filter((c) => !c.hidden)
