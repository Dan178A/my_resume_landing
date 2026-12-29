"""Genera las composiciones de HyperFrames de los casos de estudio, en español e inglés.

Uso:   python motion/build.py          escribe motion/<caso>/<es|en>/index.html
Luego: por cada carpeta, `npx hyperframes check` y `npx hyperframes render`.
Paleta y tipografía: las de DropAudio CCS (ver docs/plan-casos-de-estudio.md).
Los textos de cada video viven en T; no agregar cifras que no estén en caseStudies.ts.
"""
from pathlib import Path

HEAD = """<!doctype html>
<html lang="{lang}"><head><meta charset="UTF-8" />
<meta name="viewport" content="width={w}, height={h}" />
<title>{title}</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<style>
  body {{ margin:0; background:#0C0B09; color:#FAF9F7; font-family:'Segoe UI',system-ui,sans-serif; }}
  #root {{ position:relative; width:100%; height:100%; overflow:hidden;
    background:radial-gradient(circle at 85% -10%, #3a2b12 0%, #0C0B09 55%); }}
  .grid {{ position:absolute; inset:0; opacity:.5;
    background-image:linear-gradient(rgba(205,168,96,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(205,168,96,.07) 1px,transparent 1px);
    background-size:64px 64px; }}
  .clip {{ position:absolute; inset:0; }}
  .stage {{ position:absolute; inset:0; padding:56px 72px; display:flex; flex-direction:column; gap:26px; }}
  h2 {{ margin:0; font-size:46px; font-weight:700; letter-spacing:-0.02em; }}
  .sub {{ font-size:25px; color:#BDB4A4; margin-top:-8px; }}
  .gold {{ color:#CDA860; }} .wine {{ color:#D36A76; }} .muted {{ color:#BDB4A4; }}
  .chip {{ border:1px solid rgba(205,168,96,.4); background:rgba(22,19,13,.92); border-radius:12px;
    padding:14px 22px; font-size:26px; font-weight:600; }}
  .mono {{ font-family:monospace; }}
  {css}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-width="{w}" data-height="{h}" data-duration="8">
<div class="grid"></div>
<section id="scene" class="clip" data-start="0" data-duration="8"><div class="stage">
{body}
</div></section></div>
<script>
const tl = gsap.timeline({{ paused: true }});
tl.fromTo(".grid",{{backgroundPosition:"0px 0px"}},{{backgroundPosition:"-128px -128px",duration:8,ease:"none"}},0);
{js}
window.__timelines["main"] = tl;
</script></body></html>
"""

T = {
    "dropaudio": {
        "es": dict(h="¿Cuál audífono es para ti?", steps=["1 · Tu gusto", "2 · Tu presupuesto", "3 · Tu uso"],
                   rec="Tu recomendación", rate="Tasas BCV y USDT en vivo", pay=["USDT", "Zinli", "Pago Móvil"], tag="Tienda en producción"),
        "en": dict(h="Which headphones are right for you?", steps=["1 · Your taste", "2 · Your budget", "3 · Your use"],
                   rec="Your recommendation", rate="Live BCV and USDT rates", pay=["USDT", "Zinli", "Pago Móvil"], tag="Store in production"),
    },
    "reel-studio": {
        "es": dict(h="De material crudo a borrador en CapCut", sub="Cada toma se transcribe, se describe y se puntúa en tu propia computadora.",
                   script="Guion escrito · 1080×1920", skip="descartada", keep="usable"),
        "en": dict(h="From raw footage to a CapCut draft", sub="Every take is transcribed, described and scored on your own computer.",
                   script="Script written · 1080×1920", skip="skipped", keep="usable"),
    },
    "monitoring": {
        "es": dict(h="Monitoreo industrial, sin nadie en sitio", sub="Dos equipos en red, un mismo programa, cada frontera con su timeout.",
                   a="Equipo A", b="Equipo B", cam="Cámaras", tos=["Rol automático", "Imágenes por bloques", "Timeout en cada red"]),
        "en": dict(h="Industrial monitoring, nobody on site", sub="Two networked machines, one program, every boundary with its own timeout.",
                   a="Machine A", b="Machine B", cam="Cameras", tos=["Automatic role", "Chunked images", "Timeout on every link"]),
    },
    "stabilization": {
        "es": dict(h="Del temblor a una trayectoria suave", raw="Cámara en mano", smooth="Trayectoria suavizada", how="flujo óptico + QP"),
        "en": dict(h="From shake to a smooth path", raw="Handheld camera", smooth="Smoothed path", how="optical flow + QP"),
    },
}


def dropaudio(t):
    css = """
  .steps{display:flex;gap:18px}.step{flex:1;opacity:.3;text-align:center}
  .card{padding:28px 34px;border-radius:18px;border:1px solid rgba(205,168,96,.5);
    background:linear-gradient(145deg,#1f1a11,#0f0d09);display:flex;flex-direction:column;gap:16px;box-shadow:0 0 60px rgba(205,168,96,.12)}
  .bar{height:12px;border-radius:6px;background:rgba(205,168,96,.15);overflow:hidden}
  .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#E2C47F,#967337)}
  .pay{display:flex;gap:16px}.pay .chip{opacity:0}.tagc{align-self:flex-start;font-size:22px;padding:8px 16px}
"""
    body = f"""<div class="chip tagc gold" id="tag">● {t['tag']}</div>
<h2 id="h">{t['h']}</h2>
<div class="steps"><div class="chip step" id="s1">{t['steps'][0]}</div><div class="chip step" id="s2">{t['steps'][1]}</div><div class="chip step" id="s3">{t['steps'][2]}</div></div>
<div class="card" id="card"><div class="gold" style="font-size:30px;font-weight:700">{t['rec']}</div>
<div class="bar"><i id="b1"></i></div><div class="bar"><i id="b2"></i></div><div class="bar"><i id="b3"></i></div></div>
<div class="muted" style="font-size:24px" id="rate">{t['rate']}</div>
<div class="pay"><div class="chip" id="p1">{t['pay'][0]}</div><div class="chip" id="p2">{t['pay'][1]}</div><div class="chip" id="p3">{t['pay'][2]}</div></div>"""
    js = """
tl.from("#tag",{opacity:0,x:-30,duration:.5},.1);
tl.from("#h",{y:30,opacity:0,duration:.6,ease:"power3.out"},.3);
["s1","s2","s3"].forEach((id,i)=>tl.to("#"+id,{opacity:1,borderColor:"#CDA860",duration:.4},1+i*.8));
tl.from("#card",{y:40,opacity:0,duration:.6,ease:"power3.out"},3.3);
[["b1",.92],["b2",.74],["b3",.85]].forEach(([id,w],i)=>tl.to("#"+id,{width:(w*100)+"%",duration:.9,ease:"power2.out"},3.8+i*.2));
tl.from("#rate",{opacity:0,duration:.4},5.2);
["p1","p2","p3"].forEach((id,i)=>tl.fromTo("#"+id,{opacity:0,y:20},{opacity:1,y:0,duration:.45,ease:"back.out(1.6)"},5.5+i*.3));
"""
    return css, body, js


def reel(t):
    css = """
  .row{display:flex;gap:10px}
  .take{flex:1;height:100px;border-radius:10px;border:1px solid rgba(205,168,96,.3);background:#1a160e;
    display:flex;flex-direction:column;justify-content:flex-end;padding:10px;font-size:20px;gap:2px}
  .take small{font-size:16px;color:#8E8576}
  .take.skip{opacity:.3}
  .big{display:flex;align-items:baseline;gap:24px;margin-top:8px}
  .big s{font-size:56px;color:#8E8576;text-decoration-color:#D36A76;text-decoration-thickness:4px}
  .big b{font-size:124px;line-height:1;letter-spacing:-0.03em;color:#CDA860}
"""
    def tk(score, skip):
        return f'<div class="take{" skip" if skip else ""}"><span>{score}</span><small>{t["skip"] if skip else t["keep"]}</small></div>'
    body = f"""<h2 id="h">{t['h']}</h2><div class="sub">{t['sub']}</div>
<div class="row" id="takes">{tk('9.1',0)}{tk('2.0',1)}{tk('8.4',0)}{tk('3.2',1)}{tk('9.4',0)}{tk('7.8',0)}</div>
<div class="chip gold" id="script" style="align-self:flex-start">{t['script']}</div>
<div class="big"><s id="from">2 h</s><b id="to">15 min</b></div>"""
    js = """
tl.from("#h",{y:30,opacity:0,duration:.6,ease:"power3.out"},.2);
tl.from(".sub",{opacity:0,duration:.5},.6);
tl.from(".take",{opacity:0,y:24,stagger:.15,duration:.4},1.2);
tl.to(".take:not(.skip)",{borderColor:"#CDA860",duration:.4,stagger:.12},2.6);
tl.from("#script",{opacity:0,x:-30,duration:.5},4.1);
tl.from("#from",{opacity:0,duration:.4},5);
tl.from("#to",{opacity:0,scale:.8,duration:.6,ease:"back.out(1.8)"},5.6);
"""
    return css, body, js


