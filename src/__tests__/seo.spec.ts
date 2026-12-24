import { describe, it, expect } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { createHead } from '@unhead/vue/client'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import App from '../App.vue'
import { LANG_KEY, PAGE_KEY, createLangState, createPageState, pageForPath, pathForLang, type Lang, type Page } from '../composables/useI18n'
import { faqs, pageStructuredData } from '../composables/structuredData'
import { caseStudies } from '../composables/caseStudies'
import { CATALOG_STORAGE_KEYS, catalogSeedProducts } from '../composables/catalogDemo'

const mountPage = (lang: Lang, page: Page) =>
  mount(App, {
    global: {
      plugins: [createHead()],
      provide: {
        [LANG_KEY]: createLangState(lang),
        [PAGE_KEY]: createPageState(page),
      },
    },
  })

const readSource = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8')

describe('SEO / GEO / AEO invariants', () => {
  it('uses one FAQ source for the visible block and the FAQPage JSON-LD', () => {
    expect(faqs.home.en).toHaveLength(5)
    expect(faqs.home.es).toHaveLength(5)
    expect(faqs.services.en).toHaveLength(8)
    expect(faqs.services.es).toHaveLength(8)
    expect(faqs.catalog.en).toHaveLength(5)
    expect(faqs.catalog.es).toHaveLength(5)

    for (const page of ['home', 'services', 'catalog'] as const) {
      for (const lang of ['en', 'es'] as const) {
        const graph = pageStructuredData(lang, page, 'https://www.danielsilvarojas.dev/', 'test')['@graph']
        const faq = graph.find(node => node['@type'] === 'FAQPage') as { mainEntity: { name: string }[] }
        expect(faq.mainEntity.map(q => q.name)).toEqual(faqs[page][lang].map(([q]) => q))
        expect(faq.mainEntity).toHaveLength(page === 'services' ? 8 : 5)
      }
    }
  })

  it('renders H1 with role + proposition on services and visible FAQ on both pages', () => {
    const enServices = mountPage('en', 'services')
    expect(enServices.find('h1').text()).toContain('Senior Backend & Real-Time Systems Engineer')
    expect(enServices.find('h1').text()).toContain('Software that keeps running')
    expect(enServices.findAll('.faq__item')).toHaveLength(8)
    expect(enServices.text()).toContain(faqs.services.en[0]![0])

    const esServices = mountPage('es', 'services')
    expect(esServices.find('h1').text()).toContain('Ingeniero Senior Backend y de Sistemas en Tiempo Real')
    expect(esServices.findAll('.faq__item')).toHaveLength(8)
    expect(esServices.text()).toContain(faqs.services.es[0]![0])

    const enHome = mountPage('en', 'home')
    expect(enHome.findAll('.faq__item')).toHaveLength(5)
    expect(enHome.find('#about').exists()).toBe(true)
    expect(enHome.find('img.hero__avatar').attributes('alt')).toBe('Daniel Silva, software engineer')
    expect(enHome.text()).not.toContain('ingeniero de software')

    const esHome = mountPage('es', 'home')
    expect(esHome.find('img.hero__avatar').attributes('alt')).toBe('Daniel Silva, ingeniero de software')
  })

  it('keeps SSR proof figures frozen without count-up reset', () => {
    const home = mountPage('en', 'home')
    expect(home.findAll('.hero__proof-value').map(el => el.text())).toEqual(['5+', '4', '3K+', '100%'])
    const src = readSource('../components/Portfolio.vue')
    expect(src).not.toContain('animateStats')
    expect(src).not.toContain('data-stats')
  })

  it('orders services audit-first and highlights the custom system explicitly', () => {
    const services = mountPage('en', 'services')
    const cards = services.findAll('.svc-card')
    expect(cards).toHaveLength(4)
    expect(cards[0]!.find('.svc-card__name').text()).toBe('Performance & architecture audit')
    expect(cards[1]!.classes()).toContain('svc-card--featured')
    expect(cards[3]!.find('.svc-card__name').text()).toBe('Landing page and SEO, GEO & AEO')
    const src = readSource('../composables/useI18n.ts')
    expect((src.match(/featured: true/g) ?? []).length).toBe(2)
  })

  it('ships technical video captions distinct from alt text in all 11 cases', () => {
    expect(caseStudies).toHaveLength(11)
    for (const c of caseStudies) {
      expect(c.media.caption.en.trim().length).toBeGreaterThan(20)
      expect(c.media.caption.es.trim().length).toBeGreaterThan(20)
      expect(c.media.caption.en).not.toBe(c.media.alt.en)
      expect(c.media.caption.es).not.toBe(c.media.alt.es)
    }
  })

  it('fixes the thesis repository spelling and entity sameAs/alumniOf', () => {
    for (const rel of ['../components/Portfolio.vue', '../composables/projectDetails.ts', '../composables/caseStudies.ts', '../../index.html', '../../README.md']) {
      expect(readSource(rel)).not.toMatch(/System_Stabilitation/)
    }
    for (const rel of ['../components/Portfolio.vue', '../composables/projectDetails.ts', '../composables/caseStudies.ts', '../../index.html']) {
      expect(readSource(rel)).toContain('System_Stabilization_Interpolation')
    }
    const html = readSource('../../index.html')
    expect(html).toContain('https://stackoverflow.com/users/18373780/laito')
    expect(html).not.toMatch(/"alumniOf": \[\s*\{\s*"@type": "Organization", "name": "Ea2technology"/)
  })

  it('keeps robots open to AI search bots and llms.txt current', () => {
    const robots = readSource('../../public/robots.txt')
    for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'GPTBot']) expect(robots).toContain(bot)
    expect(robots).toContain('Sitemap: https://www.danielsilvarojas.dev/sitemap.xml')
    const llms = readSource('../../public/llms.txt')
    expect(llms).toContain('Last updated: 2026-12-18')
    expect(llms).toContain('275 verified reviews as of December 2026')
    expect(llms).toContain('DropAudio Reel Studio')
    expect(llms).toContain('es/catalogo-online')
  })
})

