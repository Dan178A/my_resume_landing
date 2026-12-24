<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { Analytics } from '@vercel/analytics/vue'
import './assets/main.css'
import Portfolio from './components/Portfolio.vue'
import CatalogDemo from './components/CatalogDemo.vue'
import { useI18n, usePage, pathForLang } from './composables/useI18n'
import { pageStructuredData } from './composables/structuredData'

const SITE = 'https://www.danielsilvarojas.dev'

/* main.ts ya fijó el idioma a partir de la ruta antes de renderizar.
   Los metadatos se leen una sola vez, sin computed: durante el prerender un
   valor reactivo se serializaría con el idioma de la última página renderizada
   y las dos versiones saldrían con el mismo head. */
const { lang } = useI18n()
const page = usePage()

const seo = {
  en: {
    title: 'Daniel Silva — Senior Backend & Real-Time Systems Engineer',
    description:
      'Senior Backend & Real-Time Systems Engineer with 5+ years in production: real-time WebSockets at 1–10 ms, industrial IoT and offline-first systems. 7 open-source systems with CI.',
    social:
      'Senior Backend & Real-Time Systems Engineer, 5+ years in production: real-time systems at 1–10 ms, industrial IoT, offline-first. 7 open-source systems with passing CI.',
    locale: 'en_US',
    altLocale: 'es_ES',
    path: '/',
  },
  es: {
    title: 'Daniel Silva — Ingeniero Senior Backend y de Sistemas en Tiempo Real',
    description:
      'Ingeniero Senior Backend y de Sistemas en Tiempo Real con 5+ años en producción: WebSockets a 1–10 ms, IoT industrial y offline-first. 7 sistemas open source con CI.',
    social:
      'Ingeniero Senior Backend y de Sistemas en Tiempo Real, 5+ años en producción: tiempo real a 1–10 ms, IoT industrial, offline-first. 7 sistemas open source con CI.',
    locale: 'es_ES',
    altLocale: 'en_US',
    path: '/es',
  },
} as const

const servicesSeo = {
  en: {
    title: 'Senior Backend & Real-Time Systems Engineer — Freelance Services | Daniel Silva',
    description: 'Performance and architecture audits, real-time and offline-first systems, fractional engineering, and SEO/GEO landing pages. Clear scope and visible rates.',
  },
  es: {
    title: 'Ingeniero Backend Senior y de Sistemas en Tiempo Real — Servicios freelance | Daniel Silva',
    description: 'Auditorías de rendimiento y arquitectura, sistemas en tiempo real y offline-first, ingeniería fraccional y landings SEO/GEO/AEO. Alcance claro y tarifas visibles.',
  },
} as const

const catalogSeo = {
  en: {
    title: 'Online catalog for your business — Interactive demo and pricing | Daniel Silva',
    description: 'Try a working online catalog demo with search, cart, WhatsApp orders and an admin panel. It runs in your browser (localStorage). Managed from $30 USD/month or custom from $300 USD.',
  },
  es: {
    title: 'Catálogo online para tu negocio — Demo interactiva y precios | Daniel Silva',
    description: 'Prueba una demo funcional de catálogo online con búsqueda, carrito, pedidos por WhatsApp y panel de administración. Funciona en tu navegador (localStorage). Desde $30 USD/mes o a medida desde $300 USD.',
  },
} as const

const base = seo[lang.value]
const meta = page.value === 'services'
  ? { ...base, ...servicesSeo[lang.value], social: servicesSeo[lang.value].description, path: pathForLang(lang.value, 'services') }
  : page.value === 'catalog'
    ? { ...base, ...catalogSeo[lang.value], social: catalogSeo[lang.value].description, path: pathForLang(lang.value, 'catalog') }
    : base
const canonical = SITE + meta.path
// hreflang por página: cada URL declara su par en el otro idioma (no la portada).
const altEn = SITE + pathForLang('en', page.value)
const altEs = SITE + pathForLang('es', page.value)

useHead({
  htmlAttrs: { lang: lang.value },
  title: meta.title,
  link: [
    { rel: 'canonical', href: canonical },
    { rel: 'alternate', hreflang: 'en', href: altEn },
    { rel: 'alternate', hreflang: 'es', href: altEs },
    { rel: 'alternate', hreflang: 'x-default', href: altEn },
  ],
  script: [
    {
      type: 'application/ld+json',
      key: 'page-ld',
      innerHTML: JSON.stringify(pageStructuredData(lang.value, page.value, canonical, meta.title)),
    },
  ],
  meta: [
    { name: 'description', content: meta.description },
    { property: 'og:title', content: meta.title },
    { property: 'og:description', content: meta.social },
    { property: 'og:url', content: canonical },
    { property: 'og:locale', content: meta.locale },
    { property: 'og:locale:alternate', content: meta.altLocale },
    { name: 'twitter:title', content: meta.title },
    { name: 'twitter:description', content: meta.social },
  ],
})
</script>

<template>
  <CatalogDemo v-if="page === 'catalog'" />
  <Portfolio v-else />
  <Analytics />
</template>