def monitoring(t):
    css = """
  svg{width:100%;height:330px}
  .node rect{fill:#16130D;stroke:#CDA860;stroke-width:2;rx:14}
  .node text{fill:#FAF9F7;font-size:26px;font-weight:600;text-anchor:middle}
  .lbl{fill:#BDB4A4;font-size:20px;text-anchor:middle}
  .tos{display:flex;gap:14px}.tos .chip{font-size:22px;opacity:0}
"""
    body = f"""<h2 id="h">{t['h']}</h2><div class="sub">{t['sub']}</div>
<svg viewBox="0 0 1136 330">
 <g class="node" id="nA"><rect x="40" y="80" width="260" height="130"/><text x="170" y="155">{t['a']}</text></g>
 <g class="node" id="nB"><rect x="470" y="80" width="260" height="130"/><text x="600" y="155">{t['b']}</text></g>
 <g class="node" id="nC"><rect x="880" y="20" width="220" height="80"/><text x="990" y="70">{t['cam']} 1</text></g>
 <g class="node" id="nD"><rect x="880" y="130" width="220" height="80"/><text x="990" y="180">{t['cam']} 2</text></g>
 <g class="node" id="nE"><rect x="880" y="240" width="220" height="80" style="opacity:.35"/><text x="990" y="290" style="opacity:.35">{t['cam']} 3</text></g>
 <path id="l1" d="M300 145 H470" stroke="#CDA860" stroke-width="4" fill="none"/>
 <path id="l2" d="M730 130 C800 130 800 60 880 60" stroke="#CDA860" stroke-width="4" fill="none"/>
 <path id="l3" d="M730 160 C800 160 800 170 880 170" stroke="#CDA860" stroke-width="4" fill="none"/>
 <path id="l4" d="M730 190 C800 190 800 280 880 280" stroke="#D36A76" stroke-width="4" stroke-dasharray="10 10" fill="none"/>
 <circle id="pk" r="9" fill="#E2C47F" cx="300" cy="145"/>
</svg>
<div class="tos"><div class="chip" id="t1">{t['tos'][0]}</div><div class="chip" id="t2">{t['tos'][1]}</div><div class="chip" id="t3">{t['tos'][2]}</div></div>"""
    js = """
tl.from("#h",{y:30,opacity:0,duration:.6,ease:"power3.out"},.2);
tl.from(".sub",{opacity:0,duration:.5},.6);
["nA","nB"].forEach((id,i)=>tl.from("#"+id,{opacity:0,y:20,duration:.5},1+i*.2));
tl.from("#l1",{opacity:0,duration:.4},1.6);
["nC","nD","nE"].forEach((id,i)=>tl.from("#"+id,{opacity:0,x:30,duration:.4},2+i*.15));
["l2","l3","l4"].forEach((id,i)=>tl.from("#"+id,{opacity:0,duration:.4},2.3+i*.15));
tl.fromTo("#pk",{attr:{cx:300,cy:145}},{attr:{cx:470,cy:145},duration:.8,ease:"power1.inOut",repeat:2,repeatDelay:.2},3);
tl.to("#nE",{opacity:.6,duration:.3},5);
["t1","t2","t3"].forEach((id,i)=>tl.fromTo("#"+id,{opacity:0,y:20},{opacity:1,y:0,duration:.45,ease:"back.out(1.6)"},5.4+i*.3));
"""
    return css, body, js


def stabilization(t):
    css = """
  svg{width:100%;height:380px}
  .legend{display:flex;gap:28px;font-size:24px}
"""
    body = f"""<h2 id="h">{t['h']}</h2>
<svg viewBox="0 0 1136 380"><path id="raw" d="M0 190 L40 140 L80 240 L120 130 L160 250 L200 150 L240 230 L280 120 L320 240 L360 140 L400 235 L440 130 L480 245 L520 155 L560 225 L600 125 L640 245 L680 140 L720 235 L760 150 L800 230 L840 130 L880 240 L920 155 L960 225 L1000 140 L1040 230 L1136 190" fill="none" stroke="#D36A76" stroke-width="4" stroke-linejoin="round"/>
<path id="smooth" d="M0 190 C250 190 350 180 568 190 S900 200 1136 190" fill="none" stroke="#CDA860" stroke-width="9" stroke-linecap="round"/></svg>
<div class="legend"><span class="wine">{t['raw']}</span><span class="gold">{t['smooth']}</span><span class="muted mono">{t['how']}</span></div>"""
    js = """
const L=(id)=>document.getElementById(id).getTotalLength();
gsap.set("#raw",{strokeDasharray:L("raw"),strokeDashoffset:L("raw")});
gsap.set("#smooth",{strokeDasharray:L("smooth"),strokeDashoffset:L("smooth")});
tl.from("#h",{y:30,opacity:0,duration:.6,ease:"power3.out"},.2);
tl.to("#raw",{strokeDashoffset:0,duration:2.2,ease:"none"},1);
tl.to("#raw",{opacity:.25,duration:.6},3.6);
tl.to("#smooth",{strokeDashoffset:0,duration:2.2,ease:"power2.inOut"},3.8);
tl.from(".legend span",{opacity:0,y:16,stagger:.3,duration:.4},2);
"""
    return css, body, js


# --- Videos de las tarjetas de proyecto (explican cada repo en 8 s) ---

