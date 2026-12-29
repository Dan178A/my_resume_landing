import type { Lang, Page } from './useI18n'

/* JSON-LD que cambia por URL. Lo común (Person, WebSite, proyectos) vive en
   index.html; aquí va lo que depende de la página y del idioma: el nodo de la
   página (url + inLanguage correctos) y un FAQPage cuyas preguntas están en el
   idioma de esa URL y tratan del contenido de esa página.

   `faqs` es también la fuente del bloque visible de preguntas frecuentes en
   Portfolio.vue: el texto del FAQPage y el que ve la persona son el mismo. */

const SITE = 'https://www.danielsilvarojas.dev'
const PERSON = { '@id': `${SITE}/#person` }
/* Fecha del último cambio de contenido: se mantiene alineada con el sitemap. */
const MODIFIED = '2026-12-29'

export type QA = [question: string, answer: string]

const homeFaqEn: QA[] = [
  [
    'Who can build industrial IoT software that runs unattended in the field?',
    'Daniel Silva builds exactly this kind of system. His industrial hardware-control application coordinates networked equipment with no technical support present on site: it starts with zero manual setup by the operator, and every network boundary has an explicit timeout so a disconnected machine never freezes the interface. It has been in real field use for five years.',
  ],
  [
    'How do you cut real-time latency when HTTP polling is too slow?',
    'By replacing polling with a full-duplex WebSocket architecture. On an industrial Digital Twin telemetry system, Daniel Silva took end-to-end latency from 200–500 ms down to 1–10 ms while reducing bandwidth by up to 95%, because the server pushes state changes instead of the client asking repeatedly for data that has not changed.',
  ],
  [
    'Can a plant system keep working with no internet and sync later?',
    'Yes, with an offline-first architecture. Daniel Silva has shipped a desktop ecosystem that runs 100% offline on plant floors and reconciles bidirectionally with the cloud when connectivity returns, using per-endpoint sync state, connectivity detection and retries, so no field work is lost. It ships as a self-contained installer that resolves its own dependencies.',
  ],
  [
    'Does Daniel Silva publish open-source software?',
    'Yes: eight public systems with passing CI — KipuGrid (multi-tenant PostgreSQL RLS), FolioPress (JSON → Typst → PDF and DOCX), BridgeMind (whitelisted RPC plus cited RAG), SyncShell (offline-first desktop with an atomic updater), PinLens (georeferenced photo evidence on 2D plans), MeshPulse (Rust/WASM 3D mesh cleanup), CloakReel (fail-closed leak gate) and VoicePilot (Twilio ConversationRelay voice agent with signed webhooks and a TCPA-aware callback window). Together they carry 784 automated tests, all public at github.com/Dan178A.',
  ],
  [
    'Is Daniel Silva available for remote roles or freelance work?',
    'Both. Daniel Silva is available for full-time remote roles in the US, Canada, Europe and LATAM, and takes freelance audits, custom systems and fractional engineering through the services page. He works from Caracas, Venezuela (UTC−4), replies within 24 hours and contracts directly as an independent B2B contractor (W-8BEN).',
  ],
]

