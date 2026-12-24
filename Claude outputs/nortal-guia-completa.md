# Guía completa: Nortal · (EG0076) Senior Python Engineer

**Lunes 16 nov 2026 · 1:00–1:30 pm (Caracas, GMT-4) · Microsoft Teams**
Entrevistadora: **Daniela Toscano**, Senior IT Recruiter (Ecuador). La llamada puede grabarse y usan Metaview para las notas.

Documentos de apoyo: [notas adhesivas](nortal-sticky-notes.html) · [trayectoria y renuncia](trayectoria-y-renuncia-nortal.md) · [preparación inicial](entrevista-nortal-2026-11-16.md)

---

## Parte 1: Tus datos

### Ficha rápida
| | |
|---|---|
| Nombre | Daniel Alejandro Silva Rojas ("Daniel Silva") |
| Ubicación | Caracas, Venezuela · 100 % remoto |
| Perfil | Backend / Systems Engineer · 5 años en producción |
| Lenguajes | Python, TypeScript, Rust, C++, JavaScript, SQL |
| Inglés | B2 profesional · 5 años de trabajo diario con equipo en Canadá |
| Título | **B.Sc. Computer Science**, LUZ-IUTA (Universidad del Zulia), abril 2025 · TSU Informática 2018–2021 |
| Contratación | Contratista (W-8BEN) o EOR (Deel) |
| Salario dicho | USD 2.500/mes |
| Último empleo | Ea2technology, renunciaste en sep 2026 |

### Experiencia
**Ea2technology (Canadá) · Lead Performance & Systems Engineer · jul 2021 – sep 2026**
- WebSocket full-duplex para telemetría en tiempo real (Digital Twin): **200–500 ms → 1–10 ms**, **−95 % de ancho de banda**.
- Migración de **monolitos a microservicios en AWS** (EC2, S3, RDS, Lambda, CodePipeline).
- App **Python/PyQt5** que controla hardware IoT industrial, **5 años en campo** sin soporte técnico en sitio.
- Plataforma web industrial (Nuxt/Vue, Express/TS, MySQL, AWS): fundaste el repositorio y eras el punto de integración de **~14 personas, ~2.000 commits**.
- Ecosistema **offline-first** con orquestador en Python, transcripción de audio con IA usando **FastAPI** y CI/CD con GitHub Actions.
- Series de tiempo industriales con Polars y SciPy.

**VIAAC · Senior Software Engineer (contrato) · ene 2023 – jul 2025**
- **NestJS + Docker** con GitLab CI, GitHub Actions y AWS CodePipeline.
- Proceso de nubes de puntos de **12–14 h → 5 h**.
- Estabilización de video (optical flow, FlowNet, OpenCV); auditorías de rendimiento en Rust, C++ y Python (PyO3).

**DropAudio CCS · producto propio · 2021 – hoy**
- E-commerce en producción con Nuxt 3 + Supabase y más de 120 reseñas.
- Integración con **Mercado Libre**: **OAuth 2.0 → webhook → cola en Postgres → worker → API**. Precios recalculados 3 veces al día y stock sincronizado.

### Encaje con lo que pide la oferta
| Requisito | Tú | Nivel |
|---|---|---|
| Python | 5 años en producción, FastAPI, PyQt5, data | ✅ fuerte |
| Cloud-native / AWS | migración a microservicios, EC2/S3/RDS/Lambda/CodePipeline | ✅ bueno |
| APIs y microservicios | REST, gRPC, WebSocket, FastAPI, NestJS, Express | ✅ fuerte |
| Auth | JWT, OAuth2, Postgres RLS, OAuth con Mercado Libre | ✅ bueno |
| Contenedores / serverless | Docker, Lambda, Vercel, CI/CD | ✅ bueno |
| Unit tests + SQL | pytest, Postgres/MySQL | ✅ suficiente |
| Git + Agile | GitHub, GitLab, Jira, release de un equipo de 14 | ✅ fuerte |
| Título universitario | B.Sc. 2025 | ✅ |
| **Inglés avanzado** | **B2** | ⚠️ el punto a vigilar |

