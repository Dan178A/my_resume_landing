/* Ecosistema open source: ocho sistemas con el mismo estándar de producción.
   Una sola fuente de verdad: la sección "ecosistema", el catálogo de proyectos
   y las fichas técnicas del modal leen de aquí.

   Regla editorial: cada cifra y cada propiedad que se menciona sale del
   repositorio (README, migraciones y suites de prueba). No agregar números que
   no estén respaldados: el repositorio es público y se puede verificar. */

import type { Bilingual, ProjectDetail } from './projectDetails'

export interface EcoProject {
    /* Nombre del repositorio en GitHub: también es la clave en el catálogo. */
    repo: string
    /* Nombre visible del sistema. */
    name: string
    icon: string
    /* La idea en una línea (se muestra en mono, bajo el título). */
    tagline: Bilingual
    summary: Bilingual
    stack: string[]
    highlights: Bilingual[]
    /* Prueba de vida breve para la tarjeta del catálogo. */
    proof: Bilingual
    /* Conteo real de pruebas por tecnología, tal como está en el repo. */
    tests: string
    detail: ProjectDetail
}

const GH = 'https://github.com/Dan178A'

export const githubUrl = (repo: string): string => `${GH}/${repo}`
export const ciUrl = (repo: string): string => `${githubUrl(repo)}/actions/workflows/ci.yml`
export const reposListUrl = `${GH}?tab=repositories&q=&type=public&sort=updated`

/* Total de pruebas declaradas en las ocho tarjetas: 32+25, 75+45, 107+10,
   43+15+17, 47+20, 34+18, 61+26 y 209 = 784. La sección lo redondea a "700+"; el
   detalle por repositorio está en cada tarjeta. Un test fija esta suma. */
export const ecosystemTestTotal = 784

export const ecosystemCopy = {
    es: {
        title: 'Ocho sistemas, un mismo estándar.',
        subtitle: 'open source, de punta a punta',
        lead: 'Un ecosistema construido como si cada pieza fuera a producción: aislamiento de datos en el motor, compiladores deterministas, actualizadores que nunca dejan el sistema a medias. Cada repositorio tiene su pipeline y sus pruebas reales; no son demos.',
        statsLabel: 'El ecosistema en cifras',
        stats: [
            { value: '8', label: 'repositorios públicos' },
            { value: '8', label: 'pipelines en verde' },
            { value: '700+', label: 'pruebas automatizadas' },
            { value: '0', label: 'credenciales en el código' },
        ],
        green: 'CI en verde',
        testsLabel: 'Pruebas',
        code: 'Código',
        ci: 'CI',
        detail: 'Ficha técnica',
        all: 'Ver los ocho en GitHub',
        footerLink: 'Ecosistema open source',
        videoAlt: 'Animación: los ocho repositorios compilan uno tras otro y sus pipelines de integración terminan en verde',
        videoCaption: 'Ocho suites de pruebas reales, ejecutándose en CI en cada push.',
        note: 'Código público, CI en verde y pruebas contra motores reales (PostgreSQL, Qdrant, Typst, ffprobe y WebAssembly). Ninguna credencial vive en el repositorio: cada entorno define las suyas a partir de `.env.example`.',
    },
    en: {
        title: 'Eight systems, one standard.',
        subtitle: 'open source, end to end',
        lead: 'An ecosystem built as if every piece were headed to production: data isolation pushed into the database engine, deterministic compilers, updaters that never leave a system half-updated. Every repository ships its own pipeline and real tests — these are not demos.',
        statsLabel: 'The ecosystem in numbers',
        stats: [
            { value: '8', label: 'public repositories' },
            { value: '8', label: 'pipelines passing' },
            { value: '700+', label: 'automated tests' },
            { value: '0', label: 'credentials in the code' },
        ],
        green: 'CI passing',
        testsLabel: 'Tests',
        code: 'Code',
        ci: 'CI',
        detail: 'Technical sheet',
        all: 'See all eight on GitHub',
        footerLink: 'Open-source ecosystem',
        videoAlt: 'Animation: the eight repositories compile one after another and their CI pipelines finish green',
        videoCaption: 'Eight real test suites running in CI on every push.',
        note: 'Public code, passing CI and tests against real engines (PostgreSQL, Qdrant, Typst, ffprobe and WebAssembly). No credential lives in a repository: each environment defines its own from `.env.example`.',
    },
} as const