T.update({
    "voice": {
        "es": dict(h="Una conversación, en tiempo real", steps=["Tu voz", "Transcripción", "Gemini 2.5 Flash", "Voz sintetizada"], lat="audio crítico en Rust", ws="WebSocket"),
        "en": dict(h="A conversation, in real time", steps=["Your voice", "Transcription", "Gemini 2.5 Flash", "Synthesized voice"], lat="critical audio in Rust", ws="WebSocket"),
    },
    "rif": {
        "es": dict(h="Del PDF del RIF a JSON", doc="RIF · PDF o imagen", e1="Texto nativo", e2="PaddleOCR", e3="Tesseract de respaldo",
                   k=["rif", "razon_social", "domicilio_fiscal", "estado"], ok="respuesta siempre válida"),
        "en": dict(h="From a RIF PDF to JSON", doc="RIF · PDF or image", e1="Native text", e2="PaddleOCR", e3="Tesseract fallback",
                   k=["rif", "razon_social", "domicilio_fiscal", "estado"], ok="always-valid response"),
    },
    "bolsa": {
        "es": dict(h="Datos de la Bolsa de Caracas, como API", steps=["Sitio de la Bolsa", "Selenium", "FastAPI", "JSON público"],
                   eps=["GET /acciones", "GET /acciones/{simbolo}"]),
        "en": dict(h="Caracas Stock Exchange data, as an API", steps=["Exchange website", "Selenium", "FastAPI", "Public JSON"],
                   eps=["GET /acciones", "GET /acciones/{simbolo}"]),
    },
    "mesh": {
        "es": dict(h="Una malla que aprende a quedarse quieta", c=["Malla + flujo óptico", "Pesos predichos por red neuronal", "MSE · PSNR · SSIM"]),
        "en": dict(h="A mesh that learns to stay still", c=["Mesh + optical flow", "Weights predicted by a neural net", "MSE · PSNR · SSIM"]),
    },
    "flownet": {
        "es": dict(h="El movimiento lo estima una red", c=["PWC-Net destilado", "Trayectoria afín", "Suavizado QP", "CUDA"]),
        "en": dict(h="A network estimates the motion", c=["Distilled PWC-Net", "Affine path", "QP smoothing", "CUDA"]),
    },
    "ecosistema": {
        "es": dict(bar="ci · 8 repositorios · 8 pipelines",
                   cols=("repositorio", "pruebas", "CI"),
                   rows=[("01", "KipuGrid", "32 Go · 25 web"), ("02", "FolioPress", "75 Go · 45 web"),
                         ("03", "BridgeMind", "107 Python · 10 widget"), ("04", "SyncShell", "43 Rust · 15 Go · 17 UI"),
                         ("05", "PinLens", "47 Go · 20 web"), ("06", "MeshPulse", "34 Rust · 18 web"),
                         ("07", "CloakReel", "61 Rust · 26 web"), ("08", "VoicePilot", "209 Python")],
                   total="784 pruebas · 8/8 pipelines en verde"),
        "en": dict(bar="ci · 8 repositories · 8 pipelines",
                   cols=("repository", "tests", "CI"),
                   rows=[("01", "KipuGrid", "32 Go · 25 web"), ("02", "FolioPress", "75 Go · 45 web"),
                         ("03", "BridgeMind", "107 Python · 10 widget"), ("04", "SyncShell", "43 Rust · 15 Go · 17 UI"),
                         ("05", "PinLens", "47 Go · 20 web"), ("06", "MeshPulse", "34 Rust · 18 web"),
                         ("07", "CloakReel", "61 Rust · 26 web"), ("08", "VoicePilot", "209 Python")],
                   total="784 tests · 8/8 pipelines passing"),
    },
    "kipugrid": {
        "es": dict(h="Aislamiento en el motor", sub="Dos organizaciones, una sola puerta",
                   orgs=("Andes Salud", "Taller Norte"), db=("PostgreSQL 17", "core.* · rol kipu_app"),
                   lines=["SET LOCAL app.current_user_id = …", "40 transacciones concurrentes", "0 filas cruzadas"]),
        "en": dict(h="Isolation in the engine", sub="Two organizations, one gate",
                   orgs=("Health Co.", "Workshop Co."), db=("PostgreSQL 17", "core.* · role kipu_app"),
                   lines=["SET LOCAL app.current_user_id = …", "40 concurrent transactions", "0 rows crossed"]),
    },
    "foliopress": {
        "es": dict(h="Del JSON al PDF", sub="La misma entrada, el mismo byte",
                   blocks=("heading", "paragraph", "table", "photo_grid", "page_break"),
                   chips=("PDF", "DOCX"), lines=["typst compile --root …", "--creation-timestamp 0", "75 ejecuciones sin skips"]),
        "en": dict(h="From JSON to PDF", sub="Same input, same bytes",
                   blocks=("heading", "paragraph", "table", "photo_grid", "page_break"),
                   chips=("PDF", "DOCX"), lines=["typst compile --root …", "--creation-timestamp 0", "75 runs, no skips"]),
    },
    "bridgemind": {
        "es": dict(h="El modelo nunca escribe SQL", sub="Intención validada, RPC con whitelist",
                   branches=("direct", "clarify", "rag", "rpc_query"), cite=("manual.pdf · p. 12", "cita verificable")),
        "en": dict(h="The model never writes SQL", sub="Validated intent, whitelisted RPC",
                   branches=("direct", "clarify", "rag", "rpc_query"), cite=("manual.pdf · p. 12", "verifiable citation")),
    },
    "syncshell": {
        "es": dict(h="Actualización atómica", sub="SHA-256 antes de tocar el disco",
                   steps=("SHA-256", "zip-slip", ".pending", "swap"), badge="rollback si el healthcheck falla"),
        "en": dict(h="Atomic update", sub="SHA-256 before touching disk",
                   steps=("SHA-256", "zip-slip", ".pending", "swap"), badge="rollback if the healthcheck fails"),
    },
    "pinlens": {
        "es": dict(h="Coordenadas que no dependen del zoom", sub="Cada pin, una fracción del plano",
                   coord="(0..1, 0..1)", workers=("EXIF", "miniaturas", "WebSocket")),
        "en": dict(h="Coordinates that ignore zoom", sub="Every pin, a fraction of the plan",
                   coord="(0..1, 0..1)", workers=("EXIF", "thumbnails", "WebSocket")),
    },
    "meshpulse": {
        "es": dict(h="La malla se limpia sola", sub="24 vértices → 8 tras el weld",
                   chips=("WASM", "BufferGeometry", "STL · OBJ")),
        "en": dict(h="The mesh cleans itself", sub="24 vertices → 8 after welding",
                   chips=("WASM", "BufferGeometry", "STL · OBJ")),
    },
    "cloakreel": {
        "es": dict(h="Nunca reporta limpio por omisión", sub="Fail-closed antes de publicar",
                   lines=("scan text · EXIF · ffprobe", "C***l", "denylist vacía ⇒ error"),
                   codes=("0 limpio", "1 hallazgo", "2 error")),
        "en": dict(h="It never reports clean by default", sub="Fail-closed before publishing",
                   lines=("scan text · EXIF · ffprobe", "C***l", "empty denylist ⇒ error"),
                   codes=("0 clean", "1 finding", "2 error")),
    },
    "voicepilot": {
        "es": dict(h="Cada llamada termina en un webhook firmado", sub="Twilio ConversationRelay · agente con 6 tools · ventana TCPA",
                   steps=("X-Twilio-Signature", "WS /ws/relay", "AgentSession", "call.completed"),
                   tools=("lookup_caller", "qualify_lead", "record_form_answer",
                          "schedule_followup", "alert_team", "transfer_to_human"),
                   lines=("POST /webhooks/twilio/voice → X-Twilio-Signature ✓",
                          "agent loop · 6 tools · máx. 4 rondas",
                          "outbound: TCPA 08:00–21:00 local · opt-out ✓",
                          "POST call.completed → HMAC-SHA256 ✓"),
                   badge="209 pruebas offline · CI con PostgreSQL 17"),
        "en": dict(h="Every call ends in a signed webhook", sub="Twilio ConversationRelay · 6-tool agent · TCPA window",
                   steps=("X-Twilio-Signature", "WS /ws/relay", "AgentSession", "call.completed"),
                   tools=("lookup_caller", "qualify_lead", "record_form_answer",
                          "schedule_followup", "alert_team", "transfer_to_human"),
                   lines=("POST /webhooks/twilio/voice → X-Twilio-Signature ✓",
                          "agent loop · 6 tools · max 4 rounds",
                          "outbound: TCPA 08:00–21:00 local · opt-out ✓",
                          "POST call.completed → HMAC-SHA256 ✓"),
                   badge="209 offline tests · PostgreSQL 17 in CI"),
    },
})

PIPE_CSS = """
  .pipe{display:flex;align-items:center;gap:12px}
  .pipe .chip{opacity:0;font-size:24px}
  .pipe i{flex:0 0 28px;height:2px;background:#CDA860;opacity:0}
"""


def pipe(steps):
    out = []
    for i, s in enumerate(steps):
        if i:
            out.append(f'<i class="pa" id="a{i}"></i>')
        out.append(f'<div class="chip" id="c{i}">{s}</div>')
    return '<div class="pipe">' + "".join(out) + "</div>"


PIPE_JS = """
document.querySelectorAll(".pipe .chip").forEach((el,i)=>{
  tl.fromTo(el,{opacity:0,y:16},{opacity:1,y:0,duration:.4,ease:"back.out(1.6)"},START+i*.55);
  const a=document.getElementById("a"+(i+1)); if(a) tl.fromTo(a,{opacity:0,scaleX:0},{opacity:1,scaleX:1,transformOrigin:"left",duration:.3},START+i*.55+.35);
});
"""


def voice(t):
    bars = "".join(f'<b style="height:{20 + int(60 * abs(__import__("math").sin(i * 0.7)))}px"></b>' for i in range(48))
    css = PIPE_CSS + """
  .wave{display:flex;align-items:center;gap:6px;height:170px}
  .wave b{flex:1;background:linear-gradient(#E2C47F,#967337);border-radius:4px;transform-origin:center}
  .meta{display:flex;gap:16px}.meta .chip{font-size:22px}
"""
    body = f"""<h2 id="h">{t['h']}</h2><div class="wave" id="wave">{bars}</div>{pipe(t['steps'])}
<div class="meta"><div class="chip gold" id="m1">{t['lat']}</div><div class="chip mono" id="m2">{t['ws']}</div></div>"""
    js = "const START=2.2;" + PIPE_JS + """
tl.from("#h",{y:30,opacity:0,duration:.6,ease:"power3.out"},.2);
tl.fromTo(".wave b",{scaleY:.15},{scaleY:1,duration:.35,ease:"sine.inOut",stagger:{each:.03,yoyo:true,repeat:7}},.6);
tl.from("#m1",{opacity:0,x:-20,duration:.4},5.2);tl.from("#m2",{opacity:0,x:-20,duration:.4},5.5);
"""
    return css, body, js


