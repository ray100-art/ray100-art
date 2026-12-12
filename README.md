# Hi, I'm Brian Ndung'u

**Full-Stack Software Engineer · AI & Machine Learning** · Computer Science, Chuka University · Kenya 🇰🇪

Good engineering starts with understanding the problem before choosing the stack. I build across
web, mobile, desktop, systems and applied AI, choosing languages and tools for performance,
maintainability and architectural fit rather than habit. I ship software end to end: data model,
backend, interface, payments, tests and deployment.

[Portfolio](https://briandungu.github.io/) ·
[LinkedIn](https://www.linkedin.com/in/brian-ndung-u-7a0a31345/) ·
[Email](mailto:ndungub058@gmail.com) ·
[WhatsApp](https://wa.me/254113544825) ·
[CV](https://briandungu.github.io/Brian-Ndungu-CV.pdf)

**Experience:** Software Engineer, Global Solutions (UK, remote), May 2026 to present ·
Software Engineer Intern, Ministry of Health, Kenya, May to Aug 2026

---

## Featured work (all live)

### [Sokoni](https://github.com/briandungu/SokoniApp): shopping app for Android and the web
One TypeScript codebase shipped as an Android app and a website. 266 products across 14 categories,
flash deals, search, wishlist, cart, checkout, order tracking, returns and reviews, plus an admin
console for stock, orders and sales. Business rules such as stock limits and unpaid-order expiry are
enforced in the database with row-level security.
[Live site](https://sokonikenya.netlify.app) · [Download for Android](https://github.com/briandungu/SokoniApp/releases/latest/download/Sokoni.apk)
`React Native` `Expo Router` `TypeScript` `Supabase` `PostgreSQL` `Edge Functions`

### [ParkNairobi](https://github.com/briandungu/Park-Nairobi-Backend): smart parking for Kenyan towns
Find a free bay on a live map, hold it for 15 minutes and pay with **M-Pesa**. Bay status comes
straight from sensor entry/exit events and reaches every open map in real time over WebSockets.
Role-based access, Flyway migrations and an authenticated, idempotent payment callback.
[Live demo](https://parknairobi.netlify.app) · [Web client](https://github.com/briandungu/Park-Nairobi-Frontend)
`Java 21` `Spring Boot 3` `MySQL` `STOMP over WebSocket` `Leaflet` `Docker` `Flyway`

### [TrainSMART](https://github.com/briandungu/trainsmart-backend): registry for healthcare-worker training
A replacement for an ageing national training registry: sessions, attendance, test scores, a
certificate approval pipeline and a public page where anyone can verify a certificate.
[Live demo](https://trainsmart-fronted.vercel.app) · [Web client](https://github.com/briandungu/trainsmart-fronted)
`Python` `FastAPI` `PostgreSQL` `SQLAlchemy 2` `Alembic` `React 19` `TypeScript` `TanStack Query` `Zod`

### [DaktariAssist](https://github.com/briandungu/DaktariAssist): AI clinical second opinion
A clinician enters a case; deterministic safety scores run first, then an LLM reviews the proposed
diagnosis and returns red flags, differentials and recommended tests as **validated structured output
parsed into typed objects**, so the result is dependable enough to build on.
[Live demo](https://daktariassist.onrender.com)
`Java 21` `Spring Boot 4` `LLM integration` `GPT-OSS 120B` `Groq` `Docker` `GitHub Actions`

### [DRIP](https://github.com/briandungu/DRIP---ECOMMERCE-BACKEND): online store
173 products, guest checkout with **M-Pesa STK Push** or cash on delivery, order tracking by link and
an admin console. JWT authentication with BCrypt-hashed passwords.
[Live store](https://dripkenya.netlify.app) · [Storefront code](https://github.com/briandungu/DRIP--ECOMMERCE-FRONTED)
`Java 17` `Spring Boot 3` `Spring Security` `JPA` `MySQL` `JavaScript`

### HotelLux Karen: booking site for a garden hotel in Nairobi
Live room availability, bookings with airport transfers, self-service changes for guests and a
staff dashboard.
[Live site](https://hotellux-karen.onrender.com)
`React 19` `TypeScript` `Vite` `Tailwind CSS 4` `Node.js` `Express 5` `Zod` `SQLite`

<details>
<summary><b>More projects</b></summary>

- **In progress:** ScoutBridge AI (football scouting from full-match evidence), CryptoBot (trading research with walk-forward validation), Orchestrator (Android app for chatting with AI models using your own keys)
- **School Record Management System:** JavaFX desktop app for students, teachers, grades, attendance and fees, with role-based access and PostgreSQL
- [Expert Diagnostic System](https://github.com/briandungu/ExpertDiagnosticSystem): Prolog rule-based expert system that diagnoses 11 computer faults and explains its reasoning chain
- [DevApex Technologies](https://github.com/briandungu/DevApex-Technologies): company website
- [Tournament Sort](https://github.com/briandungu/TournamentSortAlgorithm): O(n log n) knockout-bracket sort in C++
- [Selection Sort](https://github.com/briandungu/SelectionSortAlgorithm): strict ANSI C with heap allocation and input validation

</details>

---

## What I bring

**Full-stack web engineering:** scalable backends, secure service design, authentication and
role-based access, mobile-money payment flows with idempotent callbacks, and responsive interfaces.

**Mobile & desktop:** cross-platform apps with React Native and Expo, native Android with Kotlin and
Jetpack Compose, and JavaFX desktop applications.

**Applied AI & data systems:** LLM integration (Claude, GPT-OSS, Llama), prompt engineering,
validated model output, AI agents, WhatsApp AI chatbots, machine learning with LightGBM and pandas,
backtesting and walk-forward validation.

**Automation:** webhook workflows, data pipelines, scheduled jobs and CI/CD.

**Low-level & systems:** C and C++ systems programming, OpenGL graphics, Linux.

**Engineering practice:** systems design, software architecture and infrastructure, relational data
modelling, automated testing at every level, clear documentation, and working directly with
non-technical stakeholders.

---

## Tech stack

| | |
|---|---|
| **Languages** | Python · Java · Kotlin · TypeScript · JavaScript · C · C++ · SQL and PL/pgSQL · PHP · Prolog · HTML and CSS · Bash · PowerShell |
| **Web** | React · Next.js · Astro · Tailwind CSS · Spring Boot · FastAPI · Flask · Node.js with Express |
| **Mobile** | React Native with Expo · Android with Kotlin and Jetpack Compose |
| **AI / ML** | LLM APIs (Claude, GPT-OSS, Llama via Groq) · structured outputs · AI agents · LightGBM · pandas · expert systems |
| **Data** | PostgreSQL · MySQL · SQLite · TiDB · Supabase · Flyway · Alembic · Prisma |
| **Testing** | JUnit 5 · pytest · Vitest · Testing Library · Playwright |
| **Delivery** | Docker · Nginx · GitHub Actions · Render · Netlify · Vercel · EAS Build · M-Pesa Daraja · Linux |
| **Desktop & systems** | JavaFX · OpenGL |

---

## How I work

- **Model the data first.** A correct schema makes everything built on top of it simpler.
- **Prove it works.** Tests run against real systems wherever possible, not only mocks.
- **Design for failure.** Timeouts, retries, empty states and bad input are part of the feature.
- **Leave it readable.** Code, commits and docs are written for the next engineer.

---

**Open to** software engineering roles, technical consulting and freelance MVP builds.
The fastest way to reach me is [email](mailto:ndungub058@gmail.com).