const homeFaqEs: QA[] = [
  [
    '¿Quién puede construir un sistema industrial offline-first en Latinoamérica?',
    'Daniel Silva construye este tipo de sistemas desde Caracas, Venezuela, trabajando 100% remoto. Ha llevado a producción un ecosistema de escritorio que opera sin conexión en planta y sincroniza de forma bidireccional con la nube al recuperar conectividad, además de un sistema de control de hardware IoT industrial en uso real en campo desde hace cinco años.',
  ],
  [
    '¿Cómo se reduce la latencia de un sistema de telemetría industrial?',
    'Reemplazando el polling HTTP por una arquitectura WebSocket full-duplex. En un Digital Twin industrial de monitoreo estructural, Daniel Silva llevó la latencia de 200–500 ms a 1–10 ms y redujo el ancho de banda hasta en un 95%, porque el servidor empuja los cambios de estado en vez de que el cliente pregunte por datos que no cambiaron.',
  ],
  [
    '¿Puede un sistema de planta seguir funcionando sin internet y sincronizar después?',
    'Sí, con una arquitectura offline-first. Daniel Silva ha llevado a producción un ecosistema de escritorio que opera 100% sin conexión en planta y reconcilia de forma bidireccional con la nube al recuperar conectividad, con estado por endpoint, detección de conectividad y reintentos, para que no se pierda trabajo de campo. Se distribuye con un instalador autocontenido.',
  ],
  [
    '¿Publica Daniel Silva software open source?',
    'Sí: ocho sistemas públicos con CI en verde — KipuGrid (RLS multi-tenant en PostgreSQL), FolioPress (JSON → Typst → PDF y DOCX), BridgeMind (RPC con whitelist y RAG con citas), SyncShell (escritorio offline-first con actualizador atómico), PinLens (evidencia fotográfica sobre planos 2D), MeshPulse (limpieza de mallas 3D en Rust/WASM), CloakReel (compuerta anti-fugas fail-closed) y VoicePilot (agente de voz sobre Twilio ConversationRelay con webhooks firmados y ventana TCPA). Suman 784 pruebas automatizadas en github.com/Dan178A.',
  ],
  [
    '¿Está Daniel Silva disponible para roles remotos o trabajo freelance?',
    'Ambos. Daniel Silva está disponible para roles remotos a tiempo completo en EE. UU., Canadá, Europa y LATAM, y toma auditorías, sistemas a medida e ingeniería fraccional desde la página de servicios. Trabaja desde Caracas, Venezuela (UTC−4), responde en menos de 24 horas y contrata como profesional independiente B2B (W-8BEN).',
  ],
]

const servicesFaqEn: QA[] = [
  [
    'How do you protect confidential or NDA-covered work when describing industrial systems?',
    'Client systems are private repositories under confidentiality. I describe architecture, technical decisions and trade-offs, never business data, client names or internal identifiers. If we work together, I can sign your NDA before any technical detail is shared, and every deliverable ships with a confidentiality checklist.',
  ],
  [
    'How long does it take to get a first working prototype?',
    'A custom system gets an architecture and a working prototype in the first two weeks, with the full build running 3–12 weeks depending on scope. A performance and architecture audit takes 1–3 weeks, and a landing page with SEO, GEO and AEO takes 1–2 weeks.',
  ],
  [
    'What time zones do you cover for remote work?',
    'I work from Caracas, Venezuela (UTC−4), with an overlap that covers LATAM, North America and Europe, and five years of remote experience with a Canadian client. Async by default, with one fixed weekly call; for European teams I schedule calls in the morning and early afternoon.',
  ],
  [
    'Will I be locked in to you as a developer?',
    'No. Every engagement ships the full source code, tests and technical documentation, and the handover includes a walkthrough for your team. The goal is that you can maintain or evolve the system without me; there is no proprietary dependency, license fee or closed platform to pay for.',
  ],
  [
    'How do I contract and pay for a project?',
    'You contract me directly as an independent B2B contractor (W-8BEN), with a services agreement and monthly invoicing in USD. Payments are accepted by international transfer or stablecoins. Fixed-scope quotes are available for whole projects, and hourly work is billed at $35–65 USD depending on the task.',
  ],
  [
    'What do your audits and engineering services cost?',
    'A performance and architecture audit costs $800–$2,500 USD over 1–3 weeks. A custom system starts at $3,000 USD per project (3–12 weeks), a fractional systems engineer retainer runs $1,800–$3,500 USD per month at 10–20 h/week, and a landing page with SEO, GEO and AEO starts at $300 USD.',
  ],
  [
    'Are you open to full-time roles or only freelance projects?',
    'Both. I am available for full-time remote roles in the US, Canada, Europe and LATAM, which is what the profile page covers. This services page is for freelance engagements, audits and fixed-scope projects; if you are hiring for a role, start from the profile page.',
  ],
  [
    'How do we start working together?',
    'Book a free 30-minute introductory call from this page, or email dsrglrm@gmail.com or message me on WhatsApp. I reply within 24 hours. The first call is used to review your case and scope, and I usually follow up with a short written proposal.',
  ],
]

