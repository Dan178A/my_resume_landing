# Entrevista Nortal — (EG0076) Senior Python Engineer

**Lunes 16 nov 2026 · 1:00–1:30 pm (GMT-4, Caracas) · Microsoft Teams**
Entrevistadora: **Daniela Toscano**, Senior IT Recruiter (Ecuador). Link de Teams en el correo "Nortal Interview Confirmation" del 13 nov.
Aviso: la llamada puede grabarse y usan **Metaview** para tomar notas → habla claro y estructurado.

---

## 1. Qué tipo de entrevista es
30 minutos con una recruiter = **screening**: encaje general, inglés, motivación, disponibilidad, salario y validar lo que respondiste por correo. No es la técnica profunda (esa suele venir después con un ingeniero, a veces con take-home + entrevista técnica de ~1 h).
**Asume que será en inglés** (la oferta pide inglés avanzado para clientes de EE. UU.), aunque ella hable español.

## 2. La empresa en 1 minuto
- **Nortal**: consultora tecnológica de origen estonio (~25 años), conocida por gobierno digital (e-Estonia) y transformación digital/cloud/IA para empresas y sector público.
- **Jul 2025 compró Nearsure** (EE. UU., talento en ~18 países de LATAM, ~600 personas) — su mayor adquisición. Por eso los correos de Greenhouse aún dicen "Nearsure". El modelo: **nearshore desde LATAM para clientes de EE. UU.**
- Cultura que anuncian: autonomía, foco en resultados, sin micromanagement, artesanía técnica y trabajo en equipo.

## 3. El rol (oferta EG0076)
- Apps **cloud-native en Python**, APIs y microservicios, **authN/authZ**, despliegues en **contenedores y serverless (AWS preferido)**, unit tests, SQL, Git (GitLab/GitHub), Agile.
- Requisitos: título universitario en CS/ingeniería o afín, inglés avanzado.
- Extra: **Technical Interviewer Program** → harás entrevistas técnicas a candidatos para tu cuenta y otras.
- Cliente no revelado → pregúntalo.

## 4. Lo que ya les dijiste (sé consistente)
| Tema | Tu respuesta del 11 nov |
|---|---|
| Python | 5 años en producción; FastAPI (orquestador offline-first), PyQt5 IoT industrial, NumPy/SciPy/OpenCV |
| AWS | Migración de monolitos a microservicios; EC2, S3, RDS, Lambda, CodePipeline |
| APIs | REST, gRPC, WebSocket (FastAPI, NestJS, Express); latencia 200–500 ms → 1–10 ms, −95 % ancho de banda |
| Auth | JWT, OAuth2, Postgres RLS |
| Deploy | Docker, GitHub Actions, GitLab CI, CodePipeline, Lambda, Vercel |
| Tests/SQL | pytest/unittest; PostgreSQL, MySQL, MariaDB |
| Equipo | Build & release de equipo de ~14 personas, ~2.000 commits |
| Salario | **USD 2.500/mes** como contratista (abierto a EOR tipo Deel) |
| Inglés | B2, 5 años con equipo en Canadá |

## 5. Pitch de 60–90 s (practícalo en voz alta)
> "I'm a backend engineer with about five years of production Python. Most recently I worked with a Canada-based team where I led the move from legacy monoliths to cloud-native microservices on AWS — EC2, RDS, S3, Lambda and a full CodePipeline setup. I build APIs with FastAPI and Node, and I care a lot about performance: I redesigned a real-time layer with WebSockets that cut latency from a few hundred milliseconds to under ten. I've handled auth end-to-end — JWT, OAuth2, and row-level security in Postgres — and I owned build and release for a team of around fourteen people. What attracts me to Nortal is the combination of cloud-native Python work with US clients and a company that's growing fast in LATAM after the Nearsure acquisition."

## 6. Preguntas probables y cómo enfocarlas (método STAR, ~1–2 min cada una)
1. **Tell me about yourself** → el pitch.
2. **Why Nortal / why this role?** → Python + AWS + microservicios es justo tu stack; modelo nearshore con clientes de EE. UU.; crecer en una empresa grande con proyectos de alto impacto (gobierno digital, IA).
3. **Most challenging project** → la migración monolito → microservicios o la capa WebSocket (problema, decisión, resultado medible).
4. **Auth experience** → cómo emites/validas JWT, refresh tokens, scopes/roles OAuth2, por qué RLS para multi-tenant.
5. **Container vs serverless — when each?** → Lambda para cargas event-driven/intermitentes; contenedores (ECS/EKS) para servicios de larga vida, latencia estable, cold starts.
6. **Testing** → pytest, fixtures, mocks, tests de integración con BD; cobertura en CI.
7. **Working in Agile / remote with US teams** → 5 años con Canadá, async, Jira, code reviews, overlap horario.
8. **Technical Interviewer Program — would you be comfortable interviewing candidates?** → Sí; menciona que liderabas releases/revisiones de código y que te gusta evaluar con problemas prácticos y criterios claros.
9. **Bachelor's degree?** → ten clara tu respuesta (título, estado o equivalencia en experiencia).
10. **Availability / notice period / start date** → ten una fecha concreta.
11. **Salary** → ya diste USD 2.500. Si preguntan de nuevo, confírmalo o di que lo mantienes abierto según beneficios. (Ojo: para "Senior" en LATAM suele estar por debajo del mercado; si quieres subirlo, este es el último momento fácil: "based on the full scope of the role I'd be comfortable in the range of X–Y").
12. **English** → la llamada misma es la prueba: frases cortas, sin prisa.

## 7. Repaso técnico rápido (por si hace preguntas de filtro)
- Python: GIL, async/await vs threads, generators, decorators, context managers, type hints, dataclasses/Pydantic.
- FastAPI: dependencies, Pydantic v2, middleware, OAuth2PasswordBearer, background tasks.
- AWS: Lambda (cold start, timeouts, layers), API Gateway, ECS/Fargate vs Lambda, IAM least-privilege, Cognito, SQS/SNS, RDS vs DynamoDB.
- Microservicios: idempotencia, retries/backoff, circuit breaker, comunicación sync vs async, observabilidad.
- SQL: índices, EXPLAIN, transacciones/aislamiento, N+1.

## 8. Preguntas para hacerle a Daniela
1. Which client/industry is this project for, and what does the team look like (size, time zone overlap)?
2. What are the next steps in the process — technical interview, take-home?
3. How does the Technical Interviewer Program work in practice (hours per week)?
4. Is the contract as an independent contractor or through an EOR?
5. What would success look like in the first 90 days?

## 9. Checklist del lunes
- [ ] Probar Teams (audio, cámara, conexión) 15 min antes; entrar 2–3 min antes.
- [ ] CV EN abierto + este archivo + la oferta en otra pestaña.
- [ ] Fondo limpio, buena luz, agua.
- [ ] Nombre/fecha de inicio/salario claros.
- [ ] Al terminar: correo de agradecimiento corto a Daniela.

## Notas
- El 28 oct otra recruiter (Karielma Gonzalez) descartó una postulación previa "por falta de dominio técnico en las tecnologías principales". Este rol está muy alineado con tu stack Python/AWS; si sale el tema, enfócate en Python + AWS en producción.
- Fuentes: correos de Nortal (11–13 nov), [oferta EG0076](https://job-boards.greenhouse.io/nortal/jobs/5286444007), [Nortal adquiere Nearsure](https://nortal.com/news/nortal-acquires-nearsure-a-u.s.-based-technology-solutions-company).
