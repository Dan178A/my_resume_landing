/* Demo local de catálogo online (/online-catalog y /es/catalogo-online).
   Datos semilla basados en el catálogo real de DropAudio CCS (productos KZ),
   con copy propio de la demo. Todo el estado (productos, carrito, pedidos)
   vive en localStorage: no hay backend ni envío de datos. */

import type { Lang } from './useI18n'

export type CatalogCategory = 'iem' | 'wireless' | 'dac' | 'accessory'

export interface CatalogProduct {
    id: string
    name: string
    category: CatalogCategory
    priceUsd: number
    stock: number
    badge: { es: string; en: string }
    summary: { es: string; en: string }
    specs: { es: string; en: string }
    image: string
    active: boolean
}

export interface CatalogOrder {
    id: string
    at: string
    items: { productId: string; name: string; qty: number; priceUsd: number }[]
    totalUsd: number
}

export const CATALOG_STORAGE_KEYS = {
    products: 'dsr-catalog-demo-v1:products',
    cart: 'dsr-catalog-demo-v1:cart',
    orders: 'dsr-catalog-demo-v1:orders',
} as const

export const CATALOG_CATEGORY_ORDER: CatalogCategory[] = ['iem', 'wireless', 'dac', 'accessory']

export const catalogSeedProducts: CatalogProduct[] = [
    {
        id: 'edx-pro-x', name: 'KZ EDX Pro X', category: 'iem', priceUsd: 13, stock: 12, image: '/demo-catalog/edx-pro-x.jpg', active: true,
        badge: { es: 'Entrada', en: 'Starter' },
        summary: { es: 'IEM de entrada con bajos divertidos y agudos claros, ideal para música variada y gaming.', en: 'Starter IEM with fun bass and clear highs, great for everyday music and casual gaming.' },
        specs: { es: '1 dinámico 10 mm · 3.5 mm · cable 2-pin desmontable', en: '1× 10 mm dynamic · 3.5 mm · detachable 2-pin cable' },
    },
    {
        id: 'edx-pro-2', name: 'KZ EDX Pro 2 (3.5mm)', category: 'iem', priceUsd: 18, stock: 5, image: '/demo-catalog/edx-pro-2.jpg', active: true,
        badge: { es: 'Equilibrado', en: 'Balanced' },
        summary: { es: 'Afinación más madura y cálida, con más detalle para escucha diaria.', en: 'Warmer, more mature tuning with extra detail for daily listening.' },
        specs: { es: '1 dinámico mejorado · 3.5 mm · cable 2-pin 0.75 mm', en: '1× improved dynamic · 3.5 mm · 2-pin 0.75 mm cable' },
    },
    {
        id: 'libra', name: 'KZ Libra (High Res)', category: 'iem', priceUsd: 18, stock: 7, image: '/demo-catalog/libra.jpg', active: true,
        badge: { es: 'Detalle', en: 'Detail' },
        summary: { es: 'Armadura balanceada con sonido analítico: voces, instrumentos y escucha crítica.', en: 'Balanced armature with analytical sound: vocals, instruments and critical listening.' },
        specs: { es: '1 armadura balanceada · 3.5 mm/Type-C · 25 Ω · 108 dB', en: '1× balanced armature · 3.5 mm/Type-C · 25 Ω · 108 dB' },
    },
    {
        id: 'castor-bass', name: 'KZ Castor (Bass)', category: 'iem', priceUsd: 25, stock: 10, image: '/demo-catalog/castor.jpg', active: true,
        badge: { es: 'Bass', en: 'Bass' },
        summary: { es: 'Doble driver con sub-graves con cuerpo para EDM, hip-hop, reggaetón y gym.', en: 'Dual driver with full sub-bass for EDM, hip-hop, reggaeton and the gym.' },
        specs: { es: 'Doble dinámico · 3.5 mm · cable 2-pin 0.78 mm', en: 'Dual dynamic · 3.5 mm · 2-pin 0.78 mm cable' },
    },
    {
        id: 'castor-pro-harman', name: 'KZ Castor Pro (Harman)', category: 'iem', priceUsd: 28, stock: 10, image: '/demo-catalog/castor-pro.jpg', active: true,
        badge: { es: 'Referencia', en: 'Reference' },
        summary: { es: 'Doble dinámico con switches de afinación y balance versátil para todo género.', en: 'Dual dynamic with tuning switches and a versatile balance for any genre.' },
        specs: { es: 'Doble dinámico + switches · 3.5 mm · cable 2-pin 0.78 mm', en: 'Dual dynamic + switches · 3.5 mm · 2-pin 0.78 mm cable' },
    },
    {
        id: 'zs10-pro-2', name: 'KZ ZS10 PRO 2', category: 'iem', priceUsd: 45, stock: 5, image: '/demo-catalog/zs10pro2.jpg', active: true,
        badge: { es: 'Multidriver', en: 'Multidriver' },
        summary: { es: 'Híbrido de 5 drivers con máximo detalle, separación y escena amplia.', en: '5-driver hybrid with maximum detail, separation and a wide soundstage.' },
        specs: { es: '1 dinámico + 4 armaduras · 3.5 mm · cable 2-pin 0.75 mm', en: '1 dynamic + 4 balanced armatures · 3.5 mm · 2-pin 0.75 mm cable' },
    },
    {
        id: 'sora', name: 'KZ Sora (Bluetooth)', category: 'wireless', priceUsd: 30, stock: 1, image: '/demo-catalog/sora.jpg', active: true,
        badge: { es: 'Inalámbrico', en: 'Wireless' },
        summary: { es: 'Bluetooth 5.4 de baja latencia y hasta 25 h de batería con el estuche.', en: 'Low-latency Bluetooth 5.4 and up to 25 h of battery with the charging case.' },
        specs: { es: 'Bluetooth 5.4 · ~25 h de batería · baja latencia', en: 'Bluetooth 5.4 · ~25 h battery · low latency' },
    },
    {
        id: 'ae01', name: 'KZ AE01 (Adaptador BT)', category: 'wireless', priceUsd: 35, stock: 10, image: '/demo-catalog/ae01.jpg', active: true,
        badge: { es: 'Adaptador', en: 'Adapter' },
        summary: { es: 'Convierte tus IEM cableados KZ en inalámbricos con un enganche Bluetooth.', en: 'Turns your wired KZ IEMs wireless with a Bluetooth earhook.' },
        specs: { es: 'Módulo Bluetooth earhook · pin tipo C 0.78 mm · compatible KZ/CCA/TRN', en: 'Bluetooth earhook module · type-C 0.78 mm pin · fits KZ/CCA/TRN' },
    },
    {
        id: 'am02', name: 'KZ AM02 DAC', category: 'dac', priceUsd: 17, stock: 10, image: '/demo-catalog/am02.jpg', active: true,
        badge: { es: 'DAC', en: 'DAC' },
        summary: { es: 'Dongle USB Type-C a 3.5 mm con más potencia para IEM exigentes.', en: 'USB Type-C to 3.5 mm dongle with extra power for demanding IEMs.' },
        specs: { es: 'DAC USB Type-C · salida 3.5 mm', en: 'USB Type-C DAC · 3.5 mm output' },
    },
    {
        id: 'case-oval', name: 'Estuche Oval KZ', category: 'accessory', priceUsd: 5, stock: 40, image: '/demo-catalog/case.jpg', active: true,
        badge: { es: 'Accesorio', en: 'Accessory' },
        summary: { es: 'Estuche rígido con cierre, universal para IEM y cables.', en: 'Rigid zip case, universal for IEMs and cables.' },
        specs: { es: 'Estuche rígido · universal para IEM + cables', en: 'Rigid case · fits IEMs + cables' },
    },
    {
        id: 'cable-silver', name: 'Cable Silver Upgrade', category: 'accessory', priceUsd: 8, stock: 10, image: '/demo-catalog/cable.jpg', active: true,
        badge: { es: 'Upgrade', en: 'Upgrade' },
        summary: { es: 'Cable de cobre plateado 2-pin para mejorar estética y conductividad.', en: 'Silver-plated copper 2-pin cable for better looks and conductivity.' },
        specs: { es: 'Cobre plateado · 2-pin 0.75 mm', en: 'Silver-plated copper · 2-pin 0.75 mm' },
    },
]

