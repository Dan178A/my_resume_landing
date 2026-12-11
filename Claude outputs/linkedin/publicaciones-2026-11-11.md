# Publicaciones de LinkedIn — borradores (11 nov 2026)

Dos publicaciones sobre el caso DropAudio CCS × Mercado Libre. Están en borrador: nada se ha publicado.
Todo lo que afirman sale de tu descripción del proyecto; no hay cifras de ventas ni datos de clientes.

Sugerencia de calendario: la 1 esta semana (martes a jueves, en la mañana de Caracas) y la 2 entre 5 y 7 días después.
En LinkedIn el enlace rinde más en el primer comentario que dentro del texto.

---

## Publicación 1 — El caso (con el video)

**Adjunto:** `public/cases/mercadolibre-caso.mp4` (48 s, 16:9). Miniatura: `public/cases/mercadolibre-cover.jpg`.

### Español

En Venezuela el precio de ayer ya no sirve hoy.

Tengo una tienda de audífonos, DropAudio CCS, que vende por su web y por Mercado Libre. Eso me dejaba tres problemas cada semana:

→ La tasa BCV cambia, y actualizar cada publicación a mano es perder margen.
→ Un solo inventario vendido por dos canales termina en sobreventa.
→ Publicar, responder preguntas y cerrar ventas se comía horas.

Así que conecté el ERP de la tienda con Mercado Libre:

1. Precios automáticos: precio ML = precio web convertido por la tasa BCV + comisión. Se recalcula 3 veces al día y cada vez que cambia la tasa.
2. Stock sincronizado web ↔ ML, kits incluidos: cada venta descuenta cada producto del kit y, si la venta falla, el stock se devuelve.
3. Publicación desde el catálogo, con la categoría predicha y la descripción en formato de preguntas frecuentes.
4. Panel de postventa: preguntas, mensajes al comprador y cierre de venta con calificación.
5. Fotos con marca de agua aplicadas por API, reversibles.

Por debajo: OAuth 2.0 → webhook de notificaciones → cola de eventos en Postgres → worker en una Edge Function → API de Mercado Libre. El panel está en Nuxt 3 sobre Supabase.

Hoy opera la cuenta real de la tienda.

En el video va la arquitectura en 48 segundos (los datos en pantalla son de ejemplo).

Estoy disponible para roles remotos de backend o full-stack. El caso completo está en mi portafolio; dejo el enlace en el primer comentario.

#backend #nuxt #supabase #mercadolibre #ecommerce

**Primer comentario:** Caso completo y más sistemas en producción: https://www.danielsilvarojas.dev/es#case-mercadolibre

### English

In Venezuela, yesterday's price is already wrong today.

I run a headphone store, DropAudio CCS, that sells through its own site and through Mercado Libre. That left me with three problems every week:

→ The official exchange rate moves, and updating each listing by hand costs margin.
→ One inventory sold on two channels ends in overselling.
→ Listing, answering questions and closing sales took hours.

So I connected the store's ERP to Mercado Libre:

1. Automatic prices: ML price = web price converted at the BCV rate + fee. Recalculated 3 times a day and whenever the rate changes.
2. Stock synced web ↔ ML, kits included: each sale deducts every product in the kit, and if the sale fails the stock goes back.
3. Listing straight from the catalog, with the category predicted and an FAQ-style description.
4. After-sales panel: questions, buyer messages and closing the sale with a rating.
5. Watermarked photos applied through the API, reversible.

Under the hood: OAuth 2.0 → notifications webhook → event queue in Postgres → worker on an Edge Function → Mercado Libre API. The admin panel is Nuxt 3 on Supabase.

It runs the store's real account today.

The video walks through the architecture in 48 seconds (on-screen data is sample data).

I'm open to remote backend or full-stack roles. The full case is on my portfolio; link in the first comment.

#backend #nuxt #supabase #ecommerce #softwareengineering

**First comment:** Full case and more production systems: https://www.danielsilvarojas.dev/#case-mercadolibre

---

## Publicación 2 — La decisión técnica (con la portada)

**Adjunto:** `public/cases/mercadolibre-cover.jpg` (el diagrama).

### Español

Una decisión de arquitectura que tomaría otra vez: no dejar que el webhook haga el trabajo.

Cuando integré mi tienda con Mercado Libre, lo directo era: llega la notificación, llamo a la API, actualizo el stock. Funciona hasta el día en que algo falla a mitad de camino.

Lo armé de otra forma:

Webhook → cola de eventos en Postgres → worker (Edge Function) → API de Mercado Libre

El webhook solo recibe y guarda el evento. El trabajo lo hace el worker, aparte.

Qué gano con eso:

• El aviso queda registrado antes de procesarse, así que un fallo posterior no lo pierde.
• Cada evento se puede reintentar sin depender de que Mercado Libre lo vuelva a enviar.
• Si una venta falla, el stock se devuelve: el inventario de la web y el de Mercado Libre no se separan.
• La cola es una tabla más en la base que ya tenía. No hizo falta otro servicio.

Lo que me llevo: en una integración con un marketplace, la parte difícil no es llamar a la API. Es decidir qué pasa cuando una de las dos partes no responde.

¿Cómo resuelven ustedes los reintentos en sus integraciones?

#arquitectura #backend #postgres #webhooks #supabase

**Primer comentario:** El caso completo, con el video de la arquitectura: https://www.danielsilvarojas.dev/es#case-mercadolibre

### English

One architecture decision I'd make again: don't let the webhook do the work.

When I integrated my store with Mercado Libre, the direct route was: notification arrives, call the API, update stock. It works until the day something fails halfway.

I built it differently:

Webhook → event queue in Postgres → worker (Edge Function) → Mercado Libre API

The webhook only receives and stores the event. The worker does the work, separately.

What that buys me:

• The notification is recorded before it is processed, so a later failure doesn't lose it.
• Each event can be retried without depending on Mercado Libre sending it again.
• If a sale fails, the stock is returned: the web inventory and the Mercado Libre inventory don't drift apart.
• The queue is one more table in the database I already had. No extra service.

My takeaway: in a marketplace integration, the hard part isn't calling the API. It's deciding what happens when one of the two sides doesn't answer.

How do you handle retries in your integrations?

#softwarearchitecture #backend #postgres #webhooks #supabase

**First comment:** The full case, with the architecture video: https://www.danielsilvarojas.dev/#case-mercadolibre
