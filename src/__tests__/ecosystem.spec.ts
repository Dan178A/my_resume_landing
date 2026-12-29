import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createHead } from '@unhead/vue/client'

import App from '../App.vue'
import {
    ecosystem,
    ecosystemCopy,
    ecosystemTestTotal,
    ciUrl,
    githubUrl,
} from '../composables/ecosystem'

/* El ecosistema vive en una sola fuente de verdad (ecosystem.ts) y alimenta la
   sección, el catálogo y las fichas del modal. Estas pruebas fijan el contrato:
   ocho repositorios públicos, enlaces válidos, contenido bilingüe completo y
   la sección montada con sus enlaces de acceso. */

const REPO_URL = /^https:\/\/github\.com\/Dan178A\/[a-z0-9][a-z0-9-]*$/

describe('ecosystem data', () => {
    it('lists the eight open-source systems with unique repositories', () => {
        expect(ecosystem).toHaveLength(8)
        const repos = ecosystem.map(e => e.repo)
        expect(new Set(repos).size).toBe(8)
        expect(repos).toEqual([
            'kipugrid',
            'foliopress',
            'bridgemind',
            'syncshell',
            'pinlens',
            'meshpulse',
            'cloakreel',
            'voicepilot',
        ])
    })

    it('links every project to a public repository and its CI workflow', () => {
        for (const e of ecosystem) {
            expect(githubUrl(e.repo)).toMatch(REPO_URL)
            expect(ciUrl(e.repo)).toBe(`${githubUrl(e.repo)}/actions/workflows/ci.yml`)
        }
    })

    it('has complete bilingual copy and a real technical sheet per project', () => {
        for (const e of ecosystem) {
            for (const value of [
                e.name,
                e.tagline.es,
                e.tagline.en,
                e.summary.es,
                e.summary.en,
                e.proof.es,
                e.proof.en,
                e.tests,
            ]) {
                expect(value.trim().length).toBeGreaterThan(0)
            }
            expect(e.stack.length).toBeGreaterThanOrEqual(3)
            expect(e.highlights).toHaveLength(3)
            for (const h of e.highlights) {
                expect(h.es.trim().length).toBeGreaterThan(20)
                expect(h.en.trim().length).toBeGreaterThan(20)
            }
            expect(e.detail.whatThis.es.length).toBeGreaterThan(80)
            expect(e.detail.oneLiner.en.length).toBeGreaterThan(40)
            expect(e.detail.run?.trim().length ?? 0).toBeGreaterThan(0)
            expect(e.detail.visibility).toBe('public')
        }
    })

    it('backs the "700+ tests" claim with the per-project counts', () => {
        const total = ecosystem.reduce((sum, e) => {
            const numbers = e.tests.match(/\d+/g)?.map(Number) ?? [];
            return sum + numbers.reduce((a, b) => a + b, 0)
        }, 0)
        expect(total).toBeGreaterThanOrEqual(500)
        expect(total).toBe(ecosystemTestTotal)
    })

    it('ships section copy in both languages', () => {
        for (const copy of [ecosystemCopy.es, ecosystemCopy.en]) {
            expect(copy.title.trim().length).toBeGreaterThan(10)
            expect(copy.lead.trim().length).toBeGreaterThan(60)
            expect(copy.stats).toHaveLength(4)
            expect(copy.all.trim().length).toBeGreaterThan(0)
            expect(copy.footerLink.trim().length).toBeGreaterThan(0)
        }
        expect(ecosystemCopy.es.stats.map(s => s.value)).toEqual(['8', '8', '700+', '0'])
    })
})

describe('ecosystem section', () => {
    it('renders eight cards, each with code and CI access links', () => {
        const wrapper = mount(App, { global: { plugins: [createHead()] } })

        const section = wrapper.find('#ecosystem')
        expect(section.exists()).toBe(true)
        expect(section.find('h2').text()).toMatch(/Eight systems, one standard|Ocho sistemas, un mismo estándar/)

        const cards = wrapper.findAll('[data-testid="eco-card"]')
        expect(cards).toHaveLength(8)

        for (const card of cards) {
            const links = card.findAll('a[href^="https://github.com/Dan178A/"]')
            const hrefs = links.map(a => a.attributes('href') ?? '')
            expect(hrefs.some(h => REPO_URL.test(h))).toBe(true)
            expect(hrefs.some(h => h.endsWith('/actions/workflows/ci.yml'))).toBe(true)
        }

        const listHref = wrapper.find('#ecosystem a.eco__all').attributes('href')
        expect(listHref).toBe('https://github.com/Dan178A?tab=repositories&q=&type=public&sort=updated')
    })
})