def rif(t):
    css = """
  .wrap{display:flex;gap:40px;align-items:stretch}
  .doc{position:relative;width:330px;height:420px;border-radius:14px;background:#ECE6DA;overflow:hidden;flex:none}
  .doc p{margin:0;height:14px;border-radius:7px;background:#C9BFAE;margin:22px 26px 0}
  .doc .scan{position:absolute;left:0;right:0;height:4px;background:#CDA860;box-shadow:0 0 24px #CDA860;top:0}
  .doc .cap{position:absolute;bottom:16px;left:26px;color:#3a3226;font-size:20px;font-weight:600}
  .right{flex:1;display:flex;flex-direction:column;gap:18px}
  .eng{display:flex;gap:12px}.eng .chip{font-size:21px;opacity:0}
  .json{font-family:monospace;font-size:24px;line-height:1.7;background:#110F0B;border:1px solid rgba(205,168,96,.35);border-radius:14px;padding:20px 26px}
  .json div{opacity:0}.k{color:#CDA860}.v{color:#BDB4A4}
"""
    lines = "".join(f'<div class="jl">&nbsp;&nbsp;<span class="k">"{k}"</span>: <span class="v">"…"</span>{"," if i < 3 else ""}</div>' for i, k in enumerate(t["k"]))
    body = f"""<h2 id="h">{t['h']}</h2><div class="wrap">
<div class="doc" id="doc"><p style="width:60%"></p><p></p><p style="width:80%"></p><p></p><p style="width:70%"></p><p></p><p style="width:50%"></p><p></p><p style="width:75%"></p><div class="scan" id="scan"></div><div class="cap">{t['doc']}</div></div>
<div class="right"><div class="eng"><div class="chip" id="e1">{t['e1']}</div><div class="chip gold" id="e2">{t['e2']}</div><div class="chip" id="e3">{t['e3']}</div></div>
<div class="json"><div class="jl">{{</div>{lines}<div class="jl">}}</div></div><div class="muted" id="ok" style="font-size:22px">✓ {t['ok']}</div></div></div>"""
    js = """
tl.from("#h",{y:30,opacity:0,duration:.6,ease:"power3.out"},.2);
tl.from("#doc",{opacity:0,x:-40,duration:.6},.6);
tl.fromTo("#scan",{y:0},{y:416,duration:1.6,ease:"none",repeat:1,yoyo:true},1.1);
["e1","e2","e3"].forEach((id,i)=>tl.fromTo("#"+id,{opacity:0,y:14},{opacity:1,y:0,duration:.4},1.4+i*.4));
tl.to(".jl",{opacity:1,duration:.3,stagger:.25},3.2);
tl.from("#ok",{opacity:0,duration:.4},5.4);
"""
    return css, body, js


def bolsa(t):
    css = PIPE_CSS + """
  svg{width:100%;height:230px}
  .eps{display:flex;flex-direction:column;gap:10px;font-family:monospace;font-size:24px}
  .eps div{opacity:0}.eps b{color:#CDA860;font-weight:700;margin-right:12px}
"""
    import math
    pts = " ".join(f"{x},{120 - 60 * math.sin(x / 90) - 25 * math.sin(x / 31) + x * -0.03:.1f}" for x in range(0, 1137, 8))
    eps = "".join(f'<div class="ep"><b>{e.split()[0]}</b>{e.split()[1]}</div>' for e in t["eps"])
    body = f"""<h2 id="h">{t['h']}</h2>{pipe(t['steps'])}
<svg viewBox="0 0 1136 230"><polyline id="spark" points="{pts}" fill="none" stroke="#CDA860" stroke-width="4" stroke-linejoin="round"/></svg>
<div class="eps">{eps}</div>"""
    js = "const START=1;" + PIPE_JS + """
const SL=document.getElementById("spark").getTotalLength();
gsap.set("#spark",{strokeDasharray:SL,strokeDashoffset:SL});
tl.from("#h",{y:30,opacity:0,duration:.6,ease:"power3.out"},.2);
tl.to("#spark",{strokeDashoffset:0,duration:2.4,ease:"power1.inOut"},3.2);
tl.to(".ep",{opacity:1,duration:.4,stagger:.35},5.4);
"""
    return css, body, js


def mesh(t):
    import math
    rows, cols = 6, 10
    lines = []
    for r in range(rows):
        y = 30 + r * 64
        pts_w = " ".join(f"{40 + c * 116},{y + 22 * math.sin(c * 1.3 + r):.1f}" for c in range(cols))
        pts_s = " ".join(f"{40 + c * 116},{y}" for c in range(cols))
        lines.append(f'<polyline class="mr" points="{pts_w}"/><polyline class="ms" points="{pts_s}"/>')
    for c in range(cols):
        x = 40 + c * 116
        pts_w = " ".join(f"{x + 18 * math.sin(r * 1.1 + c):.1f},{30 + r * 64}" for r in range(rows))
        pts_s = " ".join(f"{x},{30 + r * 64}" for r in range(rows))
        lines.append(f'<polyline class="mr" points="{pts_w}"/><polyline class="ms" points="{pts_s}"/>')
    css = """
  svg{width:100%;height:380px}.mr{fill:none;stroke:#D36A76;stroke-width:2.5}.ms{fill:none;stroke:#CDA860;stroke-width:2.5;opacity:0}
  .cs{display:flex;gap:14px}.cs .chip{font-size:22px;opacity:0}
"""
    body = f"""<h2 id="h">{t['h']}</h2><svg viewBox="0 0 1136 380">{''.join(lines)}</svg>
<div class="cs">{''.join(f'<div class="chip" id="k{i}">{c}</div>' for i, c in enumerate(t['c']))}</div>"""
    js = """
tl.from("#h",{y:30,opacity:0,duration:.6,ease:"power3.out"},.2);
tl.from(".mr",{opacity:0,duration:.6,stagger:.03},.6);
tl.to(".mr",{opacity:0,duration:1.6,ease:"power2.inOut"},2.4);
tl.fromTo(".ms",{opacity:0,scale:1.04,transformOrigin:"50% 50%"},{opacity:1,scale:1,duration:1.6,ease:"power2.inOut"},2.6);

["k0","k1","k2"].forEach((id,i)=>tl.fromTo("#"+id,{opacity:0,y:14},{opacity:1,y:0,duration:.4},4.8+i*.35));
"""
    return css, body, js


def flownet(t):
    import math
    arrows = []
    for r in range(5):
        for c in range(12):
            x, y = 60 + c * 92, 50 + r * 70
            a = math.sin(c * 0.9 + r * 1.7) * 1.2
            arrows.append(f'<g class="ar" transform="translate({x} {y}) rotate({math.degrees(a):.0f})"><line x1="-24" y1="0" x2="20" y2="0"/><path d="M20 0 L10 -7 L10 7 Z"/></g>')
    css = """
  svg{width:100%;height:370px}.ar line{stroke:#D36A76;stroke-width:3}.ar path{fill:#D36A76}
  .cs{display:flex;gap:14px}.cs .chip{font-size:22px;opacity:0}
"""
    body = f"""<h2 id="h">{t['h']}</h2><svg viewBox="0 0 1136 370">{''.join(arrows)}
<path id="tr" d="M30 300 C300 300 400 120 568 180 S900 80 1110 90" fill="none" stroke="#CDA860" stroke-width="7" stroke-linecap="round"/></svg>
<div class="cs">{''.join(f'<div class="chip" id="k{i}">{c}</div>' for i, c in enumerate(t['c']))}</div>"""
    js = """
const TL_=document.getElementById("tr").getTotalLength();
gsap.set("#tr",{strokeDasharray:TL_,strokeDashoffset:TL_});
tl.from("#h",{y:30,opacity:0,duration:.6,ease:"power3.out"},.2);
tl.from(".ar",{opacity:0,duration:.3,stagger:.012},.6);
tl.to(".ar line",{stroke:"#8E8576",duration:.6},2.6);tl.to(".ar path",{fill:"#8E8576",duration:.6},2.6);
tl.to(".ar",{opacity:.25,duration:.6},3);
tl.to("#tr",{strokeDashoffset:0,duration:2,ease:"power2.inOut"},3);
["k0","k1","k2","k3"].forEach((id,i)=>tl.fromTo("#"+id,{opacity:0,y:14},{opacity:1,y:0,duration:.4},4.6+i*.3));
"""
    return css, body, js