export const ecosystem: EcoProject[] = [
    {
        repo: 'kipugrid',
        name: 'KipuGrid',
        icon: 'fa-solid fa-table-cells-large',
        tagline: { es: 'Aislamiento multi-tenant en el motor', en: 'Multi-tenant isolation in the database engine' },
        summary: {
            es: 'Un workspace operativo guiado por catálogo: entidades, campos tipados y vistas se registran en PostgreSQL y la interfaz se genera sola. El aislamiento entre organizaciones lo impone el motor, no el código de la aplicación.',
            en: 'A catalog-driven operations workspace: entities, typed fields and views are registered in PostgreSQL and the interface generates itself. Isolation between organizations is enforced by the engine, not by application code.',
        },
        stack: ['Go 1.23+', 'PostgreSQL 17 · RLS', 'Nuxt 4', 'Vue 3', 'TanStack Query', 'GitHub Actions'],
        highlights: [
            { es: 'FORCE ROW LEVEL SECURITY en todas las tablas de `core`, con un rol de app sin SUPERUSER, sin BYPASSRLS y sin ser dueño.', en: 'FORCE ROW LEVEL SECURITY on every `core` table, with an app role that is not SUPERUSER, has no BYPASSRLS and owns nothing.' },
            { es: 'Cada operación pasa por `WithTenantTx`: una transacción y `SET LOCAL app.current_user_id`; 40 transacciones concurrentes de dos organizaciones sin cruzar datos.', en: 'Every operation goes through `WithTenantTx`: one transaction and `SET LOCAL app.current_user_id`; 40 concurrent transactions from two organizations never cross data.' },
            { es: 'El cliente no envía SQL: los filtros se compilan contra una whitelist del catálogo y viajan como parámetros de pgx.', en: 'The client never sends SQL: filters compile against a catalog whitelist and travel as pgx parameters.' },
        ],
        proof: { es: '6 pruebas de aislamiento contra PostgreSQL real', en: '6 isolation tests against real PostgreSQL' },
        tests: '32 Go · 25 web',
        detail: {
            visibility: 'public',
            whatThis: {
                es: 'Workspace operativo multi-tenant: el catálogo (entidades, campos tipados y vistas) vive en PostgreSQL y la interfaz se genera a partir de él. La API en Go expone autenticación, catálogo, lectura con paginación keyset, inserción validada y edición parcial; el frontend en Nuxt 4 renderiza el grid y el formulario sin una pantalla por módulo.',
                en: 'A multi-tenant operations workspace: the catalog (entities, typed fields and views) lives in PostgreSQL and the interface is generated from it. The Go API exposes authentication, catalog, keyset-paginated reads, validated inserts and partial edits; the Nuxt 4 frontend renders the grid and the form without one screen per module.',
            },
            stack: {
                language: 'Go 1.23+',
                runtime: 'API `net/http` + chi + pgx v5 · Nuxt 4 (Vue 3)',
                libs: ['PostgreSQL 17', 'Argon2id', 'TanStack Query', 'Vitest', 'GitHub Actions'],
            },
            tree: `api/            auth, catálogo, motor de consultas, WithTenantTx
migrations/     001–003: RLS forzado, rol kipu_app, helpers de consulta
web/            GridRenderer, FormRenderer y estado de vista en la URL
.github/        CI: Go + PostgreSQL 17 real, y Nuxt 4`,
            howItFits: {
                es: 'Toda consulta abre una transacción, fija el usuario con `set_config(..., true)` (ámbito local a la transacción) y garantiza que dos peticiones concurrentes nunca comparten contexto. El rol de la API no puede saltarse RLS ni modificar columnas de propiedad; los permisos se conceden por columna.',
                en: 'Every query opens a transaction, sets the user with `set_config(..., true)` (transaction-local scope) and guarantees two concurrent requests never share context. The API role cannot bypass RLS or modify ownership columns; grants are per column.',
            },
            practice: {
                es: 'Seis pruebas de integración contra PostgreSQL real: aislamiento A/B en todas las tablas, concurrencia, ausencia de contexto (cero filas), rol sin privilegios, exigencia de usuario y rollback. En CI, PostgreSQL 17 se levanta como servicio y las migraciones se aplican antes de probar.',
                en: 'Six integration tests against real PostgreSQL: A/B isolation across every table, concurrency, missing context (zero rows), unprivileged role, required user and rollback. In CI, PostgreSQL 17 runs as a service and migrations are applied before testing.',
            },
            components: [
                { name: 'api/internal/db/tenant.go', desc: { es: '`WithTenantTx`: transacción por tenant con contexto local y rollback seguro.', en: '`WithTenantTx`: per-tenant transaction with local context and safe rollback.' } },
                { name: 'api/internal/query/query.go', desc: { es: 'Compilador de filtros y orden por whitelist, tipado por `data_type`.', en: 'Whitelisted filter and sort compiler, typed by `data_type`.' } },
                { name: 'migrations/002_rls_app_role.sql', desc: { es: 'Rol `kipu_app` y GRANT mínimos, por columna.', en: '`kipu_app` role and minimal, per-column grants.' } },
                { name: 'web/app/components/GridRenderer.vue', desc: { es: 'Grid virtualizado con edición inline y debounce.', en: 'Virtualized grid with debounced inline editing.' } },
            ],
            run: `cp .env.example .env        # define las contraseñas locales
docker compose up -d        # PostgreSQL 17 en el puerto 5435
cd api
go run ./cmd/migrate        # idempotente; crea el rol kipu_app
go run ./cmd/seed           # datos de demostración (opcional)
go run ./cmd/server         # http://127.0.0.1:8183
# en otra terminal
cd web && pnpm install && pnpm dev   # http://localhost:3103`,
            requirements: [
                { es: 'Docker, Go 1.23+, Node 24 y pnpm 9.', en: 'Docker, Go 1.23+, Node 24 and pnpm 9.' },
            ],
            oneLiner: {
                es: 'Workspace multi-tenant guiado por catálogo donde el aislamiento entre organizaciones lo garantiza PostgreSQL, no la aplicación.',
                en: 'A catalog-driven multi-tenant workspace where isolation between organizations is guaranteed by PostgreSQL, not by the application.',
            },
            ask: [
                '¿Cómo se garantiza que dos peticiones concurrentes no compartan contexto RLS?',
                '¿Qué puede y qué no puede hacer el rol de la API en la base de datos?',
            ],
        },
    },
    {
        repo: 'foliopress',
        name: 'FolioPress',
        icon: 'fa-solid fa-file-pdf',
        tagline: { es: 'PDF determinista desde JSON estructurado', en: 'Deterministic PDF from structured JSON' },
        summary: {
            es: 'Editor de informes técnicos paginados: edición por bloques en el navegador y maquetación física determinista en el servidor. El documento JSON se compila a Typst y de ahí a PDF; el mismo árbol de bloques produce DOCX.',
            en: 'A paginated technical report editor: block-based editing in the browser and deterministic physical layout on the server. The JSON document compiles to Typst and then to PDF; the same block tree also produces DOCX.',
        },
        stack: ['Go 1.23+', 'Typst 0.15', 'Next.js 15', 'React 19', 'Tiptap', 'GitHub Actions'],
        highlights: [
            { es: '75 ejecuciones de prueba contra Typst real, sin skips: PDF válido, paginación consistente e índice con encabezados.', en: '75 test runs against real Typst, no skips: valid PDF, consistent pagination and a heading-driven table of contents.' },
            { es: 'La misma entrada produce el mismo PDF byte a byte: fuentes empaquetadas, `--root` aislado y `--creation-timestamp 0`.', en: 'The same input yields the same PDF byte for byte: bundled fonts, an isolated `--root` and `--creation-timestamp 0`.' },
            { es: 'Cero `html2canvas`: todo el layout sale del contrato en milímetros, y los activos se resuelven por UUID validado.', en: 'Zero `html2canvas`: the whole layout comes from the millimetre contract, and assets resolve through validated UUIDs.' },
        ],
        proof: { es: 'PDF reproducible y DOCX desde el mismo árbol', en: 'Reproducible PDF and DOCX from the same tree' },
        tests: '75 Go · 45 web',
        detail: {
            visibility: 'public',
            whatThis: {
                es: 'Herramienta para peritos, auditores y arquitectos: el documento se edita como una lista de bloques (encabezados, párrafos, tablas, grillas de fotos, saltos) y se compila en el servidor con Typst. La API expone informes, subida de activos, vista previa PDF y exportación DOCX; el editor de Next.js 15 mantiene la vista previa viva con recompilación con debounce.',
                en: 'A tool for appraisers, auditors and architects: the document is edited as a list of blocks (headings, paragraphs, tables, photo grids, page breaks) and compiled on the server with Typst. The API exposes reports, asset upload, PDF preview and DOCX export; the Next.js 15 editor keeps a live preview through debounced recompilation.',
            },
            stack: {
                language: 'Go 1.23+',
                runtime: 'API `net/http` + Typst 0.15 · Next.js 15 (React 19)',
                libs: ['Typst (PDF)', 'OOXML propio (DOCX)', 'Tiptap 3', 'Vitest', 'GitHub Actions'],
            },
            tree: `server/internal/compiler/   contrato, escaping, plantilla .typ, exec aislado
server/internal/assets/     activos por UUID, validación por contenido
server/internal/docx/       exportador OOXML (document.xml, estilos, imágenes)
templates/typst/            plantilla del PDF (portada, índice, tablas, grillas)
web/                        editor por bloques + vista previa en vivo`,
            howItFits: {
                es: 'El servidor valida el contrato (medidas solo en mm), escribe `document.json` y la plantilla en un directorio temporal aislado y ejecuta `typst compile` con las fuentes empaquetadas de Typst. Los textos del JSON se insertan como datos, nunca como código; hay un test con `#set`, `#import`, `$…$` y backticks.',
                en: 'The server validates the contract (measurements in mm only), writes `document.json` and the template into an isolated temporary directory, and runs `typst compile` with Typst-bundled fonts. JSON text is inserted as data, never as code; a test feeds it `#set`, `#import`, `$…$` and backticks.',
            },
            practice: {
                es: 'El test de contrato no depende de un navegador: lee cabecera y final del PDF, cuenta páginas con un lector propio, comprueba el índice y compara dos compilaciones byte a byte. Los intentos de path traversal (`../`, rutas absolutas, IDs inventados) quedan inalcanzables por diseño y por prueba.',
                en: 'The contract test does not depend on a browser: it reads the PDF header and trailer, counts pages with its own reader, checks the table of contents and compares two compilations byte for byte. Path traversal attempts (`../`, absolute paths, invented IDs) are unreachable by design and by test.',
            },
            components: [
                { name: 'server/internal/compiler/typst.go', desc: { es: 'Contrato, escaping y compilación en directorio temporal.', en: 'Contract, escaping and compilation in a temporary directory.' } },
                { name: 'server/internal/compiler/typst_test.go', desc: { es: 'PDF válido, paginación, índice, reproducibilidad e inyección.', en: 'Valid PDF, pagination, contents, reproducibility and injection.' } },
                { name: 'server/internal/docx/export.go', desc: { es: 'OOXML: portada, estilos, tablas, saltos, TOC e imágenes en mm.', en: 'OOXML: cover, styles, tables, breaks, TOC and mm-sized images.' } },
                { name: 'web/components/EditorShell.tsx', desc: { es: 'Editor por bloques con propiedades de página y preview.', en: 'Block editor with page properties and preview.' } },
            ],
            run: `set -a; . ./.env.example; set +a   # variables del proceso
cd server
export TYPST_BIN=/ruta/a/typst        # opcional si typst está en PATH
go run ./cmd/server                  # http://localhost:8081
cd ../web && pnpm install && pnpm dev  # http://localhost:3104`,
            requirements: [
                { es: 'Go 1.23+, Typst 0.15+ (o `TYPST_BIN`), Node 24 y pnpm 9.', en: 'Go 1.23+, Typst 0.15+ (or `TYPST_BIN`), Node 24 and pnpm 9.' },
                { es: 'Los informes viven en memoria: el servidor es para uso local o una instancia única, sin autenticación.', en: 'Reports live in memory: the server targets local use or a single instance, with no authentication.' },
            ],
            oneLiner: {
                es: 'Editor de informes técnicos que compila el mismo JSON a PDF determinista (Typst) y a DOCX, sin depender del navegador.',
                en: 'A technical report editor that compiles the same JSON into a deterministic PDF (Typst) and a DOCX, without depending on the browser.',
            },
            ask: [
                '¿Cómo se garantiza que el PDF sea idéntico en local y en CI?',
                '¿Qué impide que un nombre de imagen escape del directorio de trabajo?',
            ],
        },
    },
    {
        repo: 'bridgemind',
        name: 'BridgeMind',
        icon: 'fa-solid fa-diagram-project',
        tagline: { es: 'El modelo nunca escribe SQL', en: 'The model never writes SQL' },
        summary: {
            es: 'Copiloto conversacional sobre datos y documentos: el modelo elige una intención y un despachador valida los parámetros contra una whitelist de funciones RPC en PostgreSQL. Las respuestas documentales salen de Qdrant con documento y página citados.',
            en: 'A conversational copilot over data and documents: the model picks an intent and a dispatcher validates parameters against a whitelist of PostgreSQL RPC functions. Documentary answers come from Qdrant with document and page citations.',
        },
        stack: ['Python 3.12', 'FastAPI', 'PostgreSQL 17', 'Qdrant', 'React 19', 'GitHub Actions'],
        highlights: [
            { es: 'Despachador con whitelist cerrada: nombres de función solo desde el diccionario y parámetros con Pydantic extra=`forbid`.', en: 'Closed-whitelist dispatcher: function names only from the dictionary, parameters validated with Pydantic extra=`forbid`.' },
            { es: 'Identidad solo desde el token: `user_id` y `org_id` se inyectan con `SET LOCAL` en una transacción por llamada.', en: 'Identity only from the token: `user_id` and `org_id` are injected with `SET LOCAL` in one transaction per call.' },
            { es: '107 pruebas con PostgreSQL 17 y Qdrant reales: RLS entre organizaciones, concurrencia de 8 hilos y citas verificables.', en: '107 tests with real PostgreSQL 17 and Qdrant: cross-organization RLS, 8-thread concurrency and verifiable citations.' },
        ],
        proof: { es: '107 pruebas con PostgreSQL y Qdrant reales', en: '107 tests against real PostgreSQL and Qdrant' },
        tests: '107 Python · 10 widget',
        detail: {
            visibility: 'public',
            whatThis: {
                es: 'Copiloto seguro para consultar manuales y datos operativos sin abrir la puerta a SQL libre: un router determinista clasifica cada pregunta en `direct`, `clarify`, `rag` o `rpc_query`; las consultas estructuradas pasan por funciones RPC tipadas bajo RLS y las documentales por una búsqueda vectorial filtrada por organización, con documento y página en la respuesta.',
                en: 'A secure copilot for querying manuals and operational data without opening the door to free-form SQL: a deterministic router classifies each question as `direct`, `clarify`, `rag` or `rpc_query`; structured queries go through typed RPC functions under RLS, documentary ones through an organization-filtered vector search, with document and page in the answer.',
            },
            stack: {
                language: 'Python 3.12',
                runtime: 'FastAPI + Pydantic v2 · Qdrant · PostgreSQL 17',
                libs: ['psycopg 3', 'qdrant-client', 'React 19 (widget)', 'pytest', 'GitHub Actions'],
            },
            tree: `app/rpc_dispatcher.py   whitelist cerrada + validación Pydantic
app/intent_router.py     direct | clarify | rag | rpc_query (determinista)
app/knowledge.py         ingesta por páginas y búsqueda con filtro org_id
app/identity.py          sesión firmada → user_id / org_id
sql/                     esquema operativo con RLS y funciones rpc_*
widget/                  chat embebible con citas y tarjetas de métricas`,
            howItFits: {
                es: 'Cada llamada RPC abre su transacción, fija el contexto con `set_config(..., is_local => true)` y ejecuta una función que lee la organización solo del contexto: nunca acepta `org_id` como argumento. Los modelos de petición ni siquiera admiten `user_id` u `org_id`; si llegan, la petición es inválida.',
                en: 'Each RPC call opens its own transaction, sets context with `set_config(..., is_local => true)` and runs a function that reads the organization only from that context: it never accepts `org_id` as an argument. Request models do not even allow `user_id` or `org_id`; if sent, the request is invalid.',
            },
            practice: {
                es: 'La suite cubre el router, el despachador (función desconocida, argumentos extra, tipos incorrectos, intentos de inyección), el aislamiento RLS entre dos organizaciones contra PostgreSQL real y la concurrencia sobre un pool compartido sin fugas de contexto. En RAG, el `org_id` es obligatorio en el payload y en el filtro de búsqueda.',
                en: 'The suite covers the router, the dispatcher (unknown function, extra arguments, wrong types, injection attempts), RLS isolation between two organizations against real PostgreSQL and concurrency on a shared pool with no context leaks. In RAG, `org_id` is mandatory in both payload and search filter.',
            },
            components: [
                { name: 'app/rpc_dispatcher.py', desc: { es: 'Diccionario cerrado de funciones y transacción con `SET LOCAL`.', en: 'Closed function dictionary and a transaction with `SET LOCAL`.' } },
                { name: 'app/intent_router.py', desc: { es: 'Router determinista, sin red ni modelo externo.', en: 'Deterministic router, no network or external model.' } },
                { name: 'app/knowledge.py', desc: { es: 'Chunking por páginas, embeddings léxicos y citas doc/página.', en: 'Page-level chunking, lexical embeddings and doc/page citations.' } },
                { name: 'widget/src/BridgeWidget.tsx', desc: { es: 'Chat embebible con citas clicables y métricas.', en: 'Embeddable chat with clickable citations and metrics.' } },
            ],
            run: `cp .env.example .env        # reemplaza cada CHANGE_ME
docker compose up -d        # PostgreSQL 17 (5433) + Qdrant (6333)
cd app
uv sync
uv run python -m db_bootstrap
uv run python -m cli issue-token --user ana@example.test \\
  --org 11111111-1111-4111-8111-111111111111
uv run uvicorn main:app --port 8185
# widget: cd ../widget && pnpm install && pnpm dev   (3105)`,
            requirements: [
                { es: 'Docker, Python 3.12+, uv, Node 24 y pnpm 9.', en: 'Docker, Python 3.12+, uv, Node 24 and pnpm 9.' },
                { es: 'El router y la síntesis son deterministas: funcionan sin proveedor de IA externo.', en: 'Router and synthesis are deterministic: they work with no external AI provider.' },
            ],
            oneLiner: {
                es: 'Copiloto que responde sobre datos y documentos sin que el modelo escriba SQL: intención validada, RPC con whitelist y citas con página.',
                en: 'A copilot that answers over data and documents without the model writing SQL: validated intent, whitelisted RPC and page-level citations.',
            },
            ask: [
                '¿Cómo se impide que el modelo elija una función que no existe?',
                '¿Cómo se evita que dos usuarios concurrentes compartan contexto RLS?',
            ],
        },
    },
    {
        repo: 'syncshell',
        name: 'SyncShell',
        icon: 'fa-solid fa-box-archive',
        tagline: { es: 'Offline-first con actualizador atómico', en: 'Offline-first with an atomic updater' },
        summary: {
            es: 'Contenedor de escritorio offline-first: un solo ejecutable Tauri 2 con SQLite en WAL, outbox idempotente, cola de trabajos con progreso y un actualizador que verifica SHA-256 antes de extraer, bloquea zip-slip y revierte si el healthcheck falla.',
            en: 'An offline-first desktop shell: a single Tauri 2 executable with SQLite in WAL mode, an idempotent outbox, a job queue with progress and an updater that verifies SHA-256 before extracting, blocks zip-slip and rolls back when the healthcheck fails.',
        },
        stack: ['Tauri 2', 'Rust', 'SQLite WAL', 'Vue 3', 'Go 1.23+', 'GitHub Actions'],
        highlights: [
            { es: 'Outbox con `idempotency_key` UUID: reenviar un evento no lo duplica y un contenido distinto bajo la misma clave se marca como conflicto.', en: 'Outbox with a UUID `idempotency_key`: replaying an event does not duplicate it, and different content under the same key is flagged as a conflict.' },
            { es: 'Extracción que rechaza `../`, rutas absolutas, `C:\\`, barras invertidas y enlaces simbólicos; SHA-256 se comprueba antes de tocar el disco.', en: 'Extraction rejects `../`, absolute paths, `C:\\`, backslashes and symlinks; SHA-256 is checked before touching disk.' },
            { es: 'Swap con `.pending` cuando el binario está bloqueado en Windows, finalización al arrancar y rollback si el healthcheck falla.', en: '`.pending` swap when the binary is locked on Windows, completion on next start and rollback if the healthcheck fails.' },
        ],
        proof: { es: '43 Rust + 15 Go (-race) + 17 UI', en: '43 Rust + 15 Go (-race) + 17 UI' },
        tests: '43 Rust · 15 Go · 17 UI',
        detail: {
            visibility: 'public',
            whatThis: {
                es: 'Plantilla de aplicación de campo: el core en Rust mantiene SQLite en WAL con una tabla `sync_outbox`, una cola de trabajos con progreso y eventos, y un actualizador atómico. La UI en Vue 3 funciona en el navegador con un puente simulado y dentro de Tauri con IPC real; un servidor de sync en Go completa el ciclo cuando vuelve la red.',
                en: 'A field-app template: the Rust core keeps SQLite in WAL with a `sync_outbox` table, a job queue with progress and events, and an atomic updater. The Vue 3 UI runs in the browser through a simulated bridge and inside Tauri over real IPC; a Go sync server closes the loop when connectivity returns.',
            },
            stack: {
                language: 'Rust',
                runtime: 'Tauri 2 · Vue 3 + Vite · Go (sync server)',
                libs: ['rusqlite (WAL)', 'zip + sha2', 'Vitest', 'cargo test / clippy', 'GitHub Actions'],
            },
            tree: `src-tauri/src/db.rs        WAL, outbox y cursores
src-tauri/src/jobs.rs      cola FIFO con progreso y eventos
src-tauri/src/update.rs    SHA-256, zip-slip, .pending y rollback
src-tauri/src/commands.rs  los cuatro comandos IPC
sync-server/               push/pull idempotentes con cursor
ui/                        panel Vue 3 con puente real y simulado`,
            howItFits: {
                es: 'La app expone solo cuatro comandos (`get_status`, `enqueue_sync`, `check_update`, `apply_update`) y empuja el progreso por eventos. El updater descarga con límites, verifica el hash, extrae a un directoro temporal y solo entonces instala; si un archivo está bloqueado, deja `.pending` y completa el cambio en el siguiente arranque con una copia de respaldo.',
                en: 'The app exposes only four commands (`get_status`, `enqueue_sync`, `check_update`, `apply_update`) and pushes progress through events. The updater downloads with limits, verifies the hash, extracts to a temporary directory and only then installs; if a file is locked, it leaves `.pending` and completes the swap on next start from a backup copy.',
            },
            practice: {
                es: 'Los tests son de comportamiento: zip-slip con rutas maliciosas reales, swap con un archivo abierto en modo exclusivo en Windows, rollback cuando el healthcheck falla y replay de un mismo evento contra el servidor Go (aceptado una vez, duplicado después). Un error de E/S a mitad del swap se revierte por completo, con test de regresión.',
                en: 'Tests are behavioural: zip-slip with real malicious paths, a swap while a file is open in exclusive mode on Windows, rollback when the healthcheck fails, and replaying one event against the Go server (accepted once, duplicated after). An I/O error mid-swap is fully reverted, with a regression test.',
            },
            components: [
                { name: 'src-tauri/src/update.rs', desc: { es: 'SHA-256, zip-slip, `.pending`, healthcheck y rollback.', en: 'SHA-256, zip-slip, `.pending`, healthcheck and rollback.' } },
                { name: 'src-tauri/src/db.rs', desc: { es: 'WAL verificado, outbox idempotente y cursores monótonos.', en: 'Verified WAL, idempotent outbox and monotonic cursors.' } },
                { name: 'src-tauri/src/jobs.rs', desc: { es: 'Cola FIFO con progreso monótono y eventos de estado.', en: 'FIFO queue with monotonic progress and state events.' } },
                { name: 'sync-server/main.go', desc: { es: 'Push/pull idempotentes con cursor y conflictos 409.', en: 'Idempotent push/pull with cursor and 409 conflicts.' } },
            ],
            run: `cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
cd sync-server && go run .          # :8187
cd ui && pnpm install && pnpm dev   # :3107 (puente simulado)
cd ui && pnpm build && cd .. && cargo run -p syncshell`,
            requirements: [
                { es: 'Rust estable, Node 24, pnpm 9 y Go 1.23+. En Windows, WebView2 (incluido en Windows 11).', en: 'Stable Rust, Node 24, pnpm 9 and Go 1.23+. On Windows, WebView2 (included in Windows 11).' },
                { es: 'La cola de trabajos vive en memoria; el evento del outbox persiste y puede reencolarse.', en: 'The job queue lives in memory; the outbox event persists and can be requeued.' },
            ],
            oneLiner: {
                es: 'Contenedor de escritorio que sincroniza sin conexión y se actualiza de forma atómica: hash verificado, zip-slip bloqueado y rollback automático.',
                en: 'A desktop shell that syncs offline and updates atomically: verified hash, blocked zip-slip and automatic rollback.',
            },
            ask: [
                '¿Qué pasa exactamente si el binario está en uso cuando llega la actualización?',
                '¿Cómo se evita aplicar dos veces el mismo evento de sincronización?',
            ],
        },
    },
    {
        repo: 'pinlens',
        name: 'PinLens',
        icon: 'fa-solid fa-map-location-dot',
        tagline: { es: 'Pines normalizados sobre planos 2D', en: 'Normalized pins on 2D plans' },
        summary: {
            es: 'Evidencia fotográfica georreferenciada: un watcher detecta fotos nuevas, un worker pool lee EXIF y genera miniaturas en Go puro, y el hub WebSocket avisa al canvas, que guarda cada pin en coordenadas normalizadas (0..1, 0..1).',
            en: 'Georeferenced photo evidence: a watcher detects new photos, a worker pool reads EXIF and builds thumbnails in pure Go, and the WebSocket hub notifies the canvas, which stores every pin in normalized coordinates (0..1, 0..1).',
        },
        stack: ['Go 1.23+', 'fsnotify', 'WebSockets', 'PostgreSQL 17', 'Next.js 15', 'React 19'],
        highlights: [
            { es: 'La conversión pantalla → normalizado se prueba invariante ante zoom, pan y tamaño de ventana; la API rechaza con 400 fuera de 0..1.', en: 'The screen → normalized conversion is tested invariant under zoom, pan and window size; the API returns 400 outside 0..1.' },
            { es: 'Ingesta no bloqueante: cola acotada, workers paralelos, orientación EXIF aplicada y miniaturas JPEG/WebP sin CGO.', en: 'Non-blocking ingest: bounded queue, parallel workers, EXIF orientation applied and JPEG/WebP thumbnails without CGO.' },
            { es: 'Historial append-only: un trigger prohíbe `UPDATE` sobre `photo_capture` y cada foto nueva deja su entrada fechada.', en: 'Append-only history: a trigger forbids `UPDATE` on `photo_capture` and every new photo leaves its dated entry.' },
        ],
        proof: { es: '47 pruebas Go, con PostgreSQL real', en: '47 Go tests, against real PostgreSQL' },
        tests: '47 Go · 20 web',
        detail: {
            visibility: 'public',
            whatThis: {
                es: 'Plataforma para anclar evidencia fotográfica a un plano 2D: planos y pines viven en PostgreSQL, la API en Go recibe subidas o vigila una carpeta con `fsnotify`, y un canvas en Next.js 15 muestra los pines con zoom, pan, interpolación entre dos puntos y comparación temporal.',
                en: 'A platform for anchoring photographic evidence to a 2D plan: plans and pins live in PostgreSQL, the Go API accepts uploads or watches a folder with `fsnotify`, and a Next.js 15 canvas shows the pins with zoom, pan, interpolation between two points and a temporal comparison view.',
            },
            stack: {
                language: 'Go 1.23+',
                runtime: 'chi + fsnotify + WebSockets · Next.js 15 (React 19)',
                libs: ['PostgreSQL 17', 'EXIF (Go puro)', 'JPEG/WebP', 'Vitest', 'GitHub Actions'],
            },
            tree: `server/internal/ingest/   worker pool, EXIF y miniaturas
server/internal/watcher/  fsnotify, barrido inicial y archivos estables
server/internal/api/      planos, pines, capturas y subidas
server/internal/hub/      hub WebSocket
web/                      BlueprintCanvas y lógica de normalización`,
            howItFits: {
                es: 'Cada pin guarda `norm_x` y `norm_y` como fracción del ancho y alto del plano, no píxeles de pantalla: el mismo pin cae en el mismo punto con cualquier tamaño de ventana. La base impone el rango con `CHECK` y la API responde 400 fuera de él, sin recortar en silencio.',
                en: 'Every pin stores `norm_x` and `norm_y` as a fraction of the plan width and height, not screen pixels: the same pin lands on the same spot at any window size. The database enforces the range with a `CHECK` and the API returns 400 outside it, never silently clamping.',
            },
            practice: {
                es: 'Cuarenta y siete pruebas en Go, con integración real contra PostgreSQL: inmutabilidad por trigger, dos capturas del mismo pin con su `captured_at`, cascadas y orden estable. El hub se prueba con `httptest` y un cliente WebSocket real; el watcher, con archivos escritos en un directorio temporal. Un pánico del codificador WebP con imágenes de 1×1 se detectó en pruebas de humo y hoy está cubierto por un test de regresión.',
                en: 'Forty-seven Go tests with real PostgreSQL integration: trigger-enforced immutability, two captures of the same pin with their `captured_at`, cascades and stable ordering. The hub is tested with `httptest` and a real WebSocket client; the watcher, with files written to a temporary directory. A WebP encoder panic on 1×1 images surfaced in a smoke test and now has a regression test.',
            },
            components: [
                { name: 'server/internal/ingest/ingest.go', desc: { es: 'Worker pool, EXIF, orientación y miniaturas JPEG/WebP.', en: 'Worker pool, EXIF, orientation and JPEG/WebP thumbnails.' } },
                { name: 'server/internal/watcher/watcher.go', desc: { es: 'Barrido inicial, subdirectorios y espera de escrituras estables.', en: 'Initial sweep, subdirectories and stable-write waiting.' } },
                { name: 'server/internal/hub/hub.go', desc: { es: 'Hub WebSocket con registro y desregistro limpio.', en: 'WebSocket hub with clean subscribe/unsubscribe.' } },
                { name: 'web/lib/geometry.ts', desc: { es: 'Pantalla ↔ normalizado, zoom anclado, clamp e interpolación.', en: 'Screen ↔ normalized, anchored zoom, clamp and interpolation.' } },
            ],
            run: `cp .env.example .env
docker compose up -d          # PostgreSQL 17 en 5434
cd server && go run ./cmd/server   # :8186 (migra al iniciar)
cd web && pnpm install && pnpm dev # :3106`,
            requirements: [
                { es: 'Docker, Go 1.23+, Node 20+ y pnpm 9.', en: 'Docker, Go 1.23+, Node 20+ and pnpm 9.' },
                { es: 'Pensado para una red local de confianza: no incluye autenticación.', en: 'Built for a trusted local network: authentication is not included.' },
            ],
            oneLiner: {
                es: 'Evidencia fotográfica anclada a planos 2D en coordenadas normalizadas, con ingesta en vivo y comparación antes/después por punto.',
                en: 'Photo evidence anchored to 2D plans in normalized coordinates, with live ingest and per-point before/after comparison.',
            },
            ask: [
                '¿Por qué guardar coordenadas normalizadas y no píxeles?',
                '¿Cómo se garantiza que el historial de un pin no se pueda reescribir?',
            ],
        },
    },
    {
        repo: 'meshpulse',
        name: 'MeshPulse',
        icon: 'fa-solid fa-cubes',
        tagline: { es: 'Geometría en Rust/WASM, visor en Three.js', en: 'Rust/WASM geometry, Three.js viewport' },
        summary: {
            es: 'Estudio 3D en el navegador: arrastras un STL, OBJ, PLY o GLB, lo inspeccionas con Three.js y lo limpias con un motor en Rust —deduplicación de vértices, normales reparadas, suavizado y decimación— antes de exportarlo.',
            en: 'A 3D studio in the browser: drop an STL, OBJ, PLY or GLB, inspect it with Three.js and clean it with a Rust engine — vertex welding, repaired normals, smoothing and decimation — before exporting it.',
        },
        stack: ['Rust → WASM', 'wasm-bindgen', 'Three.js', 'Nuxt 4', 'Vue 3', 'GitHub Actions'],
        highlights: [
            { es: 'Weld por tolerancia con hash espacial de 27 celdas: el cubo de referencia pasa de 24 a 8 vértices y los triángulos degenerados desaparecen.', en: 'Tolerance weld with a 27-cell spatial hash: the reference cube goes from 24 to 8 vertices and degenerate triangles disappear.' },
            { es: 'El motor entrega `Float32Array` / `Uint32Array` directos a `BufferGeometry`, sin JSON intermedio.', en: 'The engine hands `Float32Array` / `Uint32Array` straight to `BufferGeometry`, with no JSON in between.' },
            { es: 'El test del puente compila el `.wasm` real y compara el resultado con el motor nativo.', en: 'The bridge test compiles the real `.wasm` and compares its result with the native engine.' },
        ],
        proof: { es: '34 pruebas Rust + 18 web, incluido el puente WASM', en: '34 Rust tests + 18 web, including the WASM bridge' },
        tests: '34 Rust · 18 web',
        detail: {
            visibility: 'public',
            whatThis: {
                es: 'Estudio web para modelos 3D: importa STL (binario y ASCII), OBJ, PLY (ASCII y binario) y GLB con buffer embebido; muestra la malla con OrbitControls, estadísticas y caja envolvente; aplica limpieza, normales, suavizado Laplaciano y decimación; y exporta STL binario o OBJ.',
                en: 'A web studio for 3D models: it imports STL (binary and ASCII), OBJ, PLY (ASCII and binary) and GLB with an embedded buffer; shows the mesh with OrbitControls, statistics and bounding box; applies cleanup, normals, Laplacian smoothing and decimation; and exports binary STL or OBJ.',
            },
            stack: {
                language: 'Rust 2021',
                runtime: 'wasm-bindgen → WebAssembly · Nuxt 4 + Three.js',
                libs: ['Three.js (OrbitControls)', 'Vitest', 'cargo test / clippy', 'GitHub Actions'],
            },
            tree: `engine/src/lib.rs     MeshBuffer, weld, normales, suavizado, decimación
engine/src/io/        importadores STL/OBJ/PLY/GLB y exportadores
engine/src/wasm.rs    puente wasm-bindgen (feature opcional)
web/                  visor Nuxt 4 + Three.js y panel de herramientas`,
            howItFits: {
                es: 'La deduplicación usa un hash espacial que consulta las 27 celdas vecinas, así que dos puntos a menos de la tolerancia nunca caen en celdas distintas; después se remapean los índices y se eliminan los triángulos degenerados. Las normales se recalculan ponderadas por área y la orientación se propaga por aristas. En CI, el paquete WASM se compila como artefacto y el job web lo descarga antes de construir.',
                en: 'Welding uses a spatial hash that checks the 27 neighbouring cells, so two points closer than the tolerance never fall into different cells; indices are remapped and degenerate triangles removed. Normals are recomputed area-weighted and orientation is propagated across edges. In CI, the WASM package is built as an artifact and the web job downloads it before building.',
            },
            practice: {
                es: 'Las pruebas geométricas son deterministas: cubo 24 → 8, puntos en la frontera de tolerancia, normal unitaria y orientada, ida y vuelta export→import que conserva el bounding box, suavizado que reduce energía sin mover la caja y decimación que no vacía la malla cuando el objetivo es inalcanzable. El test del puente corre en Node con `initSync` y los bytes reales del `.wasm`.',
                en: 'Geometry tests are deterministic: cube 24 → 8, points on the tolerance boundary, unit and oriented normals, an export→import round trip that preserves the bounding box, smoothing that lowers energy without moving the box, and decimation that never empties the mesh when the target is unreachable. The bridge test runs in Node with `initSync` and the real `.wasm` bytes.',
            },
            components: [
                { name: 'engine/src/lib.rs', desc: { es: '`MeshBuffer` y operaciones geométricas con tests unitarios.', en: '`MeshBuffer` and geometry operations with unit tests.' } },
                { name: 'engine/src/io/stl.rs', desc: { es: 'STL binario/ASCII de ida y vuelta.', en: 'Binary/ASCII STL, both directions.' } },
                { name: 'engine/src/wasm.rs', desc: { es: 'Buffers planos expuestos a JavaScript sin JSON.', en: 'Flat buffers exposed to JavaScript without JSON.' } },
                { name: 'web/composables/useViewer.ts', desc: { es: 'Viewport Three.js, modos de render y descargas.', en: 'Three.js viewport, render modes and downloads.' } },
            ],
            run: `cd engine
cargo test
wasm-pack build --target web --out-dir ../web/public/wasm \\
  --out-name meshpulse_engine -- --features wasm
cd ../web && pnpm install && pnpm dev   # :3102`,
            requirements: [
                { es: 'Rust estable, wasm-pack y el target `wasm32-unknown-unknown`; Node 24 y pnpm 9.', en: 'Stable Rust, wasm-pack and the `wasm32-unknown-unknown` target; Node 24 and pnpm 9.' },
                { es: 'GLB requiere buffer binario embebido; PLY se limita a `vertex` y `face`; OBJ ignora `vt` y `vn`.', en: 'GLB requires an embedded binary buffer; PLY is limited to `vertex` and `face`; OBJ ignores `vt` and `vn`.' },
            ],
            oneLiner: {
                es: 'Estudio 3D que limpia y optimiza mallas en Rust/WASM dentro del navegador, con visor Three.js y exportación STL/OBJ.',
                en: 'A 3D studio that cleans and optimizes meshes in Rust/WASM inside the browser, with a Three.js viewport and STL/OBJ export.',
            },
            ask: [
                '¿Por qué el weld necesita mirar las celdas vecinas y no solo la propia?',
                '¿Cómo se comprueba que el motor en WebAssembly da el mismo resultado que el nativo?',
            ],
        },
    },
    {
        repo: 'cloakreel',
        name: 'CloakReel',
        icon: 'fa-solid fa-shield-halved',
        tagline: { es: 'Compuerta anti-fugas fail-closed', en: 'Fail-closed leak gate' },
        summary: {
            es: 'Antes de publicar, un escáner CLI en Rust audita texto, metadatos EXIF e información de video con `ffprobe`. Si la denylist no existe o está vacía, falla con código ≠ 0: nunca reporta limpio por omisión. El Hub estático solo se genera con lo publicado.',
            en: 'Before publishing, a Rust CLI audits text, EXIF metadata and video information through `ffprobe`. If the denylist is missing or empty, it fails with a non-zero code: it never reports clean by default. The static Hub is only generated from published items.',
        },
        stack: ['Rust', 'Aho-Corasick', 'EXIF', 'ffprobe', 'Nuxt 4', 'GitHub Actions'],
        highlights: [
            { es: 'Fail-closed real: denylist ausente, vacía o solo con comentarios ⇒ exit 2, con mensaje explícito.', en: 'Real fail-closed: a missing, empty or comment-only denylist ⇒ exit 2, with an explicit message.' },
            { es: 'Cada coincidencia se enmascara (`C***l`) también en el JSON y en las rutas: el log de CI no repite la fuga.', en: 'Every match is masked (`C***l`), including in JSON and paths: CI logs never repeat the leak.' },
            { es: 'La CI genera el Hub, verifica que no aparezcan borradores y corre el escáner sobre la salida: limpio ⇒ 0, fuga plantada ⇒ 1.', en: 'CI builds the Hub, verifies no drafts leak and runs the scanner over the output: clean ⇒ 0, planted leak ⇒ 1.' },
        ],
        proof: { es: '61 pruebas Rust + 26 web; auditoría en CI', en: '61 Rust tests + 26 web; audited in CI' },
        tests: '61 Rust · 26 web',
        detail: {
            visibility: 'public',
            whatThis: {
                es: 'Herramienta para publicar demos sin filtrar nombres de clientes, rutas locales, correos o coordenadas GPS: el Studio privado gestiona el estado de cada entregable y su checklist, el Hub público se genera como sitio 100% estático, y `cloak-scan` audita texto, EXIF y videos antes de publicar.',
                en: 'A tool for publishing demos without leaking client names, local paths, emails or GPS coordinates: the private Studio manages each deliverable’s state and checklist, the public Hub is generated as a 100% static site, and `cloak-scan` audits text, EXIF and video before publishing.',
            },
            stack: {
                language: 'Rust 2021',
                runtime: 'CLI `cloak-scan` · Nuxt 4 (Studio + Hub estático)',
                libs: ['aho-corasick', 'kamadak-exif', 'ffprobe', 'Tailwind 4', 'Vitest', 'GitHub Actions'],
            },
            tree: `scanner/src/walk.rs     recorrido con la crate ignore (respeta .gitignore)
scanner/src/textscan.rs búsqueda Aho-Corasick con línea real
scanner/src/exifmeta.rs EXIF: GPS, cámara, autor, serie…
scanner/src/video.rs    ffprobe sobre .mp4/.mov/.m4v
scanner/src/strip.rs    --strip-exif para JPEG y PNG
studio/                 Studio privado, Hub estático y compilador de tokens`,
            howItFits: {
                es: 'El escáner recorre el objetivo respetando `.gitignore`, busca la denylist sin distinguir mayúsculas y audita cada archivo como texto; en imágenes lee EXIF y en videos invoca `ffprobe`. Cualquier fallo —denylist inválida, archivo ilegible, contenedor dañado, `ffprobe` ausente— termina el proceso con error. El Studio ejecuta el escáner por una ruta de servidor solo en desarrollo; el Hub no lleva backend.',
                en: 'The scanner walks the target respecting `.gitignore`, matches the denylist case-insensitively and audits every file as text; it reads EXIF from images and invokes `ffprobe` for videos. Any failure —invalid denylist, unreadable file, broken container, missing `ffprobe`— ends the process with an error. The Studio runs the scanner through a dev-only server route; the Hub carries no backend.',
            },
            practice: {
                es: 'Sesenta y una pruebas en Rust, incluida una real con `ffmpeg`/`ffprobe` generando un video diminuto, stripping que elimina el payload EXIF sin romper la imagen decodificable y máscaras verificadas en la salida humana y JSON. En web, 26 pruebas de tokens y catálogo, más `pnpm verify:hub` contra el export generado.',
                en: 'Sixty-one Rust tests, including a real one with `ffmpeg`/`ffprobe` generating a tiny video, stripping that removes the EXIF payload while keeping the image decodable, and masks verified in both human and JSON output. On the web, 26 token and catalog tests, plus `pnpm verify:hub` against the generated export.',
            },
            components: [
                { name: 'scanner/src/matcher.rs', desc: { es: 'Aho-Corasick insensible a mayúsculas y máscaras de términos.', en: 'Case-insensitive Aho-Corasick and term masking.' } },
                { name: 'scanner/src/exifmeta.rs', desc: { es: 'GPS, cámara, autor y denylist dentro de valores EXIF.', en: 'GPS, camera, author and denylist inside EXIF values.' } },
                { name: 'scanner/src/strip.rs', desc: { es: 'Elimina APP1/eXIf con escritura atómica.', en: 'Removes APP1/eXIf with atomic writes.' } },
                { name: 'studio/server/api/audit.post.ts', desc: { es: 'Auditoría previa a publicar, con checklist obligatoria.', en: 'Pre-publish audit, gated by the checklist.' } },
            ],
            run: `cd scanner
cargo test
cargo run -- --denylist ../denylist.example.txt --target ../studio
cargo run -- --denylist ../denylist.example.txt --target ../studio --json
cd ../studio && pnpm install && pnpm dev   # Studio en :3101
pnpm generate && pnpm verify:hub           # Hub estático auditado`,
            requirements: [
                { es: 'Rust estable, Node 24, pnpm 9 y `ffprobe` (ffmpeg) para auditar videos.', en: 'Stable Rust, Node 24, pnpm 9 and `ffprobe` (ffmpeg) to audit videos.' },
                { es: '`--strip-exif` cubre JPEG y PNG; el estado del checklist del Studio vive en memoria.', en: '`--strip-exif` covers JPEG and PNG; the Studio checklist state lives in memory.' },
            ],
            oneLiner: {
                es: 'Compuerta que impide publicar una demo con datos filtrados: falla cerrada, enmascara lo que encuentra y audita el propio export.',
                en: 'A gate that stops a demo with leaked data from shipping: it fails closed, masks what it finds and audits the export itself.',
            },
            ask: [
                '¿Por qué el escáner falla si la denylist está vacía en lugar de asumir que no hay nada que buscar?',
                '¿Cómo evita que el log de CI repita el término sensible?',
            ],
        },
    },
    {
        repo: 'voicepilot',
        name: 'VoicePilot',
        icon: 'fa-solid fa-phone-volume',
        tagline: { es: 'Cada llamada termina en un webhook firmado', en: 'Every call ends in a signed webhook' },
        summary: {
            es: 'Agente de voz de IA para admisión de home care sobre Twilio ConversationRelay: un loop de tool-calling con seis herramientas califica al paciente, llena el formulario, agenda callbacks solo en la ventana TCPA y entrega al CRM un resultado estructurado por un webhook firmado con HMAC-SHA256.',
            en: 'An AI voice intake agent for a home-care agency on Twilio ConversationRelay: a tool-calling loop with six tools qualifies the caller, fills the intake form, schedules callbacks only inside the TCPA window and delivers a structured outcome to the CRM through an HMAC-SHA256-signed webhook.',
        },
        stack: ['Python 3.12', 'FastAPI', 'Twilio ConversationRelay', 'PostgreSQL 17', 'SQLAlchemy async', 'GitHub Actions'],
        highlights: [
            { es: 'Webhooks de Twilio validados con `X-Twilio-Signature` (fail-closed) y entrega `call.completed` firmada con HMAC-SHA256, idempotente y con 3 reintentos.', en: 'Twilio webhooks validated with `X-Twilio-Signature` (fail-closed), and `call.completed` delivery signed with HMAC-SHA256, idempotent and retried up to 3 times.' },
            { es: 'TCPA por diseño: callbacks solo entre 8:00 y 21:00 locales (consciente de DST), opt-out respetado al agendar y al marcar, y teléfonos normalizados a E.164.', en: 'TCPA by design: callbacks only between 8:00 and 21:00 local time (DST-aware), opt-outs honored when scheduling and dialing, and phones normalized to E.164.' },
            { es: '209 pruebas sin credenciales: `FakeLLM`, `FakeTwilioClient` y webhooks simulados reproducen llamadas completas; CI suma un job contra PostgreSQL 17 real.', en: '209 credential-free tests: `FakeLLM`, `FakeTwilioClient` and simulated webhooks replay full calls; CI adds a job against real PostgreSQL 17.' },
        ],
        proof: { es: '209 pruebas offline; CI contra PostgreSQL 17 real', en: '209 offline tests; CI against real PostgreSQL 17' },
        tests: '209 Python',
        detail: {
            visibility: 'public',
            whatThis: {
                es: 'Agente de voz de admisión para una agencia de cuidado en casa: contesta cada llamada como «Maya» sobre Twilio ConversationRelay, califica al paciente con un loop de tool-calling, llena un formulario de admisión JSON o PDF y devuelve al CRM un resultado estructurado con resumen y transcripción. Lo que se implementa de verdad es la parte de producción: webhooks firmados, ventana horaria TCPA, opt-out, idempotencia y reintentos.',
                en: 'An AI voice intake agent for a home-care agency: it answers every call as "Maya" on Twilio ConversationRelay, qualifies the caller through a tool-calling loop, fills a JSON or PDF intake form and hands the CRM a structured outcome with summary and transcript. What is actually implemented is the production part: signed webhooks, TCPA calling window, opt-out, idempotency and retries.',
            },
            stack: {
                language: 'Python 3.11+',
                runtime: 'FastAPI + SQLAlchemy async · Twilio ConversationRelay (WSS)',
                libs: ['PostgreSQL 17 (asyncpg)', 'SQLite (aiosqlite, dev/tests)', 'Pydantic v2', 'pypdf', 'pytest', 'ruff + pyright', 'GitHub Actions'],
            },
            tree: `voicepilot/relay.py           AgentSession: loop de tool-calling y protocolo ConversationRelay
voicepilot/tools.py           6 tools: lookup_caller, qualify_lead, record_form_answer,
                              schedule_followup, alert_team, transfer_to_human
voicepilot/followups.py       ventana TCPA 08–21 local, opt-out y llamadas salientes
voicepilot/postcall.py        CallOutcome (JSON estricto + respaldo determinista)
voicepilot/webhooks.py        call.completed firmado con HMAC-SHA256, idempotente, 3 reintentos
voicepilot/twilio_webhooks.py validación de X-Twilio-Signature y TwiML
voicepilot/simulate.py        simulador CLI offline (6 escenarios)
tests/                        209 pruebas offline + job PostgreSQL 17 en CI`,
            howItFits: {
                es: 'Twilio se queda con el teléfono, el reconocimiento de voz, las voces y el barge-in; el servidor solo intercambia JSON por WebSocket (`setup · prompt · interrupt · dtmf · end`). Toda la lógica de negocio —tools, puntuación de leads, ventana TCPA, persistencia y webhooks— es Python puro y se prueba sin telefonía. El LLM es un adaptador (`LLM_BASE_URL` + `LLM_MODEL`) o `FakeLLM` con `LLM_USE_FAKE=true`.',
                en: 'Twilio owns the phone, speech recognition, voices and barge-in; the server only exchanges JSON over WebSocket (`setup · prompt · interrupt · dtmf · end`). All business logic — tools, lead scoring, TCPA window, persistence and webhooks — is pure Python and fully testable without telephony. The LLM is an adapter (`LLM_BASE_URL` + `LLM_MODEL`) or `FakeLLM` with `LLM_USE_FAKE=true`.',
            },
            practice: {
                es: 'La llamada se finaliza una sola vez con un claim atómico; el webhook `call.completed` lleva `X-VoicePilot-Signature` = HMAC-SHA256 del cuerpo, se reintenta hasta 3 veces con backoff (solo en errores de red, 5xx y 429) y los teléfonos se enmascaran en API, dashboard y CLI. Un simulador CLI reproduce una llamada completa sin credenciales, y CI corre lint, formato, pyright y pytest en SQLite y en un servicio PostgreSQL 17.',
                en: 'A call is finalized exactly once through an atomic claim; the `call.completed` webhook carries `X-VoicePilot-Signature` = HMAC-SHA256 of the body, is retried up to 3 times with backoff (only on network errors, 5xx and 429), and phones are masked in the API, dashboard and CLI. A CLI simulator replays a full call with zero credentials, and CI runs lint, format, pyright and pytest on SQLite and against a PostgreSQL 17 service.',
            },
            components: [
                { name: 'voicepilot/relay.py', desc: { es: 'AgentSession tool loop (máx. 4 rondas) y mensajes `setup · prompt · interrupt · dtmf · end`.', en: 'AgentSession tool loop (max 4 rounds) and `setup · prompt · interrupt · dtmf · end` messages.' } },
                { name: 'voicepilot/followups.py', desc: { es: 'Ventana 8:00–21:00 en la zona del destinatario (con DST) y lista de opt-out.', en: 'Window 8:00–21:00 in the recipient timezone (DST-aware) and the opt-out list.' } },
                { name: 'voicepilot/webhooks.py', desc: { es: 'Entrega idempotente, firma HMAC-SHA256 y reintentos con backoff.', en: 'Idempotent delivery, HMAC-SHA256 signature and retries with backoff.' } },
                { name: 'voicepilot/simulate.py', desc: { es: 'Replay de llamadas guionadas por el agente real, sin credenciales.', en: 'Replay of scripted calls through the real agent, with no credentials.' } },
            ],
            run: `uv sync
uv run python -m voicepilot.simulate --scenario qualify
uv run uvicorn voicepilot.main:app --port 8185   # dashboard en http://localhost:8185/
# con PostgreSQL 17:
docker compose up --build`,
            requirements: [
                { es: 'Python 3.11+ y uv; Docker opcional para PostgreSQL 17 y Twilio solo para llamadas reales.', en: 'Python 3.11+ and uv; Docker optional for PostgreSQL 17 and Twilio only for real calls.' },
                { es: 'Sin credenciales: `FakeLLM`, `FakeTwilioClient` y webhooks simulados permiten correr la suite y el simulador completos.', en: 'No credentials needed: `FakeLLM`, `FakeTwilioClient` and simulated webhooks let the full suite and simulator run offline.' },
            ],
            oneLiner: {
                es: 'Agente de voz de IA que contesta, califica y agenda llamadas sobre Twilio ConversationRelay, con webhooks firmados, ventana TCPA e idempotencia.',
                en: 'An AI voice agent that answers, qualifies and schedules calls on Twilio ConversationRelay, with signed webhooks, TCPA window and idempotency.',
            },
            ask: [
                '¿Cómo se valida que un webhook viene de Twilio?',
                '¿Cómo se respeta la ventana de llamadas TCPA en otra zona horaria?',
            ],
        },
    },
]
