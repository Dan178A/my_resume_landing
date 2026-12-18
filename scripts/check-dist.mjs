/* Verificación post-build de invariantes SEO/GEO/AEO sobre el HTML que se sirve.
   Se corre con `npm run verify` (después de vite-ssg build). */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const dist = join(root, 'dist')
let failures = 0
const fail = (msg) => { failures++; console.error(`FAIL ${msg}`) }
const read = (rel) => {
  const file = join(dist, rel)
  if (!existsSync(file)) { fail(`missing ${rel}`); return '' }
  return readFileSync(file, 'utf8')
}
const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ')
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')

const SITE = 'https://www.danielsilvarojas.dev'
const pages = [
  { file: 'index.html', lang: 'en', page: 'home', canonical: `${SITE}/`, faq: 5 },
  { file: 'es.html', lang: 'es', page: 'home', canonical: `${SITE}/es`, faq: 5 },
  { file: 'services.html', lang: 'en', page: 'services', canonical: `${SITE}/services`, faq: 8, h1: 'Senior Backend & Real-Time Systems Engineer' },
  { file: 'es/services.html', lang: 'es', page: 'services', canonical: `${SITE}/es/services`, faq: 8, h1: 'Ingeniero Senior Backend y de Sistemas en Tiempo Real' },
  { file: 'online-catalog.html', lang: 'en', page: 'catalog', canonical: `${SITE}/online-catalog`, faq: 5, h1: 'online catalog' },
  { file: 'es/catalogo-online.html', lang: 'es', page: 'catalog', canonical: `${SITE}/es/catalogo-online`, faq: 5, h1: 'catálogo online' },
]

function jsonLdGraphs(html) {
  const graphs = []
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1])
      graphs.push(data)
    } catch (error) {
      fail(`invalid JSON-LD (${error.message})`)
    }
  }
  return graphs
}
const findNodes = (graphs, type) => {
  const out = []
  for (const g of graphs) {
    const items = Array.isArray(g['@graph']) ? g['@graph'] : [g]
    for (const n of items) if (n && n['@type'] === type) out.push(n)
  }
  return out
}