def ecosistema(t):
    """Tablero de compilación: los ocho repositorios y su CI, uno tras otro.

    Sin titular propio: en la página la sección ya tiene su h2, y el video debe
    leerse como la terminal del build, no como una copia del encabezado."""
    css = """
  .stage{padding:40px 64px;gap:12px}
  .term{display:flex;align-items:center;gap:14px;padding-bottom:10px;border-bottom:1px solid rgba(250,249,247,.12);
    font-family:monospace;font-size:21px;color:#BDB4A4}
  .term .dots{display:flex;gap:7px}
  .term .dots i{width:11px;height:11px;border-radius:50%;background:rgba(205,168,96,.4)}
  .term .ttl{letter-spacing:.04em}
  .cols{display:grid;grid-template-columns:56px 1fr 340px 54px;gap:0 24px;margin:8px 0 2px;
    font-family:monospace;font-size:21px;letter-spacing:.1em;text-transform:uppercase;color:#BDB4A4}
  .row{display:grid;grid-template-columns:56px 1fr 340px 54px;gap:0 24px;align-items:center;
    padding:11px 0;border-top:1px solid rgba(250,249,247,.12)}
  .row:last-child{border-bottom:1px solid rgba(250,249,247,.12)}
  .idx{font-family:monospace;font-size:22px;color:#CDA860}
  .repo{font-size:26px;font-weight:600;letter-spacing:-.01em}
  .t{font-family:monospace;font-size:21px;color:#BDB4A4}
  .tick{justify-self:end;width:30px;height:30px}
  .tick circle{fill:none;stroke:rgba(205,168,96,.35);stroke-width:2}
  .tick path{fill:none;stroke:#CDA860;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
  .total{display:flex;align-items:center;gap:16px;margin-top:14px;font-size:26px;font-weight:600;color:#E8D5A8}
  .total .bar{flex:1;height:2px;background:rgba(250,249,247,.12);overflow:hidden}
  .total .bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#967337,#E2C47F);transform-origin:left;transform:scaleX(0)}
"""
    rows = "".join(
        f'<div class="row"><span class="idx">{i}</span><span class="repo">{name}</span>'
        f'<span class="t">{tests}</span>'
        f'<svg class="tick" viewBox="0 0 30 30"><circle cx="15" cy="15" r="13"/>'
        f'<path d="M8.5 15.5 13 20 21.5 10.5"/></svg></div>'
        for i, name, tests in t["rows"]
    )
    c1, c2, c3 = t["cols"]
    body = f"""<div class="term" id="term"><span class="dots"><i></i><i></i><i></i></span><span class="ttl">{t['bar']}</span></div>
<div class="cols"><span></span><span>{c1}</span><span>{c2}</span><span>{c3}</span></div>
<div id="rows">{rows}</div>
<div class="total" id="total"><span>{t['total']}</span><span class="bar"><i id="fill"></i></span></div>"""
    js = """
tl.from(".cols",{opacity:0,duration:.4},.45);
tl.from(".row",{opacity:0,x:-26,duration:.5,ease:"power2.out",stagger:.5},.6);
tl.from(".tick",{scale:0,transformOrigin:"50% 50%",duration:.42,ease:"back.out(2)",stagger:.5},.85);
tl.fromTo("#fill",{scaleX:0},{scaleX:1,duration:5.4,ease:"power1.inOut"},.7);
tl.from("#total",{opacity:0,y:14,duration:.5},5.4);
tl.to("#rows",{opacity:0,duration:.35},7.55);
tl.to(".total",{opacity:0,duration:.35},7.55);
"""
    return css, body, js, (1280, 720)


def _term(lines):
    return "".join(f'<div>{ln}</div>' for ln in lines)


def kipugrid(t):
    css = """
  .flow{display:flex;align-items:center;gap:20px;margin-top:12px}
  .orgs{display:flex;flex-direction:column;gap:12px}
  .org{width:252px;padding:16px 20px;border:1px solid rgba(250,249,247,.16);border-radius:12px;background:rgba(22,19,13,.85)}
  .org b{display:block;font-size:24px}.org span{display:block;font-family:monospace;font-size:21px;color:#BDB4A4;margin-top:4px}
  .arrow{font-family:monospace;font-size:28px;color:#8E8576}
  .gate{width:106px;padding:24px 0;text-align:center;border:1px solid rgba(205,168,96,.6);border-radius:12px;
    background:rgba(205,168,96,.08);font-family:monospace;font-size:21px;line-height:1.35;color:#CDA860;letter-spacing:.05em}
  .db{width:272px;padding:22px;border-radius:14px;border:1px solid rgba(205,168,96,.5);
    background:linear-gradient(160deg,#1c1811,#0f0d09)}
  .db b{font-size:25px}.db span{display:block;font-family:monospace;font-size:21px;color:#BDB4A4;margin-top:6px}
  .term{margin-top:26px;font-family:monospace;font-size:22px;line-height:1.7;color:#BDB4A4}
  .term div{opacity:0}.term div:last-child{color:#E8D5A8;font-weight:600}
"""
    body = f"""<h2 id="h">{t['h']}</h2><p class="sub">{t['sub']}</p>
<div class="flow">
  <div class="orgs"><div class="org" id="oa"><b>{t['orgs'][0]}</b><span>org A</span></div><div class="org" id="ob"><b>{t['orgs'][1]}</b><span>org B</span></div></div>
  <span class="arrow" id="ar1">→</span>
  <div class="gate" id="gate">FORCE<br>RLS</div>
  <span class="arrow" id="ar2">→</span>
  <div class="db" id="db"><b>{t['db'][0]}</b><span>{t['db'][1]}</span></div>
</div>
<div class="term" id="term">{_term(t['lines'])}</div>"""
    js = """
tl.from("#h",{y:28,opacity:0,duration:.6,ease:"power3.out"},.15);
tl.from(".sub",{opacity:0,y:10,duration:.45},.35);
tl.from("#oa",{opacity:0,x:-24,duration:.5},.5);
tl.from("#ob",{opacity:0,x:-24,duration:.5},.72);
tl.from("#ar1",{opacity:0,duration:.3},.95);
tl.from("#gate",{scaleY:0,transformOrigin:"50% 0%",duration:.5,ease:"power2.out"},1.1);
tl.from("#ar2",{opacity:0,duration:.3},1.4);
tl.from("#db",{opacity:0,x:26,duration:.5},1.55);
tl.to("#gate",{boxShadow:"0 0 46px rgba(205,168,96,.55)",yoyo:true,repeat:3,duration:.45},2.2);
tl.to(".term div",{opacity:1,duration:.35,stagger:.55},3.2);
"""
    return css, body, js


