<script setup lang="ts">
/* Landing / demo de catálogo online. Todo el estado de la demo (productos,
   carrito y pedidos) vive en localStorage: no hay backend ni envíos de datos.
   El HTML prerenderizado muestra el catálogo semilla; al hidratar, se lee y
   aplica lo guardado en el navegador. */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n, pathForLang, type Lang } from '../composables/useI18n'
import { faqs } from '../composables/structuredData'
import {
    CATALOG_CATEGORY_ORDER,
    CATALOG_STORAGE_KEYS,
    catalogCopy,
    catalogSeedProducts,
    type CatalogCategory,
    type CatalogOrder,
    type CatalogProduct,
} from '../composables/catalogDemo'

const { lang } = useI18n()
const copy = computed(() => catalogCopy[lang.value])
const otherLang = computed<Lang>(() => (lang.value === 'es' ? 'en' : 'es'))
const homeHref = computed(() => pathForLang(lang.value, 'home'))
const servicesHref = computed(() => pathForLang(lang.value, 'services'))
const otherLangHref = computed(() => pathForLang(otherLang.value, 'catalog'))
const faqItems = computed(() => faqs.catalog[lang.value])
const year = new Date().getFullYear()

const emailAddress = 'dsrglrm@gmail.com'
const whatsappBase = 'https://wa.me/584142317561?text='
const bookingUrl = 'https://cal.com/daniel-silva-wqsesy/30min'
const wa = (text: string) => `${whatsappBase}${encodeURIComponent(text)}`

const whatsappLead = computed(() => wa(lang.value === 'es'
    ? 'Hola Daniel, vi la demo de catálogo online y quiero un catálogo para mi negocio.'
    : 'Hi Daniel, I saw the online catalog demo and I want a catalog for my business.'))

const planLink = (featured: boolean) => wa(lang.value === 'es'
    ? (featured
        ? 'Hola Daniel, quiero un catálogo online a medida (desde $300 USD).'
        : 'Hola Daniel, quiero el plan mensual de catálogo online ($30 USD/mes).')
    : (featured
        ? 'Hi Daniel, I want a custom online catalog (from $300 USD).'
        : 'Hi Daniel, I want the monthly online catalog plan ($30 USD/month).'))

const seedClone = (): CatalogProduct[] => catalogSeedProducts.map(p => ({
    ...p,
    badge: { ...p.badge },
    summary: { ...p.summary },
    specs: { ...p.specs },
}))

const products = ref<CatalogProduct[]>(seedClone())
const cart = ref<Record<string, number>>({})
const orders = ref<CatalogOrder[]>([])
const view = ref<'store' | 'admin'>('store')
const activeCategory = ref<CatalogCategory | 'all'>('all')
const search = ref('')
const cartOpen = ref(false)
const orderSent = ref(false)
const formError = ref('')
const newProduct = ref({
    name: '',
    category: 'iem' as CatalogCategory,
    price: '',
    stock: '',
    image: '',
})
let hydrated = false

const storageAvailable = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'

const sanitizeProducts = (raw: unknown): CatalogProduct[] | null => {
    if (!Array.isArray(raw)) return null
    const out: CatalogProduct[] = []
    for (const item of raw) {
        if (!item || typeof item !== 'object') continue
        const p = item as Partial<CatalogProduct>
        if (typeof p.id !== 'string' || typeof p.name !== 'string') continue
        if (!CATALOG_CATEGORY_ORDER.includes(p.category as CatalogCategory)) continue
        const price = Number(p.priceUsd)
        const stock = Number(p.stock)
        out.push({
            id: p.id,
            name: p.name.slice(0, 80),
            category: p.category as CatalogCategory,
            priceUsd: Number.isFinite(price) && price >= 0 ? Math.round(price * 100) / 100 : 0,
            stock: Number.isFinite(stock) && stock >= 0 ? Math.floor(stock) : 0,
            badge: { es: p.badge?.es ?? '', en: p.badge?.en ?? '' },
            summary: { es: p.summary?.es ?? '', en: p.summary?.en ?? '' },
            specs: { es: p.specs?.es ?? '', en: p.specs?.en ?? '' },
            image: typeof p.image === 'string' && p.image ? p.image : '/demo-catalog/placeholder.svg',
            active: p.active !== false,
        })
    }
    return out.length ? out : null
}

const sanitizeCart = (raw: unknown): Record<string, number> => {
    if (!raw || typeof raw !== 'object') return {}
    const out: Record<string, number> = {}
    for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
        const qty = Math.floor(Number(value))
        if (Number.isFinite(qty) && qty > 0) out[id] = Math.min(qty, 99)
    }
    return out
}

const sanitizeOrders = (raw: unknown): CatalogOrder[] => {
    if (!Array.isArray(raw)) return []
    const out: CatalogOrder[] = []
    for (const item of raw) {
        if (!item || typeof item !== 'object') continue
        const o = item as Partial<CatalogOrder>
        if (typeof o.id !== 'string' || !Array.isArray(o.items)) continue
        const items = o.items
            .filter(i => i && typeof i.productId === 'string' && typeof i.name === 'string')
            .map(i => ({
                productId: i.productId,
                name: i.name.slice(0, 80),
                qty: Math.max(1, Math.floor(Number(i.qty) || 1)),
                priceUsd: Math.max(0, Number(i.priceUsd) || 0),
            }))
        out.push({
            id: o.id,
            at: typeof o.at === 'string' ? o.at : new Date().toISOString(),
            items,
            totalUsd: Math.max(0, Number(o.totalUsd) || 0),
        })
    }
    return out.slice(0, 50)
}

const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && cartOpen.value) cartOpen.value = false
}

onMounted(() => {
    window.addEventListener('keydown', onKeydown)
    if (storageAvailable()) {
        try {
            const storedProducts = sanitizeProducts(JSON.parse(localStorage.getItem(CATALOG_STORAGE_KEYS.products) ?? 'null'))
            if (storedProducts) products.value = storedProducts
            cart.value = sanitizeCart(JSON.parse(localStorage.getItem(CATALOG_STORAGE_KEYS.cart) ?? 'null'))
            orders.value = sanitizeOrders(JSON.parse(localStorage.getItem(CATALOG_STORAGE_KEYS.orders) ?? 'null'))
        } catch { /* almacenamiento corrupto o no disponible: se queda la semilla */ }
    }
    hydrated = true
})