const servicesFaqEs: QA[] = [
  [
    '¿Cómo proteges la propiedad intelectual de un cliente bajo NDA?',
    'Los sistemas de clientes son repositorios privados bajo confidencialidad. Describo arquitectura, decisiones técnicas y trade-offs, nunca datos del negocio, nombres de clientes ni identificadores internos. Si trabajamos juntos puedo firmar tu NDA antes de compartir cualquier detalle técnico, y cada entrega incluye una revisión de confidencialidad.',
  ],
  [
    '¿Cuánto tarda un primer prototipo funcional?',
    'Un sistema a medida tiene arquitectura y prototipo funcional en las primeras dos semanas, y la entrega completa lleva de 3 a 12 semanas según el alcance. Una auditoría de rendimiento y arquitectura toma de 1 a 3 semanas, y una landing con SEO, GEO y AEO, de 1 a 2 semanas.',
  ],
  [
    '¿Qué husos horarios cubres para trabajar remoto?',
    'Trabajo desde Caracas, Venezuela (UTC−4), con solapamiento para LATAM, Norteamérica y Europa, y cinco años de experiencia remota con un cliente canadiense. Trabajo asíncrono por defecto, con una llamada semanal fija; con equipos europeos agendo las llamadas en la mañana o temprano en la tarde.',
  ],
  [
    '¿Quedo atado a ti como desarrollador?',
    'No. Cada trabajo entrega el código fuente completo, las pruebas y la documentación técnica, con una sesión de traspaso para tu equipo. El objetivo es que puedas mantener o evolucionar el sistema sin mí: sin dependencias propietarias, licencias recurrentes ni plataformas cerradas.',
  ],
  [
    '¿Cómo se contrata y se paga un proyecto?',
    'Contratas directamente conmigo como contratista independiente B2B (W-8BEN), con contrato de servicios y facturación mensual en USD. Acepto transferencia internacional o stablecoins. Hay presupuesto cerrado por alcance para proyectos completos, y trabajo por hora a $35–65 USD según la tarea.',
  ],
  [
    '¿Cuánto cuestan tus auditorías y servicios de ingeniería?',
    'Una auditoría de rendimiento y arquitectura cuesta $800–$2.500 USD en 1–3 semanas. Un sistema a medida parte de $3.000 USD por proyecto (3–12 semanas), el ingeniero de sistemas fraccional cuesta $1.800–$3.500 USD al mes por 10–20 h/semana, y una landing con SEO, GEO y AEO parte de $300 USD.',
  ],
  [
    '¿Estás disponible para roles full-time o solo para proyectos freelance?',
    'Ambos. Estoy disponible para roles remotos a tiempo completo en EE. UU., Canadá, Europa y LATAM, que es lo que cubre la portada. Esta página de servicios es para trabajos freelance, auditorías y proyectos a precio cerrado; si estás contratando para un puesto, empieza por el perfil.',
  ],
  [
    '¿Cómo empezamos a trabajar juntos?',
    'Agenda una llamada introductoria gratuita de 30 minutos desde esta página, o escríbeme a dsrglrm@gmail.com o por WhatsApp. Respondo en menos de 24 horas. La primera llamada sirve para revisar tu caso y el alcance, y normalmente envío después una propuesta breve por escrito.',
  ],
]

const catalogFaqEn: QA[] = [
  [
    'How much does an online catalog cost?',
    'The managed monthly plan costs $30 USD per month and includes the hosted catalog, hosting, product changes and support. Alternatively, a custom system starts at $300 USD as a one-time payment, installed on your domain with your admin panel. Scope and final price are confirmed before work starts.',
  ],
  [
    'Does the demo store my data?',
    'The demo runs 100% in your browser: products, cart and orders are stored in localStorage and nothing is sent to a server. You can reload, close the tab or press “Reset demo” to return to the initial catalog at any time.',
  ],
  [
    'What does the online catalog include?',
    'It includes search, category filters, product cards with price and stock, a persistent cart, order confirmation, WhatsApp orders and an admin panel to edit products, prices, stock and visibility. The real version is adapted to your business, your brand and your domain.',
  ],
  [
    'Can I sell from my own domain?',
    'Yes. The monthly plan is published on a managed subdomain or domain, and the custom system is installed directly on your domain. In both cases you keep the design, your products, your WhatsApp number and your social media accounts. You own the content and can move it whenever you want.',
  ],
  [
    'How long does it take to go live?',
    'The monthly plan can go live within days after receiving your products, photos and copy. A custom system with a full catalog and admin panel usually takes one to two weeks, depending on the number of products and customisation. The first call is free.',
  ],
]

