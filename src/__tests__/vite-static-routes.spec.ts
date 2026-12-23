// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { rewriteStaticDirectoryIndex } from '../../vite.config'

// Regresión QA: /automatizacion-reformas/ caía al fallback SPA y devolvía la app Vue
// en lugar de public/automatizacion-reformas/index.html.
describe('rewriteStaticDirectoryIndex', () => {
  it('reescribe la URL limpia con y sin barra final', () => {
    expect(rewriteStaticDirectoryIndex('/automatizacion-reformas/')).toBe('/automatizacion-reformas/index.html')
    expect(rewriteStaticDirectoryIndex('/automatizacion-reformas')).toBe('/automatizacion-reformas/index.html')
  })

  it('conserva la query string', () => {
    expect(rewriteStaticDirectoryIndex('/automatizacion-reformas/?x=1')).toBe('/automatizacion-reformas/index.html?x=1')
  })

  it('no toca assets de la carpeta ni rutas de la app', () => {
    expect(rewriteStaticDirectoryIndex('/automatizacion-reformas/reformas360-workflow.json')).toBe('/automatizacion-reformas/reformas360-workflow.json')
    expect(rewriteStaticDirectoryIndex('/')).toBe('/')
    expect(rewriteStaticDirectoryIndex('/es')).toBe('/es')
    expect(rewriteStaticDirectoryIndex(undefined)).toBeUndefined()
  })
})