---

## Parte 2: Preguntas probables con respuesta modelo

> Las respuestas en inglés son **ejemplos**. No las memorices palabra por palabra: quédate con las **frases en negrita** y dilo a tu manera. Lo que más te ayuda son las frases cortas.

### A. Presentación y motivación

**1. Tell me about yourself.**
> "Sure! **I'm a backend engineer, and I've been working with Python in production for about five years**, mostly with a Canada-based company called Ea2technology. **I started building** data visualization tools and processing large 3D point clouds. **Over time I moved into backend and architecture.** **The biggest project was leading the migration from a monolith to microservices on AWS.** I also built a real-time WebSocket layer that cut latency from a few hundred milliseconds to under ten. Day to day I use Python, FastAPI, PostgreSQL, Docker and AWS. **So this role is a really good match for me.**"

**2. Why are you looking for a new opportunity? / What happened with your last job?**
> "**I decided to resign in September after five years.** I'm proud of what I built there, but **I wanted new challenges**: a bigger company, cloud-native projects and international clients. **I left on good terms** and handed over my work properly. Since then I've kept coding: I built a Mercado Libre integration that runs in production."

**3. Why Nortal? What do you know about us?**
> "Nortal has more than 25 years in digital transformation and is well known for **digital government in Estonia**. I also know you **acquired Nearsure** last year and you're growing in Latin America with US clients. And **the stack in this role is exactly mine**: Python, APIs, microservices and AWS."

**4. What are you looking for in your next role?**
> "**A backend role with Python and cloud**, in a team with good engineering practices, where I can contribute from day one and keep growing as a senior engineer."

### B. Experiencia técnica (validan tu correo)

**5. Tell me about the AWS migration. What was your role and the result?**
> "**We had a legacy monolith** that was hard to scale and to deploy. **I led the split into services**: I defined the boundaries, containerized them with Docker, and set up the pipeline with AWS CodePipeline. We used EC2 for the services, RDS for the databases, S3 for files, and Lambda for event-driven tasks. **The result was** faster, safer deployments, and we could scale each part independently."

**6. Which AWS services have you used?**
> "**EC2** for application servers, **RDS** for PostgreSQL and MySQL, **S3** for files and data, **Lambda** for event-driven tasks, and **CodePipeline** with CodeCommit, CodeBuild and CodeDeploy for CI/CD."
> ⚠️ Si te preguntan por uno que no usaste (ECS, EKS, Cognito, DynamoDB): *"I haven't used it in production, but I understand what it's for, and I learn fast."*

**7. Tell me about an API you built.**
> "**I built a sync orchestrator with FastAPI** for an offline-first system. The clients worked on plant floors without internet, **so the API had to reconcile local data with the cloud** when the connection came back. I designed the endpoints, the validation with Pydantic, and the database model. I also built REST and WebSocket services with NestJS and Express."

**8. How did you implement authentication and authorization?**
> "**Authentication is who you are; authorization is what you can do.** I used **JWT** with expiration and refresh tokens for login, **OAuth2** with scopes and roles, and **row-level security in PostgreSQL**, so each client could only see its own data. In my own product I implemented the **OAuth 2.0 flow with Mercado Libre**, with token refresh and webhooks."

**9. Containers or serverless? How did you deploy?**
> "**Docker for every service**, with CI/CD in GitHub Actions, GitLab CI or AWS CodePipeline. **I use containers for long-running services and Lambda for event-driven tasks**, like processing a file when it's uploaded."

**10. How do you test your Python code?**
> "**With pytest**: unit tests for the business logic, fixtures, and **mocks for external services**. **The tests run in the CI pipeline before every deploy.**"

