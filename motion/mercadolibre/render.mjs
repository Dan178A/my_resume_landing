/* Render de motion/mercadolibre/index.html con Chrome (DevTools Protocol) y ffmpeg, sin dependencias.
   Uso:  node motion/mercadolibre/render.mjs full|loop <carpeta de frames> [desde] [hasta]
   Requiere Node 22+, Chrome (CHROME_PATH si no está en la ruta) y ffmpeg para unir los frames. */
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const [mode = 'full', outDir = 'frames', from = '0', to = ''] = process.argv.slice(2)
const loop = mode === 'loop'
const [W, H, FPS] = loop ? [1280, 800, 30] : [1920, 1080, 30]
const page = pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), 'index.html')).href + (loop ? '?loop=1' : '')
const port = 9300 + Math.floor(Math.random() * 500)
mkdirSync(outDir, { recursive: true })

const chrome = spawn(process.env.CHROME_PATH || 'google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'ml-render-'))}`, `--window-size=${W},${H}`, 'about:blank',
], { stdio: 'ignore' })

const sleep = ms => new Promise(r => setTimeout(r, ms))
let target
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200)
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page') } catch { /* arrancando */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise(r => { ws.onopen = r })
let id = 0
const pending = new Map()
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id) } }
const send = (method, params = {}) => new Promise(r => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })

await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: page })
await sleep(1500)
const { result } = await send('Runtime.evaluate', { expression: 'window.DURATION' })
const total = Math.round(result.value * FPS)
const a = Math.round(+from * FPS), b = to ? Math.round(+to * FPS) : total
for (let f = a; f < b; f++) {
  await send('Runtime.evaluate', { expression: `window.seek(${f / FPS})` })
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 93 })
  writeFileSync(join(outDir, `f${String(f).padStart(5, '0')}.jpg`), Buffer.from(shot.data, 'base64'))
}
console.log(`frames ${a}..${b - 1} de ${total} en ${outDir}`)
ws.close(); chrome.kill()