const catalogFaqEs: QA[] = [
  [
    '¿Cuánto cuesta un catálogo online?',
    'El plan mensual cuesta $30 USD al mes e incluye el catálogo alojado, hosting, cambios de productos y soporte. La alternativa es un sistema a medida desde $300 USD con pago único, instalado en tu dominio con tu panel de administración. El alcance y el precio exacto se confirman antes de empezar.',
  ],
  [
    '¿La demo guarda mis datos?',
    'La demo funciona 100% en tu navegador: los productos, el carrito y los pedidos se guardan en localStorage y no se envían a ningún servidor. Puedes recargar, cerrar la pestaña o pulsar «Restaurar demo» para volver al catálogo inicial en cualquier momento.',
  ],
  [
    '¿Qué incluye el catálogo online?',
    'Incluye búsqueda, filtros por categoría, fichas de producto con precio y stock, carrito persistente, confirmación de pedidos, pedidos por WhatsApp y un panel de administración para editar productos, precios, stock y visibilidad. La versión real se adapta a tu negocio, tu marca y tu dominio.',
  ],
  [
    '¿Puedo vender desde mi propio dominio?',
    'Sí. El plan mensual se publica en un subdominio o dominio gestionado por mí, y el sistema a medida se instala directamente en tu dominio. En ambos casos puedes mantener el diseño, tus productos, tu número de WhatsApp y tus cuentas de redes sociales.',
  ],
  [
    '¿Cuánto tarda en estar listo?',
    'El plan mensual puede estar publicado en unos días tras recibir tus productos, fotos y textos. Un sistema a medida con catálogo completo y panel de administración suele tardar entre una y dos semanas, según la cantidad de productos y la personalización. La primera llamada es gratis.',
  ],
]

/* Preguntas de portada (5), servicios (8) y catálogo online (5), con paridad EN/ES. */
export const faqs: Record<Page, Record<Lang, QA[]>> = {
  home: { en: homeFaqEn, es: homeFaqEs },
  services: { en: servicesFaqEn, es: servicesFaqEs },
  catalog: { en: catalogFaqEn, es: catalogFaqEs },
}

export function pageStructuredData(lang: Lang, page: Page, url: string, name: string) {
  const pageNode = {
    '@type': page === 'home' ? 'ProfilePage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    inLanguage: lang,
    isPartOf: { '@id': `${SITE}/#website` },
    about: PERSON,
    dateModified: MODIFIED,
    ...(page === 'home' ? { mainEntity: PERSON } : {}),
  }
  const faqNode = {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: lang,
    mainEntity: faqs[page][lang].map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
  const catalogService = page === 'catalog'
    ? {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: lang === 'es' ? 'Catálogo online para tu negocio' : 'Online catalog for your business',
        description: lang === 'es'
          ? 'Catálogo online con búsqueda, categorías, carrito, pedidos por WhatsApp y panel de administración. Demo interactiva local en el navegador.'
          : 'Online catalog with search, categories, cart, WhatsApp orders and an admin panel. Interactive local demo in the browser.',
        provider: PERSON,
        areaServed: 'Worldwide',
        offers: [
          {
            '@type': 'Offer',
            name: lang === 'es' ? 'Plan mensual gestionado' : 'Managed monthly plan',
            description: lang === 'es' ? 'Catálogo alojado, hosting y cambios de catálogo incluidos.' : 'Hosted catalog with hosting and catalog updates included.',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              minPrice: 30,
              priceCurrency: 'USD',
              unitCode: 'MON',
              billingIncrement: 1,
            },
          },
          {
            '@type': 'Offer',
            name: lang === 'es' ? 'Sistema a medida' : 'Custom system',
            description: lang === 'es' ? 'Catálogo instalado en tu dominio con panel de administración.' : 'Catalog installed on your domain with an admin panel.',
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: 300,
              priceCurrency: 'USD',
            },
          },
        ],
      }
    : null
  return { '@context': 'https://schema.org', '@graph': [pageNode, faqNode, ...(catalogService ? [catalogService] : [])] }
}