for (const p of pages) {
  const html = read(p.file)
  if (!html) continue
  const text = decode(strip(html))

  if (!new RegExp(`<html[^>]*lang="${p.lang}"`).test(html)) fail(`${p.file}: html lang != ${p.lang}`)
  if (!html.includes(`<link rel="canonical" href="${p.canonical}"`)) fail(`${p.file}: canonical missing or wrong`)
  for (const lang of ['en', 'es', 'x-default']) {
    if (!new RegExp(`<link rel="alternate" hreflang="${lang}"`).test(html)) fail(`${p.file}: hreflang ${lang} missing`)
  }
  if (!html.includes('https://stackoverflow.com/users/18373780/laito')) fail(`${p.file}: Person sameAs Stack Overflow missing`)
  if (/System_Stabilitation/.test(html)) fail(`${p.file}: old thesis spelling found`)

  const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html)
  if (!h1) fail(`${p.file}: missing h1`)
  else {
    const h1Text = decode(strip(h1[1])).replace(/\s+/g, ' ').trim()
    if (p.page === 'catalog') {
      if (p.h1 && !h1Text.includes(p.h1)) fail(`${p.file}: h1 lacks "${p.h1}" (got "${h1Text}")`)
      const cards = (html.match(/data-testid="catalog-product"/g) ?? []).length
      if (cards !== 11) fail(`${p.file}: expected 11 SSR catalog products, got ${cards}`)
    } else {
      if (!h1Text.includes('Daniel Silva')) fail(`${p.file}: h1 lacks name`)
      if (p.h1 && !h1Text.includes(p.h1)) fail(`${p.file}: h1 lacks "${p.h1}" (got "${h1Text}")`)
    }
  }

  if (p.page !== 'catalog') {
    const proof = [...html.matchAll(/hero__proof-value"[^>]*>([^<]*)</g)].map(m => m[1].trim())
    if (JSON.stringify(proof) !== JSON.stringify(['5+', '4', '3K+', '100%'])) fail(`${p.file}: proof values ${JSON.stringify(proof)}`)
  }

  const graphs = jsonLdGraphs(html)
  const faqNodes = findNodes(graphs, 'FAQPage')
  if (faqNodes.length !== 1) fail(`${p.file}: expected 1 FAQPage, got ${faqNodes.length}`)
  else {
    const questions = faqNodes[0].mainEntity.map(q => q.name)
    if (questions.length !== p.faq) fail(`${p.file}: FAQPage has ${questions.length} questions, expected ${p.faq}`)
    const visible = (html.match(/class="faq__item/g) ?? []).length
    if (visible !== p.faq) fail(`${p.file}: visible FAQ items ${visible} != ${p.faq}`)
    for (const q of questions) if (!text.includes(q)) fail(`${p.file}: FAQ question not visible: ${q}`)
  }
  if (p.page === 'home') {
    const profile = findNodes(graphs, 'ProfilePage')
    if (!profile.length || !profile[0].mainEntity) fail(`${p.file}: ProfilePage mainEntity missing`)
  }
  if (p.page === 'catalog') {
    const services = findNodes(graphs, 'Service')
    if (!services.length) fail(`${p.file}: Service node missing`)
    else if ((services[0].offers ?? []).length < 2) fail(`${p.file}: catalog Service offers missing`)
  }

  if (p.lang === 'en') {
    for (const forbidden of ['ingeniero de software', 'Filtrar proyectos', 'aria-label="Principal"', 'aria-label="Métricas"', 'aria-label="Tecnologías"']) {
      if (html.includes(forbidden)) fail(`${p.file}: Spanish string on EN page: ${forbidden}`)
    }
  }
}

/* Archivos estáticos y contrato de sync */
const robots = read('robots.txt')
for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'GPTBot']) if (!robots.includes(`User-agent: ${bot}`)) fail(`robots.txt: ${bot} missing`)
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt: Sitemap line missing')

const llms = read('llms.txt')
if (!llms.includes('Last updated: 2026-12-18')) fail('llms.txt: Last updated missing')
if (!llms.includes('275 verified reviews as of December 2026')) fail('llms.txt: dated reviews missing')
if (!llms.includes('DropAudio Reel Studio')) fail('llms.txt: Reel Studio missing')
if (!llms.includes('es/catalogo-online')) fail('llms.txt: online catalog demo missing')
if (/built and run end to end/i.test(llms)) fail('llms.txt: outdated DropAudio ownership wording')

const sitemap = read('sitemap.xml')
for (const loc of ['/', '/es', '/services', '/es/services', '/online-catalog', '/es/catalogo-online']) {
  const re = new RegExp(`<loc>${SITE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}${loc.replace(/\//g, '\\/')}</loc>\\s*<lastmod>2026-12-18</lastmod>`)
  if (!re.test(sitemap)) fail(`sitemap.xml: ${loc} lastmod != 2026-12-18`)
}
if (!existsSync(join(dist, 'demo-catalog', 'placeholder.svg'))) fail('dist/demo-catalog assets missing')
if (!/<loc>https:\/\/www\.danielsilvarojas\.dev\/dropaudioccs-portafolio<\/loc>\s*<lastmod>2026-12-11<\/lastmod>/.test(sitemap)) fail('sitemap.xml: untouched dropaudioccs-portafolio lastmod changed')

const humans = read('humans.txt')
if (!humans.includes('Last update: 2026-12-18')) fail('humans.txt: date not updated')

try {
  const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
  const redirect = (vercel.redirects ?? []).find(r => r.statusCode === 301 && r.has?.some(h => h.type === 'host' && h.value === 'danielsilvarojas.dev'))
  if (!redirect) fail('vercel.json: apex -> www 301 redirect missing')
} catch (error) {
  fail(`vercel.json invalid: ${error.message}`)
}

if (failures) {
  console.error(`\n${failures} dist check(s) failed.`)
  process.exit(1)
}
console.log('dist OK: 6 pages, JSON-LD (ProfilePage/WebPage/FAQPage/Service), FAQ visible==schema, H1, proof values, i18n, static files.')