**11. What's the most challenging problem you've solved?**
> "**A real-time telemetry system** for industrial monitoring. The data was slow because we used polling, around 200 to 500 milliseconds. **I redesigned it with full-duplex WebSockets**, and **latency went down to 1 to 10 milliseconds**, with up to **95% less bandwidth**."

### C. Equipo y forma de trabajar

**12. Describe your team and your role.**
> "**About fourteen people**, working remotely with Canada. I was the lead for performance and systems, and **I owned the build and release cycle**. Day to day: daily meetings, tasks in Jira or Trello, and code reviews."

**13. How do you work with a remote team in another time zone?**
> "**I've done it for five years.** I write clearly, **I flag blockers early**, I document my decisions, and I make good use of the overlapping hours."

**14. A disagreement with a teammate or manager?** *(cuéntalo con tu caso real)*
> Estructura: "**We disagreed about** [decisión técnica]. **I proposed** testing both options / measuring. **The data showed** … **We went with** … and **I learned** to back my opinions with data."

**15. A mistake you made?** *(cuéntalo con tu caso real)*
> Estructura: "**Once** [un bug llegó a producción / estimé mal]. **I fixed it quickly**, and **after that I added** [tests / review / una alerta], so it didn't happen again."

**16. This role includes interviewing candidates. How would you evaluate a Python engineer?**
> "**With a practical problem**, close to the real work. I'd look at how they think, how they test their code, and how they explain decisions, **using the same clear criteria for everyone**."

### D. Logística

**17. Do you have a degree?** → "**Yes, a Bachelor's in Computer Science** from the University of Zulia. I graduated in 2025."
**18. When could you start?** → "**I can start** [immediately / in X weeks]." *(decide la fecha)*
**19. Salary expectations?** → Ver la Parte 4.
**20. How would you rate your English?** → "**B2, professional.** I've worked in English every day for five years. I'm comfortable in meetings, and I keep improving."
**21. Other processes?** → "**Yes, a couple, but Nortal is one of my top options.**"
**22. Questions for me?**
- "Which **client and industry** is this for, and what does the team look like?"
- "What are the **next steps** in the process?"
- "How does the **Technical Interviewer Program** work in practice?"
- "Is it as a **contractor or through an EOR**?"

### Frases salvavidas
- "Good question, let me think for a second."
- "Let me give you a concrete example."
- "Could you repeat the last part, please?"
- "What I mean is…"

---

## Parte 3: ¿Qué posibilidades tengo? (análisis honesto)

> ⚠️ No existen datos oficiales de la tasa de aprobación de Nortal. Las cifras son **estimaciones mías** a partir de cómo funcionan normalmente estos procesos (empresa de nearshore, recruiter, luego técnica y luego cliente) y de tu perfil frente a la oferta. Tómalas como una referencia, no como una garantía.

### Lo que juega a tu favor
1. **Te buscaron ellos.** Daniela te escribió y después de leer tus respuestas te pasó a entrevista. Ya superaste el filtro del CV, que es donde se cae la mayoría.
2. **Tu stack calza casi 1 a 1** con la oferta: Python, APIs, AWS, auth y Docker.
3. **Tienes resultados con números** (WebSocket, 13 h → 5 h, 14 personas), que es lo que convence a un recruiter.
4. **Tienes el título** que exigen.
5. **Tu salario es competitivo para ellos.** USD 2.500 está por debajo de lo normal para un senior en LATAM, así que no te van a descartar por caro.

### Lo que juega en contra
1. **El inglés:** la oferta pide "advanced" porque trabajarás con clientes de EE. UU. B2 puede alcanzar, pero depende de **cómo suenes**, no del número que digas.
2. **AWS a fondo:** tu experiencia es real pero más de EC2, RDS y CodePipeline. Si el cliente usa mucho ECS, EKS o Cognito, en la técnica te pueden apretar.
3. **El descarte de octubre:** fue otro puesto, pero confirma que Nortal filtra fuerte en lo técnico.
4. **El salario bajo puede jugar en contra:** algunos recruiters leen "senior que pide poco" como "quizás no tan senior". No es grave, pero existe.