def foliopress(t):
    css = """
  .fp{display:flex;align-items:center;gap:26px;margin-top:10px}
  .json{width:320px;display:flex;flex-direction:column;gap:8px}
  .jl{display:flex;justify-content:space-between;padding:10px 16px;border:1px solid rgba(250,249,247,.14);
    border-radius:8px;background:rgba(22,19,13,.85);font-family:monospace;font-size:21px;color:#BDB4A4}
  .jl span{color:#CDA860}
  .mid{font-family:monospace;font-size:21px;color:#8E8576;text-align:center;line-height:1.5}
  .mid b{display:block;color:#CDA860;font-size:23px}
  .pages{position:relative;flex:1;height:330px}
  .page{position:absolute;right:0;top:0;width:258px;height:318px;border-radius:10px;background:#ECE6DA;
    box-shadow:0 18px 40px rgba(0,0,0,.45);transform:rotate(calc(var(--i) * 2deg)) translate(calc(var(--i) * 12px), calc(var(--i) * 9px))}
  .page::before{content:'';position:absolute;left:30px;right:30px;top:68px;bottom:34px;opacity:.5;
    background:repeating-linear-gradient(180deg,#C9BFAE 0 7px,transparent 7px 27px)}
  .page::after{content:'';position:absolute;left:30px;top:32px;width:96px;height:10px;border-radius:5px;background:#CDA860}
  .chips{position:absolute;left:0;bottom:0;display:flex;gap:10px}
  .chips .chip{font-size:21px}
  .term{margin-top:20px;font-family:monospace;font-size:21px;line-height:1.65;color:#BDB4A4}
  .term div{opacity:0}
"""
    body = f"""<h2 id="h">{t['h']}</h2><p class="sub">{t['sub']}</p>
<div class="fp">
  <div class="json" id="json">{''.join(f'<div class="jl"><span>blocks[{i}]</span>{b}</div>' for i, b in enumerate(t['blocks']))}</div>
  <div class="mid" id="mid">→<b>typst</b>compile</div>
  <div class="pages" id="pages">
    <div class="page" style="--i:2"></div><div class="page" style="--i:1"></div><div class="page" style="--i:0"></div>
    <div class="chips">{''.join(f'<span class="chip">{c}</span>' for c in t['chips'])}</div>
  </div>
</div>
<div class="term" id="term">{_term(t['lines'])}</div>"""
    js = """
tl.from("#h",{y:28,opacity:0,duration:.6,ease:"power3.out"},.15);
tl.from(".sub",{opacity:0,y:10,duration:.45},.35);
tl.from(".jl",{opacity:0,x:-22,duration:.4,stagger:.18},.55);
tl.from("#mid",{opacity:0,duration:.4},1.5);
tl.from(".page",{opacity:0,y:24,rotate:0,duration:.55,stagger:.2,ease:"power2.out"},1.8);
tl.from(".chips .chip",{opacity:0,y:12,duration:.35,stagger:.15},2.9);
tl.to(".term div",{opacity:1,duration:.35,stagger:.5},3.4);
"""
    return css, body, js


def bridgemind(t):
    css = """
  .q{display:inline-block;margin-top:8px;padding:14px 22px;border:1px solid rgba(250,249,247,.18);
    border-radius:12px;background:rgba(22,19,13,.85);font-size:23px;color:#E8D5A8}
  .router{width:150px;margin:20px auto 14px;padding:12px 0;text-align:center;border:1px solid rgba(205,168,96,.55);
    border-radius:10px;font-family:monospace;font-size:21px;color:#CDA860;background:rgba(205,168,96,.08)}
  .branches{display:flex;gap:12px;justify-content:center}
  .branches .chip{font-size:21px;opacity:0}
  .branches .chip.on{border-color:#CDA860;color:#E8D5A8;background:rgba(205,168,96,.12)}
  .flow{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:24px}
  .gate{padding:14px 18px;border:1px solid rgba(205,168,96,.55);border-radius:10px;font-family:monospace;
    font-size:21px;color:#CDA860;background:rgba(205,168,96,.07)}
  .db{padding:14px 18px;border-radius:10px;border:1px solid rgba(250,249,247,.16);background:rgba(22,19,13,.85);
    font-family:monospace;font-size:21px;color:#BDB4A4}
  .cite{padding:14px 18px;border-radius:10px;border:1px dashed rgba(205,168,96,.45);
    font-family:monospace;font-size:21px;color:#CDA860}
  .arrow{font-family:monospace;font-size:24px;color:#8E8576}
"""
    body = f"""<h2 id="h">{t['h']}</h2><p class="sub">{t['sub']}</p>
<div style="text-align:center"><span class="q" id="q">“¿Cuántos pedidos cerrados este mes?”</span></div>
<div class="router" id="router">intent router</div>
<div class="branches">{''.join(f'<span class="chip{" on" if b == "rpc_query" else ""}" id="b{i}">{b}</span>' for i, b in enumerate(t['branches']))}</div>
<div class="flow" id="flow"><span class="gate">WHITELIST</span><span class="arrow">→</span><span class="db">rpc_summary_by_status()</span><span class="arrow">→</span><span class="cite">{t['cite'][0]}<br>{t['cite'][1]}</span></div>"""
    js = """
tl.from("#h",{y:28,opacity:0,duration:.6,ease:"power3.out"},.15);
tl.from(".sub",{opacity:0,y:10,duration:.45},.35);
tl.from("#q",{opacity:0,y:14,duration:.45},.55);
tl.from("#router",{opacity:0,scale:.9,duration:.45,ease:"back.out(1.5)"},1.1);
tl.fromTo(".branches .chip",{opacity:0,y:12},{opacity:1,y:0,duration:.35,stagger:.18},1.5);
tl.from("#flow",{opacity:0,y:18,duration:.5},2.6);
tl.to(".branches .chip.on",{boxShadow:"0 0 32px rgba(205,168,96,.35)",yoyo:true,repeat:3,duration:.4},3.2);
"""
    return css, body, js


def syncshell(t):
    css = """
  .win{margin-top:8px;border:1px solid rgba(250,249,247,.16);border-radius:12px;overflow:hidden;background:rgba(17,15,11,.92)}
  .wbar{display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid rgba(250,249,247,.12);
    font-family:monospace;font-size:21px;color:#8E8576;background:rgba(28,24,17,.9)}
  .dots{display:flex;gap:7px}.dots i{width:11px;height:11px;border-radius:50%;background:rgba(205,168,96,.4)}
  .rows{padding:14px 18px;display:flex;flex-direction:column;gap:10px}
  .r{display:flex;justify-content:space-between;font-family:monospace;font-size:21px;color:#BDB4A4;
    padding:10px 14px;border:1px solid rgba(250,249,247,.12);border-radius:8px;background:rgba(22,19,13,.7)}
  .r b{color:#CDA860}
  .pipe{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:22px}
  .pipe .chip{font-size:21px}
  .pipe i{font-style:normal;color:#8E8576}
  .badge{display:inline-block;margin-top:20px;padding:10px 18px;border-radius:999px;border:1px solid rgba(211,106,118,.5);
    color:#D36A76;font-family:monospace;font-size:21px;background:rgba(211,106,118,.08)}
"""
    steps = "".join(
        f'<span class="chip" id="s{i}">{s}</span>' + ('<i>→</i>' if i < len(t['steps']) - 1 else '')
        for i, s in enumerate(t['steps'])
    )
    body = f"""<h2 id="h">{t['h']}</h2><p class="sub">{t['sub']}</p>
<div class="win" id="win">
  <div class="wbar"><span class="dots"><i></i><i></i><i></i></span>syncshell · updater</div>
  <div class="rows">
    <div class="r" id="r1"><span>outbox · 12 eventos · idempotency_key</span><b>UUID ✓</b></div>
    <div class="r" id="r2"><span>paquete.zip · 8.4 MB</span><b>sha256 ✓</b></div>
  </div>
</div>
<div class="pipe" id="pipe">{steps}</div>
<div><span class="badge" id="badge">{t['badge']}</span></div>"""
    js = """
tl.from("#h",{y:28,opacity:0,duration:.6,ease:"power3.out"},.15);
tl.from(".sub",{opacity:0,y:10,duration:.45},.35);
tl.from("#win",{opacity:0,y:20,duration:.55},.55);
tl.from("#r1",{opacity:0,x:-18,duration:.4},1);
tl.from("#r2",{opacity:0,x:-18,duration:.4},1.35);
tl.from("#pipe .chip",{opacity:0,scale:.85,duration:.35,stagger:.22,ease:"back.out(1.6)"},2);
tl.from("#pipe i",{opacity:0,duration:.2,stagger:.22},2.1);
tl.from("#badge",{opacity:0,y:10,duration:.4},3.5);
"""
    return css, body, js