export const catalogCopy = {
    es: {
        nav: { profile: 'Perfil', services: 'Servicios', label: 'Navegación', switchLang: 'Switch to English' },
        hero: {
            badge: 'Demo interactiva · funciona en tu navegador',
            title: 'Tu catálogo online, listo para vender.',
            lead: 'Esto es una demo completa y funcional de un catálogo online: búsqueda, categorías, carrito, pedidos por WhatsApp y un panel para editar productos, precios y stock. Pruébala ahora mismo — todo se guarda en tu navegador (localStorage) sin instalar nada.',
            ctaDemo: 'Probar la demo',
            ctaPricing: 'Ver precios',
            note: 'Hecha por Daniel Silva · Sin registro · Desde $30/mes o sistema a medida',
        },
        demo: {
            title: 'Demo de catálogo online',
            subtitle: 'Explora el catálogo, añade productos al carrito, confirma un pedido y entra al panel de administración.',
            localNotice: 'Demo 100% local: productos, carrito y pedidos se guardan solo en tu navegador (localStorage). No se envía nada a un servidor.',
            tabStore: 'Tienda',
            tabAdmin: 'Panel admin',
            searchLabel: 'Buscar productos',
            searchPlaceholder: 'Buscar por nombre, uso o especificación…',
            categoriesLabel: 'Filtrar por categoría',
            categories: { all: 'Todos', iem: 'IEMs', wireless: 'Inalámbricos', dac: 'DACs', accessory: 'Accesorios' },
            resultsLabel: 'productos',
            emptyFilters: 'No hay productos que coincidan con tu búsqueda.',
            emptyCatalog: 'No hay productos visibles. Actívalos desde el panel admin.',
            add: 'Añadir al carrito',
            outOfStock: 'Agotado',
            stockLeft: 'Disponibles:',
            inCart: 'En carrito:',
            units: 'uds.',
            cartTitle: 'Tu carrito',
            cartOpen: 'Abrir carrito',
            cartEmpty: 'Tu carrito está vacío. Añade un producto de la demo.',
            total: 'Total',
            clearCart: 'Vaciar',
            remove: 'Quitar',
            confirmOrder: 'Confirmar pedido (demo)',
            confirmHint: 'Guarda el pedido en tu navegador y lo muestra en el panel de administración.',
            orderSent: 'Pedido guardado en la demo. Puedes verlo en la pestaña «Panel admin».',
            whatsapp: 'Pedir por WhatsApp',
            whatsappHint: 'Abre WhatsApp con el resumen del pedido listo para enviar.',
            close: 'Cerrar',
            adminTitle: 'Panel de administración (demo)',
            adminDesc: 'Así se gestiona un catálogo real: edita precio, stock o visibilidad, añade productos y consulta los pedidos. Todo se guarda en tu navegador.',
            colName: 'Producto',
            colCategory: 'Categoría',
            colPrice: 'Precio (USD)',
            colStock: 'Stock',
            colVisible: 'Visible',
            colActions: 'Acciones',
            visible: 'Visible',
            hidden: 'Oculto',
            hide: 'Ocultar',
            show: 'Mostrar',
            removeProduct: 'Eliminar',
            newProductTitle: 'Añadir producto',
            newName: 'Nombre del producto',
            newCategory: 'Categoría',
            newPrice: 'Precio (USD)',
            newStock: 'Stock',
            newImage: 'URL de imagen (opcional)',
            addProduct: 'Añadir producto',
            addProductError: 'Escribe un nombre y un precio mayor que 0.',
            ordersTitle: 'Pedidos de la demo',
            ordersEmpty: 'Aún no hay pedidos. Confirma uno desde el carrito y aparecerá aquí.',
            orderLabel: 'Pedido',
            reset: 'Restaurar demo',
            resetHint: 'Restaura el catálogo inicial y borra carrito y pedidos de este navegador.',
        },
        how: {
            eyebrow: 'Lo que ya estás probando',
            title: 'Un catálogo online que sí vende',
            subtitle: 'La demo tiene las mismas piezas que tendrá tu catálogo real, conectado a tus datos y tu dominio.',
            items: [
                { icon: 'fa-solid fa-magnifying-glass', title: 'Búsqueda y categorías', desc: 'Tus clientes encuentran lo que buscan por nombre, uso o categoría, desde el móvil o la computadora.' },
                { icon: 'fa-solid fa-cart-shopping', title: 'Carrito y pedido listo', desc: 'Añaden productos, ajustan cantidades y confirman el pedido o te lo envían por WhatsApp con un solo toque.' },
                { icon: 'fa-solid fa-sliders', title: 'Panel de administración', desc: 'Cambias precios, stock y visibilidad, o añades productos sin tocar código. Todo queda registrado.' },
                { icon: 'fa-solid fa-mobile-screen', title: 'Rápido y en tu marca', desc: 'Diseño propio, carga rápida en móvil, SEO técnico y datos estructurados para que te encuentren en Google y las IAs.' },
            ],
        },
        pricing: {
            eyebrow: 'Precios',
            title: 'Elige cómo contratarlo',
            subtitle: 'Dos formas simples de tener tu catálogo online, según si prefieres una mensualidad o un pago único.',
            plans: [
                {
                    name: 'Plan mensual',
                    price: '$30',
                    period: 'USD/mes',
                    desc: 'Tu catálogo online alojado y gestionado por mí, listo para recibir pedidos.',
                    features: ['Catálogo online con tu marca', 'Hosting y certificado incluidos', 'Hasta 30 productos y cambios de catálogo', 'Pedidos por WhatsApp', 'Soporte por WhatsApp en horas hábiles'],
                    cta: 'Quiero el plan mensual',
                    featured: false,
                },
                {
                    name: 'Sistema a medida',
                    price: 'Desde $300',
                    period: 'USD · pago único',
                    desc: 'El catálogo instalado en tu dominio, con tus productos reales y tu panel de administración.',
                    features: ['Catálogo completo en tu dominio', 'Panel de administración y carga de tus productos', 'Integración con WhatsApp y redes sociales', 'SEO técnico, datos estructurados y sitemap', 'Código, documentación y 30 días de soporte'],
                    cta: 'Pedir presupuesto',
                    featured: true,
                },
            ],
            note: 'Precios de referencia en USD; el alcance se confirma antes de empezar. La demo es gratis y no requiere registro.',
        },
        faq: {
            title: 'Preguntas frecuentes',
            subtitle: 'Lo que suele preguntar un negocio antes de contratar su catálogo online.',
        },
        contact: {
            eyebrow: '¿Empezamos?',
            title: 'Tu catálogo online en marcha esta semana',
            subtitle: 'Cuéntame qué vendes y cuántos productos tienes. Te digo si te conviene el plan mensual o el sistema a medida, sin compromiso.',
            whatsapp: 'Escribir por WhatsApp',
            booking: 'Agendar llamada de 30 min',
            email: 'Escribir por correo',
            services: 'Ver todos los servicios',
        },
        footer: { made: 'Demo de catálogo online hecha por Daniel Silva', profile: 'Portafolio', services: 'Servicios' },
    },
    en: {
        nav: { profile: 'Profile', services: 'Services', label: 'Navigation', switchLang: 'Cambiar a español' },
        hero: {
            badge: 'Interactive demo · runs in your browser',
            title: 'Your online catalog, ready to sell.',
            lead: 'This is a full, working online catalog demo: search, categories, cart, WhatsApp orders and an admin panel to edit products, prices and stock. Try it right now — everything is stored in your browser (localStorage) with nothing to install.',
            ctaDemo: 'Try the demo',
            ctaPricing: 'See pricing',
            note: 'Built by Daniel Silva · No sign-up · From $30/month or a custom system',
        },
        demo: {
            title: 'Online catalog demo',
            subtitle: 'Browse the catalog, add products to the cart, confirm an order and open the admin panel.',
            localNotice: '100% local demo: products, cart and orders are stored only in your browser (localStorage). Nothing is sent to a server.',
            tabStore: 'Store',
            tabAdmin: 'Admin panel',
            searchLabel: 'Search products',
            searchPlaceholder: 'Search by name, use case or spec…',
            categoriesLabel: 'Filter by category',
            categories: { all: 'All', iem: 'IEMs', wireless: 'Wireless', dac: 'DACs', accessory: 'Accessories' },
            resultsLabel: 'products',
            emptyFilters: 'No products match your search.',
            emptyCatalog: 'No visible products. Enable some from the admin panel.',
            add: 'Add to cart',
            outOfStock: 'Sold out',
            stockLeft: 'In stock:',
            inCart: 'In cart:',
            units: 'units',
            cartTitle: 'Your cart',
            cartOpen: 'Open cart',
            cartEmpty: 'Your cart is empty. Add a product from the demo.',
            total: 'Total',
            clearCart: 'Clear',
            remove: 'Remove',
            confirmOrder: 'Confirm order (demo)',
            confirmHint: 'Saves the order in your browser and shows it in the admin panel.',
            orderSent: 'Order saved in the demo. You can see it under the “Admin panel” tab.',
            whatsapp: 'Order via WhatsApp',
            whatsappHint: 'Opens WhatsApp with the order summary ready to send.',
            close: 'Close',
            adminTitle: 'Admin panel (demo)',
            adminDesc: 'This is how a real catalog is managed: edit price, stock or visibility, add products and check orders. Everything is stored in your browser.',
            colName: 'Product',
            colCategory: 'Category',
            colPrice: 'Price (USD)',
            colStock: 'Stock',
            colVisible: 'Visible',
            colActions: 'Actions',
            visible: 'Visible',
            hidden: 'Hidden',
            hide: 'Hide',
            show: 'Show',
            removeProduct: 'Delete',
            newProductTitle: 'Add product',
            newName: 'Product name',
            newCategory: 'Category',
            newPrice: 'Price (USD)',
            newStock: 'Stock',
            newImage: 'Image URL (optional)',
            addProduct: 'Add product',
            addProductError: 'Enter a name and a price greater than 0.',
            ordersTitle: 'Demo orders',
            ordersEmpty: 'No orders yet. Confirm one from the cart and it will show up here.',
            orderLabel: 'Order',
            reset: 'Reset demo',
            resetHint: 'Restores the initial catalog and clears the cart and orders from this browser.',
        },
        how: {
            eyebrow: 'What you are trying right now',
            title: 'An online catalog that actually sells',
            subtitle: 'The demo has the same pieces your real catalog will have, connected to your data and your domain.',
            items: [
                { icon: 'fa-solid fa-magnifying-glass', title: 'Search and categories', desc: 'Customers find what they need by name, use case or category, on phone or desktop.' },
                { icon: 'fa-solid fa-cart-shopping', title: 'Cart and ready-to-send orders', desc: 'They add products, adjust quantities and confirm the order or send it to you on WhatsApp in one tap.' },
                { icon: 'fa-solid fa-sliders', title: 'Admin panel', desc: 'Change prices, stock and visibility or add products without touching code. Every change is saved.' },
                { icon: 'fa-solid fa-mobile-screen', title: 'Fast and on your brand', desc: 'Custom design, fast mobile load, technical SEO and structured data so Google and AI assistants find you.' },
            ],
        },
        pricing: {
            eyebrow: 'Pricing',
            title: 'Choose how to hire it',
            subtitle: 'Two simple ways to get your online catalog, depending on whether you prefer a monthly plan or a one-time payment.',
            plans: [
                {
                    name: 'Monthly plan',
                    price: '$30',
                    period: 'USD/month',
                    desc: 'Your online catalog hosted and managed by me, ready to take orders.',
                    features: ['Branded online catalog', 'Hosting and certificate included', 'Up to 30 products and catalog updates', 'WhatsApp orders', 'WhatsApp support during business hours'],
                    cta: 'Get the monthly plan',
                    featured: false,
                },
                {
                    name: 'Custom system',
                    price: 'From $300',
                    period: 'USD · one-time',
                    desc: 'The catalog installed on your domain, with your real products and your admin panel.',
                    features: ['Full catalog on your domain', 'Admin panel and product upload', 'WhatsApp and social media integration', 'Technical SEO, structured data and sitemap', 'Code, documentation and 30 days of support'],
                    cta: 'Request a quote',
                    featured: true,
                },
            ],
            note: 'Reference prices in USD; scope is confirmed before we start. The demo is free and needs no sign-up.',
        },
        faq: {
            title: 'Frequently asked questions',
            subtitle: 'What a business usually asks before hiring its online catalog.',
        },
        contact: {
            eyebrow: 'Shall we start?',
            title: 'Your online catalog up this week',
            subtitle: 'Tell me what you sell and how many products you have. I will tell you whether the monthly plan or the custom system fits you best, with no commitment.',
            whatsapp: 'Message me on WhatsApp',
            booking: 'Book a 30-min call',
            email: 'Send an email',
            services: 'See all services',
        },
        footer: { made: 'Online catalog demo built by Daniel Silva', profile: 'Portfolio', services: 'Services' },
    },
} as const