### Mis estimaciones
| Etapa | Probabilidad estimada |
|---|---|
| **Pasar esta llamada con la recruiter** | **~55–70 %** |
| Pasar la entrevista técnica (si llegas) | ~45–60 % |
| Pasar la entrevista con el cliente (si la hay) | ~50–65 % |
| **Recibir oferta, mirando desde hoy** | **~15–25 %** |

Un 15–25 % de llegar a oferta desde la primera llamada es **bueno**. En un proceso típico, desde la primera llamada solo 1 de cada 8 o 10 candidatos termina recibiendo oferta. Tu perfil está por encima del promedio para este puesto.

### ¿Y si la entrevista es en español o en inglés B2?

**Si Daniela la hace en español:**
- Tu probabilidad de pasar **esta** llamada sube (~70–80 %), porque te expresas mejor y se nota tu experiencia.
- **Pero el inglés no desaparece:** lo van a evaluar igual en la técnica o con el cliente estadounidense. Así que la probabilidad total de oferta **casi no cambia**; solo se mueve el momento en que te evalúan el inglés.
- Es habitual que la recruiter haga **una parte en español y luego cambie al inglés** ("let's switch to English for a few minutes"). **Prepárate para ese cambio.** Si pasa, no es mala señal: es parte del proceso.

**Si la hace en inglés y respondes con un B2 claro:**
- **~55–65 %** de pasar esta etapa.
- A un recruiter le importa que **te entiendan sin esfuerzo**, no la gramática perfecta. Un B2 con frases cortas, seguras y con ejemplos concretos **suele aprobar**.
- Un B2 que se traba, responde con monosílabos o no entiende las preguntas **suele no aprobar**, aunque el perfil técnico sea excelente.

**Qué hace subir tu probabilidad hoy:**
| Haces esto | Efecto |
|---|---|
| Frases cortas y seguras, sin intentar sonar "perfecto" | ⬆️⬆️ mucho |
| Un número concreto en cada respuesta técnica | ⬆️⬆️ |
| Si no entiendes, pides que repitan (en vez de adivinar) | ⬆️ |
| Respuestas de 1–2 minutos, no de 5 | ⬆️ |
| Muestras entusiasmo por el puesto | ⬆️ |
| Explicaciones largas o pedir perdón por tu inglés | ⬇️ |
| Hablar mal del trabajo anterior | ⬇️⬇️ |

**Nunca digas** "sorry for my English". Di: *"English is my second language, so if anything isn't clear, just let me know."* Suena profesional y seguro.

---

## Parte 4: El salario (decide antes de la 1:00 pm)

Ya escribiste **USD 2.500/mes**. Tienes dos caminos:

- **Mantenerlo:** cero riesgo en esta etapa y te hace muy competitivo. Te puede dejar ganando menos que tus compañeros durante mucho tiempo.
- **Ajustarlo con argumento** (este es el último momento fácil para hacerlo):
  > "When I first answered, I gave a quick number. After reviewing the full scope of the role, with AWS, microservices, and the technical interviewer responsibilities, **I'd be more comfortable in the range of 3,000 to 3,500 USD per month**. But I'm flexible, and the overall opportunity matters most to me."

Si ajustas, hazlo **solo si te preguntan** por el salario y con calma. Si no sale el tema, no lo menciones tú.

---

## Parte 5: Checklist final
- [ ] Elegir la versión de la renuncia (Parte 2, pregunta 2) y usarla siempre igual
- [ ] Rellenar en las notas adhesivas: fecha de inicio, desacuerdo y error
- [ ] Decidir el salario (Parte 4)
- [ ] Decir en voz alta las respuestas 1, 2, 5, 8 y 11, dos veces cada una
- [ ] Probar Teams 15 min antes · agua · buena luz · notas al lado
- [ ] Después: correo corto de agradecimiento a Daniela