def pinlens(t):
    css = """
  .plan{position:relative;margin-top:12px;height:420px;border:1px solid rgba(205,168,96,.35);border-radius:12px;
    background:
      linear-gradient(rgba(205,168,96,.10) 1px,transparent 1px) 0 0/64px 64px,
      linear-gradient(90deg,rgba(205,168,96,.10) 1px,transparent 1px) 0 0/64px 64px,
      radial-gradient(circle at 70% 20%,#241c10,#0f0d09 70%);
    overflow:hidden}
  .pin{position:absolute;width:22px;height:22px;border-radius:50%;background:#CDA860;box-shadow:0 0 0 6px rgba(205,168,96,.18)}
  .pin::after{content:'';position:absolute;inset:-14px;border-radius:50%;border:2px solid rgba(205,168,96,.45)}
  .coord{position:absolute;left:22px;bottom:18px;font-family:monospace;font-size:22px;color:#E8D5A8}
  .workers{display:flex;gap:12px;margin-top:18px}
  .workers .chip{font-size:21px}
"""
    pins = [("22%", "30%"), ("62%", "26%"), ("44%", "62%"), ("74%", "70%")]
    dots = "".join(f'<span class="pin" id="p{i}" style="left:{x};top:{y}"></span>' for i, (x, y) in enumerate(pins))
    body = f"""<h2 id="h">{t['h']}</h2><p class="sub">{t['sub']}</p>
<div class="plan" id="plan">{dots}<span class="coord" id="coord">{t['coord']}</span></div>
<div class="workers" id="workers">{''.join(f'<span class="chip">{w}</span>' for w in t['workers'])}</div>"""
    js = """
tl.from("#h",{y:28,opacity:0,duration:.6,ease:"power3.out"},.15);
tl.from(".sub",{opacity:0,y:10,duration:.45},.35);
tl.from("#plan",{opacity:0,scale:.98,duration:.5},.55);
tl.from(".pin",{scale:0,transformOrigin:"50% 50%",duration:.45,ease:"back.out(2)",stagger:.35},1.1);
tl.from("#coord",{opacity:0,y:8,duration:.4},3);
tl.from(".workers .chip",{opacity:0,y:10,duration:.35,stagger:.18},3.4);
"""
    return css, body, js


def meshpulse(t):
    css = """
  .mesh{display:flex;align-items:center;justify-content:center;gap:26px;margin-top:4px}
  .mesh svg{width:440px;height:300px}
  .edge{stroke:#CDA860;stroke-width:2.5;fill:none}
  .dup{fill:rgba(211,106,118,.7)}
  .clean{fill:#CDA860}
  .arw{font-family:monospace;font-size:30px;color:#8E8576}
  .meta{display:flex;align-items:baseline;gap:14px;justify-content:center;margin-top:6px}
  .meta b{font-size:52px;color:#E8D5A8;font-variant-numeric:tabular-nums}
  .meta span{font-family:monospace;font-size:21px;color:#BDB4A4}
  .chips{display:flex;gap:12px;justify-content:center;margin-top:14px}
  .chips .chip{font-size:21px}
"""
    body = f"""<h2 id="h">{t['h']}</h2><p class="sub">{t['sub']}</p>
<div class="mesh">
  <svg viewBox="0 0 460 330" aria-hidden="true">
    <g id="left">
      <polyline class="edge" points="60,110 240,60 240,190 60,240 60,110"/>
      <polyline class="edge" points="240,60 420,110 420,240 240,290 240,190"/>
      <polyline class="edge" points="420,110 240,60"/><polyline class="edge" points="420,240 240,190"/>
      <circle class="dup" cx="60" cy="110" r="6"/><circle class="dup" cx="64" cy="114" r="6"/><circle class="dup" cx="240" cy="60" r="6"/>
      <circle class="dup" cx="244" cy="64" r="6"/><circle class="dup" cx="240" cy="190" r="6"/><circle class="dup" cx="236" cy="186" r="6"/>
      <circle class="dup" cx="60" cy="240" r="6"/><circle class="dup" cx="420" cy="110" r="6"/><circle class="dup" cx="416" cy="114" r="6"/>
    </g>
  </svg>
  <span class="arw" id="arw">→</span>
  <svg viewBox="0 0 460 330" aria-hidden="true">
    <g id="right">
      <polyline class="edge" points="60,110 240,60 240,190 60,240 60,110"/>
      <polyline class="edge" points="240,60 420,110 420,240 240,290 240,190"/>
      <polyline class="edge" points="420,110 240,60"/><polyline class="edge" points="420,240 240,190"/>
      <circle class="clean" cx="60" cy="110" r="5"/><circle class="clean" cx="240" cy="60" r="5"/><circle class="clean" cx="240" cy="190" r="5"/>
      <circle class="clean" cx="60" cy="240" r="5"/><circle class="clean" cx="420" cy="110" r="5"/><circle class="clean" cx="420" cy="240" r="5"/>
      <circle class="clean" cx="240" cy="290" r="5"/>
    </g>
  </svg>
</div>
<div class="meta"><b id="count">24</b><span>vértices</span></div>
<div class="chips">{''.join(f'<span class="chip">{c}</span>' for c in t['chips'])}</div>"""
    js = """
tl.from("#h",{y:28,opacity:0,duration:.6,ease:"power3.out"},.15);
tl.from(".sub",{opacity:0,y:10,duration:.45},.35);
tl.from("#left",{opacity:0,duration:.5},.55);
tl.from("#arw",{opacity:0,x:-12,duration:.35},1.4);
tl.from("#right",{opacity:0,duration:.5},1.7);
tl.from(".dup",{opacity:0,duration:.25,stagger:.06},1.9);
tl.to(".dup",{opacity:0,duration:.5,stagger:.05},2.9);
const C={v:24};
tl.to(C,{v:8,duration:1.1,ease:"power1.inOut",onUpdate:()=>{document.getElementById("count").textContent=Math.round(C.v);}},2.8);
tl.from(".chips .chip",{opacity:0,y:10,duration:.35,stagger:.16},3.9);
"""
    return css, body, js


def cloakreel(t):
    css = """
  .win{margin-top:10px;border:1px solid rgba(250,249,247,.16);border-radius:12px;overflow:hidden;background:rgba(17,15,11,.94)}
  .wbar{display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid rgba(250,249,247,.12);
    font-family:monospace;font-size:21px;color:#8E8576;background:rgba(28,24,17,.9)}
  .dots{display:flex;gap:7px}.dots i{width:11px;height:11px;border-radius:50%;background:rgba(205,168,96,.4)}
  .term{padding:22px 24px;font-family:monospace;font-size:22px;line-height:1.8;color:#BDB4A4}
  .term div{opacity:0}.term b{color:#D36A76;font-weight:600}
  .codes{display:flex;gap:12px;margin-top:20px}
  .codes span{padding:10px 16px;border-radius:8px;font-family:monospace;font-size:21px;border:1px solid rgba(250,249,247,.14)}
  .codes .ok{color:#CDA860;border-color:rgba(205,168,96,.5)}
  .codes .warn{color:#E8D5A8;border-color:rgba(205,168,96,.3)}
  .codes .err{color:#D36A76;border-color:rgba(211,106,118,.5)}
"""
    body = f"""<h2 id="h">{t['h']}</h2><p class="sub">{t['sub']}</p>
<div class="win" id="win">
  <div class="wbar"><span class="dots"><i></i><i></i><i></i></span>cloak-scan</div>
  <div class="term" id="term">
    <div>$ cloak-scan --denylist denylist.txt --target studio</div>
    <div>{t['lines'][0]}</div>
    <div>hit: <b>{t['lines'][1]}</b> · file.md:12</div>
    <div>{t['lines'][2]}</div>
  </div>
</div>
<div class="codes">{''.join(f'<span class="{c}">{code}</span>' for c, code in zip(("ok", "warn", "err"), t['codes']))}</div>"""
    js = """
tl.from("#h",{y:28,opacity:0,duration:.6,ease:"power3.out"},.15);
tl.from(".sub",{opacity:0,y:10,duration:.45},.35);
tl.from("#win",{opacity:0,y:18,duration:.55},.55);
tl.to("#term div",{opacity:1,duration:.35,stagger:.65},1.1);
tl.from(".codes span",{opacity:0,y:10,duration:.35,stagger:.18},3.6);
"""
    return css, body, js