describe('Online catalog demo (/online-catalog, /es/catalogo-online)', () => {
  it('maps both localized routes to the catalog page', () => {
    expect(pageForPath('/online-catalog')).toBe('catalog')
    expect(pageForPath('/es/catalogo-online')).toBe('catalog')
    expect(pathForLang('en', 'catalog')).toBe('/online-catalog')
    expect(pathForLang('es', 'catalog')).toBe('/es/catalogo-online')
  })

  it('renders the SSR catalog, pricing and FAQ in both languages', () => {
    const es = mountPage('es', 'catalog')
    expect(es.find('h1').text()).toContain('catálogo online')
    expect(es.findAll('[data-testid="catalog-product"]')).toHaveLength(catalogSeedProducts.length)
    expect(es.text()).toContain('$30')
    expect(es.text()).toContain('$300')
    expect(es.findAll('.faq__item')).toHaveLength(5)
    expect(es.text()).toContain(faqs.catalog.es[0]![0])

    const en = mountPage('en', 'catalog')
    expect(en.find('h1').text()).toContain('online catalog')
    expect(en.findAll('[data-testid="catalog-product"]')).toHaveLength(catalogSeedProducts.length)
    expect(en.findAll('.faq__item')).toHaveLength(5)
    expect(en.text()).toContain(faqs.catalog.en[0]![0])
  })

  it('persists cart, orders and admin edits in localStorage', async () => {
    localStorage.clear()
    const wrapper = mountPage('en', 'catalog')
    await nextTick()

    expect(wrapper.findAll('[data-testid="catalog-product"]')).toHaveLength(catalogSeedProducts.length)

    await wrapper.find('[data-testid="add-to-cart"]').trigger('click')
    await nextTick()
    expect(wrapper.find('[data-testid="cart-drawer"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="cart-total"]').text()).toBe('$13')
    await nextTick()
    expect(JSON.parse(localStorage.getItem(CATALOG_STORAGE_KEYS.cart) ?? '{}')).toMatchObject({ 'edx-pro-x': 1 })

    await wrapper.find('[data-testid="confirm-order"]').trigger('click')
    await nextTick()
    expect(wrapper.find('[data-testid="order-sent"]').exists()).toBe(true)
    await nextTick()
    const storedOrders = JSON.parse(localStorage.getItem(CATALOG_STORAGE_KEYS.orders) ?? '[]') as { id: string }[]
    expect(storedOrders).toHaveLength(1)
    expect(storedOrders[0]!.id).toBe('DEMO-001')

    await wrapper.find('[data-testid="admin-tab"]').trigger('click')
    await nextTick()
    expect(wrapper.findAll('[data-testid="admin-order"]')).toHaveLength(1)
    expect(wrapper.findAll('[data-testid="admin-row"]')).toHaveLength(catalogSeedProducts.length)

    const priceInput = wrapper.find('.num-input')
    await priceInput.setValue('20')
    await priceInput.trigger('change')
    await nextTick()
    const storedProducts = JSON.parse(localStorage.getItem(CATALOG_STORAGE_KEYS.products) ?? '[]') as { id: string; priceUsd: number; stock: number }[]
    expect(storedProducts[0]!.priceUsd).toBe(20)
    expect(storedProducts[0]!.stock).toBe(11) // 12 - 1 unit sold in the demo order

    await wrapper.find('[data-testid="reset-demo"]').trigger('click')
    await nextTick()
    expect(wrapper.findAll('[data-testid="admin-order"]')).toHaveLength(0)
    wrapper.unmount()
  })
})