const persist = () => {
    if (!hydrated || !storageAvailable()) return
    try {
        localStorage.setItem(CATALOG_STORAGE_KEYS.products, JSON.stringify(products.value))
        localStorage.setItem(CATALOG_STORAGE_KEYS.cart, JSON.stringify(cart.value))
        localStorage.setItem(CATALOG_STORAGE_KEYS.orders, JSON.stringify(orders.value))
    } catch { /* modo privado o cuota: la demo sigue funcionando en memoria */ }
}
watch([products, cart, orders], persist, { deep: true })

onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

const categories = computed(() => CATALOG_CATEGORY_ORDER.map(id => ({ id, label: copy.value.demo.categories[id] })))
const visibleProducts = computed(() => products.value.filter(p => p.active))
const filteredProducts = computed(() => {
    const q = search.value.trim().toLowerCase()
    return visibleProducts.value.filter(p => {
        if (activeCategory.value !== 'all' && p.category !== activeCategory.value) return false
        if (!q) return true
        return [p.name, p.summary[lang.value], p.specs[lang.value], p.badge[lang.value]].join(' ').toLowerCase().includes(q)
    })
})

const cartItems = computed(() => {
    const out: { product: CatalogProduct; qty: number; total: number }[] = []
    for (const [id, qty] of Object.entries(cart.value)) {
        const product = products.value.find(p => p.id === id && p.active)
        if (product && qty > 0) out.push({ product, qty, total: Math.round(product.priceUsd * qty * 100) / 100 })
    }
    return out
})
const cartCount = computed(() => cartItems.value.reduce((sum, line) => sum + line.qty, 0))
const cartTotal = computed(() => cartItems.value.reduce((sum, line) => sum + line.total, 0))
const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`
const inCart = (id: string) => cart.value[id] ?? 0

const addToCart = (p: CatalogProduct) => {
    if (p.stock <= 0) return
    const current = cart.value[p.id] ?? 0
    if (current >= p.stock) return
    cart.value = { ...cart.value, [p.id]: current + 1 }
    orderSent.value = false
    cartOpen.value = true
}

const setQty = (id: string, qty: number) => {
    const p = products.value.find(x => x.id === id)
    const max = p ? Math.max(1, p.stock) : 99
    cart.value = { ...cart.value, [id]: Math.max(1, Math.min(max, Math.floor(qty))) }
}

const removeLine = (id: string) => {
    const next = { ...cart.value }
    delete next[id]
    cart.value = next
}

const clearCart = () => { cart.value = {}; orderSent.value = false }

const confirmOrder = () => {
    if (!cartItems.value.length) return
    const order: CatalogOrder = {
        id: `DEMO-${String(orders.value.length + 1).padStart(3, '0')}`,
        at: new Date().toISOString(),
        items: cartItems.value.map(line => ({
            productId: line.product.id,
            name: line.product.name,
            qty: line.qty,
            priceUsd: line.product.priceUsd,
        })),
        totalUsd: cartTotal.value,
    }
    const sold = new Map(order.items.map(i => [i.productId, i.qty]))
    products.value = products.value.map(p => (sold.has(p.id) ? { ...p, stock: Math.max(0, p.stock - (sold.get(p.id) ?? 0)) } : p))
    orders.value = [order, ...orders.value]
    cart.value = {}
    orderSent.value = true
    cartOpen.value = false
}

const orderWhatsApp = computed(() => {
    const lines = cartItems.value.map(line => `${line.qty}× ${line.product.name} (${money(line.total)})`).join(', ')
    return wa(lang.value === 'es'
        ? `Hola Daniel, vengo de la demo de catálogo online. Quiero un catálogo así. Pedido de ejemplo: ${lines}. Total: ${money(cartTotal.value)}.`
        : `Hi Daniel, I came from the online catalog demo. I want a catalog like this. Sample order: ${lines}. Total: ${money(cartTotal.value)}.`)
})

const updateNumber = (p: CatalogProduct, field: 'priceUsd' | 'stock', e: Event) => {
    const value = Number((e.target as HTMLInputElement).value)
    if (!Number.isFinite(value) || value < 0) return
    if (field === 'stock') p.stock = Math.floor(value)
    else p.priceUsd = Math.round(value * 100) / 100
}

const toggleActive = (p: CatalogProduct) => {
    p.active = !p.active
    if (!p.active && cart.value[p.id]) {
        const next = { ...cart.value }
        delete next[p.id]
        cart.value = next
    }
}

const removeProduct = (p: CatalogProduct) => {
    products.value = products.value.filter(x => x.id !== p.id)
    if (cart.value[p.id]) removeLine(p.id)
}

const addProduct = () => {
    const name = newProduct.value.name.trim()
    const price = Number(newProduct.value.price)
    const stock = Number(newProduct.value.stock)
    if (!name || !Number.isFinite(price) || price <= 0) {
        formError.value = copy.value.demo.addProductError
        return
    }
    const product: CatalogProduct = {
        id: `custom-${Date.now().toString(36)}`,
        name: name.slice(0, 80),
        category: newProduct.value.category,
        priceUsd: Math.round(price * 100) / 100,
        stock: Number.isFinite(stock) && stock >= 0 ? Math.floor(stock) : 0,
        badge: { es: 'Nuevo', en: 'New' },
        summary: { es: '', en: '' },
        specs: { es: '', en: '' },
        image: newProduct.value.image.trim() || '/demo-catalog/placeholder.svg',
        active: true,
    }
    products.value = [...products.value, product]
    newProduct.value = { name: '', category: 'iem', price: '', stock: '', image: '' }
    formError.value = ''
}

const resetDemo = () => {
    products.value = seedClone()
    cart.value = {}
    orders.value = []
    activeCategory.value = 'all'
    search.value = ''
    orderSent.value = false
    formError.value = ''
    newProduct.value = { name: '', category: 'iem', price: '', stock: '', image: '' }
    if (storageAvailable()) {
        try {
            localStorage.removeItem(CATALOG_STORAGE_KEYS.products)
            localStorage.removeItem(CATALOG_STORAGE_KEYS.cart)
            localStorage.removeItem(CATALOG_STORAGE_KEYS.orders)
        } catch { /* noop */ }
    }
}

const formatDate = (iso: string) => {
    try {
        return new Date(iso).toLocaleString(lang.value === 'es' ? 'es-VE' : 'en-US', {
            day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
        })
    } catch { return iso }
}
</script>

<template>
  <div class="catalog-page">
    <div class="catalog-bg" aria-hidden="true"></div>

    <header class="topbar">
      <a :href="homeHref" class="topbar__brand">Daniel Silva<span>.</span></a>
      <nav class="topbar__nav" :aria-label="copy.nav.label">
        <a :href="homeHref">{{ copy.nav.profile }}</a>
        <a :href="servicesHref">{{ copy.nav.services }}</a>
        <a class="topbar__lang" :href="otherLangHref" :hreflang="otherLang" :aria-label="copy.nav.switchLang">
          <i class="fa-solid fa-globe" aria-hidden="true"></i> {{ lang === 'es' ? 'EN' : 'ES' }}
        </a>
      </nav>
    </header>

    <section class="hero" aria-labelledby="catalog-title">
      <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span>{{ copy.hero.badge }}</p>
      <h1 id="catalog-title">{{ copy.hero.title }}</h1>
      <p class="hero__lead">{{ copy.hero.lead }}</p>
      <div class="hero__actions">
        <a href="#demo" class="btn btn--gradient"><i class="fa-solid fa-play" aria-hidden="true"></i> {{ copy.hero.ctaDemo }}</a>
        <a href="#pricing" class="btn btn--outline"><i class="fa-solid fa-tag" aria-hidden="true"></i> {{ copy.hero.ctaPricing }}</a>
      </div>
      <p class="hero__note">{{ copy.hero.note }}</p>
    </section>

    <main>
      <!-- DEMO -->
      <section id="demo" class="section" aria-labelledby="demo-title">
        <div class="section-header">
          <h2 id="demo-title">{{ copy.demo.title }}</h2>
          <p class="section-subtitle">{{ copy.demo.subtitle }}</p>
          <div class="header-decoration" aria-hidden="true"></div>
        </div>

        <div class="demo-shell">
          <div class="demo-bar">
            <span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="demo-bar__file">catalogo-demo.local/{{ view }}</span>
            <div class="demo-tabs" role="tablist" :aria-label="copy.demo.title">
              <button
                type="button" role="tab" data-testid="store-tab"
                :aria-selected="view === 'store'" :class="{ 'is-active': view === 'store' }"
                @click="view = 'store'"
              >{{ copy.demo.tabStore }}</button>
              <button
                type="button" role="tab" data-testid="admin-tab"
                :aria-selected="view === 'admin'" :class="{ 'is-active': view === 'admin' }"
                @click="view = 'admin'; cartOpen = false"
              >{{ copy.demo.tabAdmin }}</button>
            </div>
            <button type="button" class="cart-btn" data-testid="open-cart" :aria-label="copy.demo.cartOpen" @click="cartOpen = true">
              <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
              <span>{{ cartCount }}</span>
            </button>
          </div>

          <p class="demo-notice"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> {{ copy.demo.localNotice }}</p>

          <!-- TIENDA -->
          <template v-if="view === 'store'">
            <p v-if="orderSent" class="order-sent" role="status" data-testid="order-sent">
              <i class="fa-solid fa-circle-check" aria-hidden="true"></i> {{ copy.demo.orderSent }}
            </p>

            <div class="toolbar">
              <div class="search">
                <label for="catalog-search" class="sr-only">{{ copy.demo.searchLabel }}</label>
                <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                <input id="catalog-search" v-model="search" type="search" :placeholder="copy.demo.searchPlaceholder" />
              </div>
              <div class="chips" role="group" :aria-label="copy.demo.categoriesLabel">
                <button type="button" class="chip" :class="{ 'is-active': activeCategory === 'all' }" @click="activeCategory = 'all'">
                  {{ copy.demo.categories.all }}
                </button>
                <button
                  v-for="c in categories" :key="c.id" type="button" class="chip"
                  :class="{ 'is-active': activeCategory === c.id }" @click="activeCategory = c.id"
                >{{ c.label }}</button>
              </div>
            </div>

            <p class="result-count" aria-live="polite">{{ filteredProducts.length }} {{ copy.demo.resultsLabel }}</p>

            <p v-if="!filteredProducts.length" class="empty-state">
              {{ visibleProducts.length ? copy.demo.emptyFilters : copy.demo.emptyCatalog }}
            </p>

            <div v-else class="products-grid">
              <article v-for="p in filteredProducts" :key="p.id" class="product-card" data-testid="catalog-product">
                <div class="product-card__media">
                  <img :src="p.image" :alt="p.name" loading="lazy" width="400" height="300" />
                  <span v-if="p.badge[lang]" class="product-card__badge">{{ p.badge[lang] }}</span>
                </div>
                <div class="product-card__body">
                  <h3>{{ p.name }}</h3>
                  <p v-if="p.summary[lang]" class="product-card__summary">{{ p.summary[lang] }}</p>
                  <p v-if="p.specs[lang]" class="product-card__specs">{{ p.specs[lang] }}</p>
                  <div class="product-card__meta">
                    <span class="price">{{ money(p.priceUsd) }}</span>
                    <span class="stock" :class="{ 'stock--out': p.stock <= 0 }">
                      {{ p.stock > 0 ? `${copy.demo.stockLeft} ${p.stock}` : copy.demo.outOfStock }}
                    </span>
                  </div>
                  <button
                    type="button" class="btn product-card__add" data-testid="add-to-cart"
                    :class="p.stock > 0 && inCart(p.id) < p.stock ? 'btn--gradient' : 'btn--outline'"
                    :disabled="p.stock <= 0 || inCart(p.id) >= p.stock"
                    @click="addToCart(p)"
                  >
                    <i class="fa-solid fa-plus" aria-hidden="true"></i>
                    {{ p.stock <= 0 ? copy.demo.outOfStock : inCart(p.id) ? `${copy.demo.inCart} ${inCart(p.id)} ${copy.demo.units}` : copy.demo.add }}
                  </button>
                </div>
              </article>
            </div>
          </template>

          <!-- PANEL ADMIN -->
          <template v-else>
            <div class="admin">
              <div class="admin__head">
                <div>
                  <h3>{{ copy.demo.adminTitle }}</h3>
                  <p>{{ copy.demo.adminDesc }}</p>
                </div>
                <button type="button" class="btn btn--outline btn--sm" data-testid="reset-demo" :title="copy.demo.resetHint" @click="resetDemo">
                  <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> {{ copy.demo.reset }}
                </button>
              </div>

              <div class="table-wrap">
                <table class="admin-table">
                  <thead>
                    <tr>
                      <th scope="col">{{ copy.demo.colName }}</th>
                      <th scope="col">{{ copy.demo.colCategory }}</th>
                      <th scope="col">{{ copy.demo.colPrice }}</th>
                      <th scope="col">{{ copy.demo.colStock }}</th>
                      <th scope="col">{{ copy.demo.colVisible }}</th>
                      <th scope="col">{{ copy.demo.colActions }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="p in products" :key="p.id" data-testid="admin-row">
                      <td><strong>{{ p.name }}</strong></td>
                      <td>{{ copy.demo.categories[p.category] }}</td>
                      <td>
                        <input
                          class="num-input" type="number" min="0" step="1" :value="p.priceUsd"
                          :aria-label="`${copy.demo.colPrice}: ${p.name}`"
                          @change="updateNumber(p, 'priceUsd', $event)"
                        />
                      </td>
                      <td>
                        <input
                          class="num-input" type="number" min="0" step="1" :value="p.stock"
                          :aria-label="`${copy.demo.colStock}: ${p.name}`"
                          @change="updateNumber(p, 'stock', $event)"
                        />
                      </td>
                      <td>
                        <button type="button" class="pill" :class="{ 'pill--on': p.active }" :aria-pressed="p.active" @click="toggleActive(p)">
                          {{ p.active ? copy.demo.visible : copy.demo.hidden }}
                        </button>
                      </td>
                      <td>
                        <button type="button" class="link-danger" @click="removeProduct(p)">{{ copy.demo.removeProduct }}</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <form class="admin-add" @submit.prevent="addProduct">
                <h4>{{ copy.demo.newProductTitle }}</h4>
                <div class="admin-add__grid">
                  <label class="field admin-add__wide">
                    <span>{{ copy.demo.newName }}</span>
                    <input v-model="newProduct.name" type="text" maxlength="80" :placeholder="copy.demo.newName" />
                  </label>
                  <label class="field">
                    <span>{{ copy.demo.newCategory }}</span>
                    <select v-model="newProduct.category">
                      <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.label }}</option>
                    </select>
                  </label>
                  <label class="field">
                    <span>{{ copy.demo.newPrice }}</span>
                    <input v-model="newProduct.price" type="number" min="0" step="1" placeholder="0" />
                  </label>
                  <label class="field">
                    <span>{{ copy.demo.newStock }}</span>
                    <input v-model="newProduct.stock" type="number" min="0" step="1" placeholder="0" />
                  </label>
                  <label class="field admin-add__wide">
                    <span>{{ copy.demo.newImage }}</span>
                    <input v-model="newProduct.image" type="url" placeholder="/demo-catalog/placeholder.svg" />
                  </label>
                </div>
                <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
                <button type="submit" class="btn btn--gradient btn--sm" data-testid="add-product">
                  <i class="fa-solid fa-plus" aria-hidden="true"></i> {{ copy.demo.addProduct }}
                </button>
              </form>

              <div class="admin-orders">
                <h4>{{ copy.demo.ordersTitle }}</h4>
                <p v-if="!orders.length" class="empty-state">{{ copy.demo.ordersEmpty }}</p>
                <ul v-else class="orders">
                  <li v-for="o in orders" :key="o.id" class="order" data-testid="admin-order">
                    <div class="order__head">
                      <strong>{{ copy.demo.orderLabel }} {{ o.id }}</strong>
                      <span>{{ formatDate(o.at) }}</span>
                    </div>
                    <p class="order__items">{{ o.items.map(i => `${i.qty}× ${i.name}`).join(' · ') }}</p>
                    <strong class="order__total">{{ money(o.totalUsd) }}</strong>
                  </li>
                </ul>
              </div>
            </div>
          </template>
        </div>
      </section>

      <!-- QUÉ INCLUYE -->
      <section id="how" class="section" aria-labelledby="how-title">
        <div class="section-header">
          <p class="section-eyebrow">{{ copy.how.eyebrow }}</p>
          <h2 id="how-title">{{ copy.how.title }}</h2>
          <p class="section-subtitle">{{ copy.how.subtitle }}</p>
          <div class="header-decoration" aria-hidden="true"></div>
        </div>
        <div class="features-grid">
          <article v-for="f in copy.how.items" :key="f.title" class="feature-card">
            <span class="feature-card__ic" aria-hidden="true"><i :class="f.icon"></i></span>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </article>
        </div>
      </section>

      <!-- PRECIOS -->
      <section id="pricing" class="section" aria-labelledby="pricing-title">
        <div class="section-header">
          <p class="section-eyebrow">{{ copy.pricing.eyebrow }}</p>
          <h2 id="pricing-title">{{ copy.pricing.title }}</h2>
          <p class="section-subtitle">{{ copy.pricing.subtitle }}</p>
          <div class="header-decoration" aria-hidden="true"></div>
        </div>
        <div class="plans">
          <article
            v-for="pl in copy.pricing.plans" :key="pl.name"
            class="plan-card" :class="{ 'plan-card--featured': pl.featured }"
          >
            <h3>{{ pl.name }}</h3>
            <p class="plan-card__price"><strong>{{ pl.price }}</strong> <span>{{ pl.period }}</span></p>
            <p class="plan-card__desc">{{ pl.desc }}</p>
            <ul class="plan-card__features">
              <li v-for="feat in pl.features" :key="feat">
                <i class="fa-solid fa-check" aria-hidden="true"></i><span>{{ feat }}</span>
              </li>
            </ul>
            <a
              :href="planLink(pl.featured)" target="_blank" rel="noopener noreferrer"
              class="btn" :class="pl.featured ? 'btn--gradient' : 'btn--outline'"
              data-track="catalog_plan_click"
            >
              <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> {{ pl.cta }}
            </a>
          </article>
        </div>
        <p class="pricing-note">{{ copy.pricing.note }}</p>
      </section>

      <!-- FAQ -->
      <section id="faq" class="section" aria-labelledby="faq-title">
        <div class="section-header">
          <h2 id="faq-title">{{ copy.faq.title }}</h2>
          <p class="section-subtitle">{{ copy.faq.subtitle }}</p>
          <div class="header-decoration" aria-hidden="true"></div>
        </div>
        <div class="faq__list">
          <article v-for="qa in faqItems" :key="qa[0]" class="faq__item">
            <h3 class="faq__q">{{ qa[0] }}</h3>
            <p class="faq__a">{{ qa[1] }}</p>
          </article>
        </div>
      </section>

      <!-- CONTACTO -->
      <section id="contact" class="section contact" aria-labelledby="contact-title">
        <div class="contact-card">
          <p class="section-eyebrow">{{ copy.contact.eyebrow }}</p>
          <h2 id="contact-title">{{ copy.contact.title }}</h2>
          <p class="contact-card__lead">{{ copy.contact.subtitle }}</p>
          <div class="contact-card__actions">
            <a :href="whatsappLead" class="btn btn--gradient" target="_blank" rel="noopener noreferrer" data-track="catalog_lead_whatsapp">
              <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> {{ copy.contact.whatsapp }}
            </a>
            <a :href="bookingUrl" class="btn btn--outline" target="_blank" rel="noopener noreferrer" data-track="book_call">
              <i class="fa-regular fa-calendar" aria-hidden="true"></i> {{ copy.contact.booking }}
            </a>
            <a :href="`mailto:${emailAddress}?subject=${encodeURIComponent(copy.hero.title)}`" class="btn btn--outline">
              <i class="fa-regular fa-envelope" aria-hidden="true"></i> {{ copy.contact.email }}
            </a>
          </div>
          <p class="contact-card__more">
            <a :href="servicesHref">{{ copy.contact.services }} →</a>
          </p>
        </div>
      </section>
    </main>

    <footer class="page-footer">
      <p>© {{ year }} · {{ copy.footer.made }}</p>
      <p>
        <a :href="homeHref">{{ copy.footer.profile }}</a> ·
        <a :href="servicesHref">{{ copy.footer.services }}</a>
      </p>
    </footer>

    <!-- CARRITO (drawer) -->
    <div v-if="cartOpen" class="cart-overlay" @click.self="cartOpen = false">
      <aside class="cart" role="dialog" aria-modal="true" :aria-label="copy.demo.cartTitle" data-testid="cart-drawer">
        <header class="cart__head">
          <h3><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> {{ copy.demo.cartTitle }} <span v-if="cartCount">({{ cartCount }})</span></h3>
          <button type="button" class="icon-btn" :aria-label="copy.demo.close" @click="cartOpen = false">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </header>

        <p v-if="!cartItems.length" class="empty-state">{{ copy.demo.cartEmpty }}</p>

        <template v-else>
          <ul class="cart__lines">
            <li v-for="line in cartItems" :key="line.product.id" class="cart-line">
              <img :src="line.product.image" :alt="line.product.name" width="56" height="42" />
              <div class="cart-line__info">
                <strong>{{ line.product.name }}</strong>
                <span class="cart-line__unit">{{ money(line.product.priceUsd) }} / {{ copy.demo.units }}</span>
                <div class="qty">
                  <button type="button" :aria-label="`− ${line.product.name}`" :disabled="line.qty <= 1" @click="setQty(line.product.id, line.qty - 1)">−</button>
                  <span>{{ line.qty }}</span>
                  <button type="button" :aria-label="`+ ${line.product.name}`" :disabled="line.qty >= line.product.stock" @click="setQty(line.product.id, line.qty + 1)">+</button>
                </div>
              </div>
              <div class="cart-line__side">
                <strong>{{ money(line.total) }}</strong>
                <button type="button" class="link-danger" @click="removeLine(line.product.id)">{{ copy.demo.remove }}</button>
              </div>
            </li>
          </ul>

          <div class="cart__foot">
            <div class="cart__total">
              <span>{{ copy.demo.total }}</span>
              <strong data-testid="cart-total">{{ money(cartTotal) }}</strong>
            </div>
            <button type="button" class="btn btn--gradient" data-testid="confirm-order" @click="confirmOrder">
              <i class="fa-solid fa-circle-check" aria-hidden="true"></i> {{ copy.demo.confirmOrder }}
            </button>
            <p class="cart__hint">{{ copy.demo.confirmHint }}</p>
            <a :href="orderWhatsApp" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="catalog_demo_whatsapp">
              <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> {{ copy.demo.whatsapp }}
            </a>
            <p class="cart__hint">{{ copy.demo.whatsappHint }}</p>
            <button type="button" class="link-muted" @click="clearCart">{{ copy.demo.clearCart }}</button>
          </div>
        </template>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.catalog-page {
  position: relative;
  width: min(1200px, 90vw);
  margin: 0 auto;
  padding: var(--space-4) 0 var(--space-16);
}

.catalog-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 80% 0%, rgba(var(--accent-rgb), 0.1), transparent 45%),
    radial-gradient(circle at 10% 30%, rgba(var(--wine-rgb), 0.06), transparent 40%);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* --- Topbar --- */
.topbar {
  position: sticky;
  top: var(--space-3);
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-full);
  background: var(--nav-bg);
  backdrop-filter: blur(16px);
  border: var(--card-border);
  box-shadow: var(--shadow-1);
}
.topbar__brand { font-family: var(--font-display); font-weight: 700; font-size: var(--text-lg); letter-spacing: -0.02em; }
.topbar__brand span { color: var(--color-accent); }
.topbar__nav { display: flex; align-items: center; gap: var(--space-4); font-size: var(--text-sm); color: var(--color-text-muted); }
.topbar__nav a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 var(--space-2); transition: color var(--duration-fast) ease; }
.topbar__nav a:hover { color: var(--color-accent); }
.topbar__lang { font-family: var(--font-mono); }

/* --- Botones --- */
.btn {
  display: inline-flex; justify-content: center; align-items: center; gap: var(--space-2);
  min-height: 48px; border-radius: var(--btn-radius); padding: var(--btn-pad);
  font-weight: 700; font-size: var(--text-base); letter-spacing: 0.02em;
  border: 1px solid transparent; cursor: pointer; text-align: center;
  transition: transform var(--duration-base) ease, box-shadow var(--duration-base) ease, background var(--duration-base) ease, border-color var(--duration-base) ease, color var(--duration-base) ease;
}
.btn:disabled { opacity: 0.45; cursor: not-allowed; transform: none; box-shadow: none; }
.btn--sm { min-height: 40px; padding: var(--space-2) var(--space-4); font-size: var(--text-sm); }
.btn--gradient { background: var(--grad-accent); color: var(--blue-950); box-shadow: 0 4px 20px rgba(var(--accent-rgb), 0.3); }
.btn--gradient:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 12px 35px rgba(var(--accent-rgb), 0.45); }
.btn--outline { border-color: var(--color-border-strong); color: var(--color-text); background: transparent; }
.btn--outline:hover:not(:disabled) { background: rgba(var(--text-rgb), 0.1); border-color: var(--color-text); transform: translateY(-3px); }

/* --- Hero --- */
.hero { padding: var(--space-16) 0 var(--space-12); max-width: 900px; }
.eyebrow {
  display: inline-flex; align-items: center; gap: var(--space-2);
  font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: 0.08em;
  text-transform: uppercase; color: var(--color-accent); margin-bottom: var(--space-4);
}
.eyebrow__dot { width: 8px; height: 8px; border-radius: 50%; background: var(--color-accent); box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.8); }
.hero h1 {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 5.5vw, 4rem);
  font-weight: 700; line-height: 1.05; letter-spacing: -0.035em;
  color: var(--color-text); text-wrap: balance;
}
.hero__lead { margin-top: var(--space-5, 1.25rem); max-width: 66ch; font-family: var(--font-display); font-size: var(--text-md); line-height: 1.7; color: var(--color-text-muted); }
.hero__actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-6); }
.hero__note { margin-top: var(--space-4); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); letter-spacing: 0.03em; }

/* --- Secciones --- */
.section { padding: var(--space-16) 0 var(--space-8); }
.section-header { display: flex; flex-direction: column; align-items: center; text-align: center; gap: var(--space-2); margin-bottom: var(--space-12); }
.section-eyebrow { font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: 0.1em; text-transform: uppercase; color: var(--color-accent); }
.section-header h2 { font-size: var(--text-2xl); font-weight: 700; letter-spacing: -0.02em; }
.section-subtitle { max-width: 68ch; color: var(--color-text-muted); font-size: var(--text-md); }
.header-decoration { width: 70px; height: 4px; margin-top: var(--space-2); background: var(--grad-accent); border-radius: 2px; box-shadow: 0 0 15px rgba(var(--accent-rgb), 0.5); }

/* --- Demo shell --- */
.demo-shell {
  border: var(--card-border); border-radius: var(--card-radius);
  background: var(--card-bg); box-shadow: var(--shadow-2), 0 0 80px rgba(var(--accent-rgb), 0.06);
  overflow: hidden;
}
.demo-bar {
  display: flex; align-items: center; flex-wrap: wrap; gap: var(--space-3);
  padding: var(--space-2) var(--space-4);
  background: var(--win-bar-bg); border-bottom: 1px solid var(--color-border);
  font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600);
}
.win-dots { display: inline-flex; gap: 6px; }
.win-dots i { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
.win-dots i:nth-child(1) { background: var(--win-dot-1); }
.win-dots i:nth-child(2) { background: var(--win-dot-2); }
.win-dots i:nth-child(3) { background: var(--win-dot-3); }
.demo-bar__file { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.demo-tabs { display: inline-flex; gap: var(--space-1); margin-left: auto; background: rgba(var(--bg-rgb), 0.5); border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 3px; }
.demo-tabs button {
  min-height: 36px; padding: 0 var(--space-3); border-radius: var(--radius-sm);
  font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 600; color: var(--color-text-muted);
  transition: background var(--duration-fast) ease, color var(--duration-fast) ease;
}
.demo-tabs button.is-active { background: var(--grad-accent); color: var(--blue-950); }
.cart-btn {
  display: inline-flex; align-items: center; gap: var(--space-2);
  min-height: 36px; padding: 0 var(--space-3); border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text);
}
.cart-btn:hover { border-color: var(--color-accent); color: var(--color-accent); }
.demo-notice {
  display: flex; align-items: flex-start; gap: var(--space-2);
  padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--color-border);
  font-size: var(--text-sm); color: var(--color-text-muted); background: rgba(var(--bg-rgb), 0.35);
}
.demo-notice i { color: var(--color-accent); margin-top: 0.25em; }
.order-sent {
  display: flex; align-items: center; gap: var(--space-2);
  margin: var(--space-4) var(--space-4) 0; padding: var(--space-3) var(--space-4);
  border: 1px solid rgba(var(--accent-rgb), 0.4); border-radius: var(--radius-md);
  background: rgba(var(--accent-rgb), 0.08); font-size: var(--text-sm); color: var(--color-text);
}
.order-sent i { color: var(--color-accent); }

/* --- Toolbar tienda --- */
.toolbar { display: grid; gap: var(--space-4); padding: var(--space-4) var(--space-4) 0; }
.search { position: relative; }
.search i { position: absolute; left: var(--space-4); top: 50%; transform: translateY(-50%); color: var(--color-text-muted); font-size: var(--text-sm); pointer-events: none; }
.search input {
  width: 100%; min-height: 44px; padding: var(--space-2) var(--space-4) var(--space-2) calc(var(--space-4) * 2.5);
  background: rgba(var(--bg-rgb), 0.7); border: 1px solid var(--color-border); border-radius: var(--radius-sm);
  color: var(--color-text); font-family: var(--font-mono); font-size: var(--text-sm);
}
.search input::placeholder { color: var(--ivory-600); }
.search input:focus { outline: none; border-color: var(--color-accent); box-shadow: var(--focus-ring); }
.chips { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.chip {
  min-height: 36px; padding: 0 var(--space-3); border: 1px solid var(--color-border); border-radius: var(--radius-sm);
  background: var(--chip-bg); color: var(--color-text-muted); font-family: var(--font-mono); font-size: var(--text-xs);
  transition: color var(--duration-fast) ease, border-color var(--duration-fast) ease, background var(--duration-fast) ease;
}
.chip:hover { color: var(--color-text); border-color: var(--color-border-strong); }
.chip.is-active { color: var(--blue-950); background: var(--grad-accent); border-color: transparent; font-weight: 700; }
.result-count { padding: var(--space-3) var(--space-4) 0; font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); }
.empty-state { padding: var(--space-6) var(--space-4); text-align: center; font-size: var(--text-sm); color: var(--color-text-muted); }

/* --- Grid productos --- */
.products-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 235px), 1fr));
  gap: var(--space-4); padding: var(--space-4);
}
.product-card {
  display: flex; flex-direction: column; overflow: hidden;
  border: 1px solid var(--color-border); border-radius: var(--radius-md);
  background: rgba(var(--raised-rgb), 0.55);
  transition: transform var(--duration-base) ease, border-color var(--duration-base) ease, box-shadow var(--duration-base) ease;
}
.product-card:hover { transform: translateY(-3px); border-color: var(--color-border-strong); box-shadow: var(--shadow-2); }
.product-card__media { position: relative; aspect-ratio: 4 / 3; background: var(--blue-900); overflow: hidden; }
.product-card__media img { width: 100%; height: 100%; object-fit: cover; object-position: center; }
.product-card__badge {
  position: absolute; top: var(--space-2); left: var(--space-2);
  padding: 2px var(--space-2); border-radius: var(--radius-sm);
  background: rgba(var(--bg-rgb), 0.85); border: 1px solid var(--color-border-strong);
  font-family: var(--font-mono); font-size: 0.65rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-accent);
}
.product-card__body { display: flex; flex-direction: column; gap: var(--space-2); padding: var(--space-4); flex: 1; }
.product-card__body h3 { font-size: var(--text-base); line-height: 1.25; color: var(--color-text); }
.product-card__summary { font-size: var(--text-sm); color: var(--color-text-muted); line-height: 1.5; }
.product-card__specs { font-family: var(--font-mono); font-size: 0.7rem; color: var(--ivory-600); line-height: 1.45; }
.product-card__meta { display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-2); margin-top: auto; padding-top: var(--space-2); }
.price { font-family: var(--font-display); font-size: var(--text-xl); font-weight: 700; color: var(--color-accent); font-variant-numeric: tabular-nums; }
.stock { font-family: var(--font-mono); font-size: 0.68rem; color: var(--ivory-600); text-align: right; }
.stock--out { color: var(--red-300); }
.product-card__add { width: 100%; min-height: 42px; padding: var(--space-2) var(--space-3); font-size: var(--text-sm); }

/* --- Admin --- */
.admin { display: grid; gap: var(--space-6); padding: var(--space-4); }
.admin__head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: var(--space-4); }
.admin__head h3 { font-size: var(--text-lg); margin-bottom: var(--space-1); }
.admin__head p { max-width: 68ch; font-size: var(--text-sm); color: var(--color-text-muted); }
.table-wrap { overflow-x: auto; border: 1px solid var(--color-border); border-radius: var(--radius-md); }
.admin-table { width: 100%; min-width: 680px; border-collapse: collapse; font-size: var(--text-sm); }
.admin-table th {
  padding: var(--space-3); text-align: left; white-space: nowrap;
  font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; color: var(--ivory-600);
  border-bottom: 1px solid var(--color-border); background: rgba(var(--bg-rgb), 0.5);
}
.admin-table td { padding: var(--space-2) var(--space-3); border-bottom: 1px solid var(--color-border); color: var(--color-text-muted); vertical-align: middle; }
.admin-table tr:last-child td { border-bottom: 0; }
.admin-table td strong { color: var(--color-text); font-weight: 600; }
.num-input {
  width: 88px; min-height: 36px; padding: 0 var(--space-2);
  background: rgba(var(--bg-rgb), 0.7); border: 1px solid var(--color-border); border-radius: var(--radius-sm);
  color: var(--color-text); font-family: var(--font-mono); font-size: var(--text-sm);
}
.num-input:focus { outline: none; border-color: var(--color-accent); box-shadow: var(--focus-ring); }
.pill {
  min-height: 34px; padding: 0 var(--space-3); border: 1px solid var(--color-border); border-radius: var(--radius-sm);
  font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-muted); background: transparent;
}
.pill--on { color: var(--color-accent); border-color: var(--color-border-strong); background: rgba(var(--accent-rgb), 0.08); }
.link-danger { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--red-300); padding: var(--space-1) 0; min-height: 32px; }
.link-danger:hover { text-decoration: underline; }
.link-muted { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); padding: var(--space-1) 0; }
.link-muted:hover { color: var(--color-text); text-decoration: underline; }

.admin-add { border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: var(--space-4); display: grid; gap: var(--space-4); background: rgba(var(--bg-rgb), 0.35); }
.admin-add h4, .admin-orders h4 { font-size: var(--text-base); color: var(--color-text); }
.admin-add__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr)); gap: var(--space-3); }
.admin-add__wide { grid-column: 1 / -1; }
.field { display: grid; gap: var(--space-1); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); }
.field input, .field select {
  width: 100%; min-height: 42px; padding: 0 var(--space-3);
  background: rgba(var(--bg-rgb), 0.7); border: 1px solid var(--color-border); border-radius: var(--radius-sm);
  color: var(--color-text); font-family: var(--font-mono); font-size: var(--text-sm);
}
.field input:focus, .field select:focus { outline: none; border-color: var(--color-accent); box-shadow: var(--focus-ring); }
.form-error { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--red-300); }
.admin-add .btn { justify-self: start; }
.admin-orders { display: grid; gap: var(--space-3); }
.orders { list-style: none; display: grid; gap: var(--space-3); }
.order { display: grid; gap: var(--space-1); padding: var(--space-3) var(--space-4); border: 1px solid var(--color-border); border-radius: var(--radius-md); background: rgba(var(--raised-rgb), 0.4); }
.order__head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); }
.order__head strong { color: var(--color-text); }
.order__items { font-size: var(--text-sm); color: var(--color-text-muted); }
.order__total { color: var(--color-accent); font-family: var(--font-display); font-size: var(--text-base); }

/* --- Carrito --- */
.cart-overlay {
  position: fixed; inset: 0; z-index: 90; display: flex; justify-content: flex-end;
  background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(4px);
}
.cart {
  display: flex; flex-direction: column; width: min(430px, 100%); height: 100%;
  background: var(--color-bg); border-left: 1px solid var(--color-border-strong);
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.6); overflow-y: auto;
}
.cart__head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); padding: var(--space-4) var(--space-5, 1.25rem); border-bottom: 1px solid var(--color-border); }
.cart__head h3 { font-size: var(--text-lg); display: flex; align-items: center; gap: var(--space-2); }
.cart__head h3 i { color: var(--color-accent); font-size: 0.85em; }
.icon-btn { display: inline-grid; place-items: center; width: 44px; height: 44px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); color: var(--color-text); }
.icon-btn:hover { border-color: var(--color-accent); color: var(--color-accent); }
.cart__lines { list-style: none; display: grid; gap: var(--space-3); padding: var(--space-4) var(--space-5, 1.25rem); }
.cart-line { display: grid; grid-template-columns: 56px minmax(0, 1fr) auto; gap: var(--space-3); align-items: start; padding-bottom: var(--space-3); border-bottom: 1px solid var(--color-border); }
.cart-line img { width: 56px; height: 42px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--color-border); }
.cart-line__info { display: grid; gap: var(--space-1); }
.cart-line__info strong { font-size: var(--text-sm); }
.cart-line__unit { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); }
.qty { display: inline-flex; align-items: center; gap: var(--space-2); }
.qty button { width: 32px; height: 32px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); color: var(--color-text); font-family: var(--font-mono); }
.qty button:disabled { opacity: 0.4; cursor: not-allowed; }
.qty span { min-width: 24px; text-align: center; font-family: var(--font-mono); font-size: var(--text-sm); }
.cart-line__side { display: grid; justify-items: end; gap: var(--space-1); font-family: var(--font-mono); font-size: var(--text-sm); }
.cart__foot { margin-top: auto; display: grid; gap: var(--space-3); padding: var(--space-4) var(--space-5, 1.25rem); border-top: 1px solid var(--color-border); }
.cart__total { display: flex; justify-content: space-between; align-items: baseline; font-family: var(--font-display); font-size: var(--text-lg); }
.cart__total strong { color: var(--color-accent); font-size: var(--text-xl); }
.cart__hint { font-family: var(--font-mono); font-size: 0.68rem; color: var(--ivory-600); line-height: 1.5; }

/* --- Features --- */
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: var(--space-4); }
.feature-card { display: grid; gap: var(--space-2); padding: var(--space-6); border: var(--card-border); border-radius: var(--card-radius); background: var(--card-bg); }
.feature-card__ic { display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: var(--radius-sm); border: 1px solid var(--color-border); background: var(--chip-bg); color: var(--color-accent); font-size: var(--text-md); }
.feature-card h3 { font-size: var(--text-lg); color: var(--color-text); }
.feature-card p { font-size: var(--text-sm); color: var(--color-text-muted); line-height: 1.6; }

/* --- Planes --- */
.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: var(--space-6); max-width: 920px; margin: 0 auto; }
.plan-card { display: flex; flex-direction: column; gap: var(--space-3); padding: var(--space-8) var(--space-6); border: var(--card-border); border-radius: var(--card-radius); background: var(--card-bg); }
.plan-card--featured { border-color: var(--color-border-strong); box-shadow: var(--glow-web); }
.plan-card h3 { font-size: var(--text-lg); }
.plan-card__price { display: flex; align-items: baseline; flex-wrap: wrap; gap: var(--space-2); }
.plan-card__price strong { font-family: var(--font-display); font-size: clamp(1.8rem, 3vw, 2.4rem); line-height: 1; color: var(--color-accent); }
.plan-card__price span { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); }
.plan-card__desc { font-size: var(--text-sm); color: var(--color-text-muted); line-height: 1.6; }
.plan-card__features { list-style: none; display: grid; gap: var(--space-2); font-size: var(--text-sm); color: var(--color-text-muted); flex: 1; }
.plan-card__features li { display: flex; gap: var(--space-2); align-items: flex-start; }
.plan-card__features i { color: var(--color-accent); font-size: 0.75em; margin-top: 0.4em; }
.plan-card .btn { width: 100%; margin-top: var(--space-2); }
.pricing-note { max-width: 68ch; margin: var(--space-6) auto 0; text-align: center; font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); }

/* --- FAQ --- */
.faq__list { max-width: 820px; margin: 0 auto; }
.faq__item { padding: var(--space-5, 1.25rem) 0; border-bottom: 1px solid var(--color-border); }
.faq__q { font-family: var(--font-display); font-size: var(--text-lg); line-height: 1.3; margin-bottom: var(--space-2); color: var(--color-text); }
.faq__a { max-width: 62ch; font-size: var(--text-base); line-height: 1.65; color: var(--color-text-muted); }

/* --- Contacto --- */
.contact-card { max-width: 820px; margin: 0 auto; text-align: center; display: grid; gap: var(--space-3); padding: var(--space-12) var(--space-6); border: var(--card-border); border-radius: var(--card-radius); background: var(--card-bg); box-shadow: var(--shadow-2); }
.contact-card h2 { font-size: var(--text-2xl); }
.contact-card__lead { max-width: 62ch; margin: 0 auto; font-size: var(--text-md); color: var(--color-text-muted); }
.contact-card__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); margin-top: var(--space-3); }
.contact-card__more { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); }
.contact-card__more a { color: var(--color-accent); }
.contact-card__more a:hover { text-decoration: underline; }

.page-footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2); padding-top: var(--space-8); margin-top: var(--space-8); border-top: 1px solid var(--color-border); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--ivory-600); }
.page-footer a { color: var(--color-accent); }
.page-footer a:hover { text-decoration: underline; }

@media (max-width: 640px) {
  .catalog-page { width: 92vw; }
  .topbar { padding: var(--space-2) var(--space-3); }
  .topbar__nav { gap: var(--space-2); }
  .hero { padding: var(--space-12) 0 var(--space-8); }
  .hero__actions .btn { flex: 1 1 100%; }
  .demo-bar { padding: var(--space-2) var(--space-3); }
  .demo-bar__file { display: none; }
  .cart-line { grid-template-columns: 48px minmax(0, 1fr); }
  .cart-line img { width: 48px; height: 38px; }
  .cart-line__side { grid-column: 2; display: flex; justify-content: space-between; align-items: center; }
}
</style>