def voicepilot(t):
    css = """
  .call{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px}
  .call .chip{font-size:22px}
  .call i{font-style:normal;font-size:22px;color:#8E8576}
  .tools{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:18px}
  .tools span{font-family:monospace;font-size:18px;color:#BDB4A4;padding:8px 12px;border:1px solid rgba(250,249,247,.14);
    border-radius:8px;background:rgba(22,19,13,.7)}
  .win{margin-top:18px;border:1px solid rgba(250,249,247,.16);border-radius:12px;overflow:hidden;background:rgba(17,15,11,.94)}
  .wbar{display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid rgba(250,249,247,.12);
    font-family:monospace;font-size:21px;color:#8E8576;background:rgba(28,24,17,.9)}
  .dots{display:flex;gap:7px}.dots i{width:11px;height:11px;border-radius:50%;background:rgba(205,168,96,.4)}
  .term{padding:16px 22px;font-family:monospace;font-size:21px;line-height:1.75;color:#BDB4A4}
  .term div{opacity:0}.term div:last-child{color:#E8D5A8}
  .badge{display:inline-block;margin-top:14px;padding:8px 16px;border-radius:999px;border:1px solid rgba(205,168,96,.5);
    color:#E8D5A8;font-family:monospace;font-size:20px;background:rgba(205,168,96,.08)}
"""
    steps = "".join(
        f'<span class="chip" id="s{i}">{st}</span>' + (f'<i id="a{i}">→</i>' if i < len(t['steps']) - 1 else '')
        for i, st in enumerate(t['steps'])
    )
    tools = "".join(f'<span>{tool}</span>' for tool in t['tools'])
    lines = "".join(f'<div>{line}</div>' for line in t['lines'])
    body = f"""<h2 id="h">{t['h']}</h2><p class="sub">{t['sub']}</p>
<div class="call" id="call">{steps}</div>
<div class="tools" id="tools">{tools}</div>
<div class="win" id="win">
  <div class="wbar"><span class="dots"><i></i><i></i><i></i></span>voicepilot · call.completed</div>
  <div class="term" id="term">{lines}</div>
</div>
<div><span class="badge" id="badge">{t['badge']}</span></div>"""
    js = """
tl.from("#h",{y:28,opacity:0,duration:.6,ease:"power3.out"},.15);
tl.from(".sub",{opacity:0,y:10,duration:.45},.35);
tl.from("#call .chip",{opacity:0,scale:.85,duration:.35,stagger:.28,ease:"back.out(1.6)"},.7);
tl.from("#call i",{opacity:0,duration:.2,stagger:.28},.85);
tl.from("#tools span",{opacity:0,y:10,duration:.32,stagger:.12},1.8);
tl.from("#win",{opacity:0,y:18,duration:.5},2.3);
tl.to("#term div",{opacity:1,duration:.3,stagger:.55},2.7);
tl.from("#badge",{opacity:0,y:10,duration:.4},4.9);
"""
    return css, body, js


BUILDERS = {"dropaudio": dropaudio, "reel-studio": reel, "monitoring": monitoring, "stabilization": stabilization,
            "voice": voice, "rif": rif, "bolsa": bolsa, "mesh": mesh, "flownet": flownet,
            "ecosistema": ecosistema, "kipugrid": kipugrid, "foliopress": foliopress,
            "bridgemind": bridgemind, "syncshell": syncshell, "pinlens": pinlens,
            "meshpulse": meshpulse, "cloakreel": cloakreel, "voicepilot": voicepilot}


# --- Hero: fondo de 12 s sin texto, en bucle continuo (el último cuadro empalma con el primero) ---

def hero():
    import math
    W, H, P = 1920, 1080, 480  # P = período horizontal de las señales

    def trace(y0, amp, seed):
        pts = []
        for x in range(0, W + P + 1, 6):
            v = math.sin(2 * math.pi * x / P * 2 + seed) * 0.6 + math.sin(2 * math.pi * x / P * 5 + seed * 2) * 0.25 + math.sin(2 * math.pi * x / P * 9) * 0.15
            pts.append(f"{x},{y0 + amp * v:.1f}")
        return " ".join(pts)

    traces = "".join(
        f'<polyline class="tr t{i}" points="{trace(y, a, s)}"/>'
        for i, (y, a, s) in enumerate([(300, 40, 0.3), (560, 70, 1.4), (820, 30, 2.2)])
    )
    nodes = [(1250, 260), (1520, 180), (1720, 380), (1460, 470), (1640, 640), (1330, 720), (1780, 820)]
    edges = [(0, 1), (1, 2), (0, 3), (3, 2), (3, 4), (4, 6), (3, 5), (5, 4), (2, 6)]
    edge_svg, pk_svg = [], []
    for i, (a, b) in enumerate(edges):
        (x1, y1), (x2, y2) = nodes[a], nodes[b]
        L = math.hypot(x2 - x1, y2 - y1)
        edge_svg.append(f'<line class="ed" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')
        pk_svg.append(f'<line class="pk" data-l="{L:.1f}" data-o="{(i * 0.37 % 1) * L:.1f}" data-k="{1 + i % 3}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" '
                      f'style="stroke-dasharray:22 {L - 22:.1f};stroke-dashoffset:{(i * 0.37 % 1) * L:.1f}"/>')
    node_svg = "".join(f'<circle class="nd" cx="{x}" cy="{y}" r="9"/><circle class="halo" cx="{x}" cy="{y}" r="9"/>' for x, y in nodes)

    return f"""<!doctype html>
<html lang="en"><head><meta charset="UTF-8" />
<meta name="viewport" content="width=1920, height=1080" />
<title>hero background</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<style>
  body {{ margin:0; background:#0C0B09; }}
  #root {{ position:relative; width:100%; height:100%; overflow:hidden;
    background:radial-gradient(ellipse at 75% 40%, #2b2011 0%, #0C0B09 60%); }}
  .grid {{ position:absolute; inset:-128px; opacity:.55;
    background-image:linear-gradient(rgba(205,168,96,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(205,168,96,.08) 1px,transparent 1px);
    background-size:64px 64px; }}
  .clip {{ position:absolute; inset:0; }}
  svg {{ position:absolute; inset:0; width:100%; height:100%; }}
  .tr {{ fill:none; stroke-width:2.2; stroke-linejoin:round; }}
  .t0 {{ stroke:rgba(205,168,96,.55); }} .t1 {{ stroke:rgba(226,196,127,.8); stroke-width:3; }} .t2 {{ stroke:rgba(211,106,118,.5); }}
  .ed {{ stroke:rgba(205,168,96,.28); stroke-width:2; }}
  .pk {{ stroke:#F0D79A; stroke-width:4; stroke-linecap:round; }}
  .nd {{ fill:#CDA860; }} .halo {{ fill:none; stroke:#CDA860; stroke-width:2; opacity:0; }}
  .sweep {{ position:absolute; top:0; bottom:0; width:220px; left:0;
    background:linear-gradient(90deg,transparent,rgba(205,168,96,.07),transparent); }}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-width="1920" data-height="1080" data-duration="12">
<section id="bg" class="clip" data-start="0" data-duration="12">
<div class="grid" id="grid"></div>
<svg viewBox="0 0 1920 1080"><g id="traces">{traces}</g>{''.join(edge_svg)}{''.join(pk_svg)}{node_svg}</svg>
<div class="sweep" id="sweep"></div>
</section></div>
<script>
const tl = gsap.timeline({{ paused: true }});
tl.fromTo("#grid",{{x:0,y:0}},{{x:-128,y:-64,duration:12,ease:"none"}},0);
tl.fromTo(".t0",{{x:0}},{{x:-{P},duration:12,ease:"none"}},0);
tl.fromTo(".t1",{{x:0}},{{x:-{2 * P},duration:12,ease:"none"}},0);
tl.fromTo(".t2",{{x:0}},{{x:-{P},duration:12,ease:"none"}},0);
document.querySelectorAll(".pk").forEach(el=>{{
  const L=+el.dataset.l, o=+el.dataset.o, k=+el.dataset.k;
  tl.fromTo(el,{{strokeDashoffset:o}},{{strokeDashoffset:o-k*L,duration:12,ease:"none"}},0);
}});
document.querySelectorAll(".halo").forEach((el,i)=>{{
  tl.fromTo(el,{{attr:{{r:9}},opacity:.7}},{{attr:{{r:34}},opacity:0,duration:2,ease:"power1.out",repeat:2,repeatDelay:2}},(i*0.6)%2);
}});
tl.fromTo("#sweep",{{x:-220}},{{x:1920,duration:6,ease:"none",repeat:1}},0);
window.__timelines["main"] = tl;
</script></body></html>
"""


root = Path(__file__).parent
(root / "hero").mkdir(exist_ok=True)
(root / "hero" / "index.html").write_text(hero(), encoding="utf-8")
print("escrito", root / "hero" / "index.html")

for name, per_lang in T.items():
    for lang, t in per_lang.items():
        out = BUILDERS[name](t)
        css, body, js = out[:3]
        w, h = out[3] if len(out) > 3 else (1280, 800)
        d = root / name / lang
        d.mkdir(parents=True, exist_ok=True)
        (d / "index.html").write_text(HEAD.format(lang=lang, title=f"{name} {lang}", css=css, body=body, js=js, w=w, h=h), encoding="utf-8")
        print("escrito", d / "index.html")
