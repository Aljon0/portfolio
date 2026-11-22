# Al-jon Santiago — Developer Portfolio

An interactive, JARVIS-inspired portfolio: cinematic scroll storytelling, a 3D technology explorer, a project archive, an AI assistant that answers from the portfolio's own content, and a few easter eggs.

Live: https://my-new-portfolio-ten-psi.vercel.app/

## Highlights

- **Hero + guided tour** — an animated cursor and speech bubbles introduce the navigation, CV, theme switch, assistant and console (first visit only, replayable).
- **Scroll storytelling** — GSAP + ScrollTrigger: pinned About section, timeline progress, background glow that shifts between sections.
- **Technical Universe** — a React Three Fiber scene: click a group tile and its technologies open on both sides with circuit-style traces. A keyboard-accessible list sits beside it and is the fallback when WebGL is unavailable.
- **Projects** — a cover-flow carousel of the main projects, plus an **Explore all projects** archive overlay with category filters, project detail views and honest placeholders for categories without published projects (status: in the works / on the roadmap / exploring / completed).
- **AI assistant** — a fullscreen overlay with an on-screen keypad. Answers come only from the site's own data through a server route calling Google Gemini.
- **Developer console** — a simulated terminal with a fixed allowlist of commands. Nothing typed is ever executed.
- **Animated theme switch**, dark and light modes designed separately.
- **Accessibility** — skip link, keyboard navigation, focus management, reduced-motion support, screen reader labels.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · GSAP + ScrollTrigger · Three.js, React Three Fiber, Drei · lucide-react · simple-icons · Google Gemini API (server route) · Docker Compose (optional).

There is **no separate backend and no database.** The AI assistant is a Next.js route handler (`/api/chat`) deployed with the site.

## Getting started

Requirements: Node.js 22 or newer.

```bash
cd frontend
npm install
cp .env.example .env.local   # or create it by hand, see below
npm run dev
```

Open http://localhost:3000.

### Scripts (run inside `frontend/`)

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

### Docker (optional)

From the repository root:

```bash
cp .env.example .env
docker compose up --build
```

This runs the frontend only. After adding dependencies, rebuild with `docker compose down -v && docker compose up --build`.

## Environment variables

Server-side only. **Never prefix these with `NEXT_PUBLIC_`.**

| Variable | Default | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | — | Google AI Studio key. Without it the assistant answers "isn't set up yet". |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` | Model id. Check your quota in AI Studio. |
| `CHAT_RATE_LIMIT_MAX` | `20` | Questions per window, per IP. |
| `CHAT_RATE_LIMIT_WINDOW_MINUTES` | `10` | Rate-limit window. |
| `LLM_TIMEOUT_MS` | `20000` | Model request timeout. |
| `GEMINI_API_BASE_URL` | Google's v1beta endpoint | Rarely needed. |

Locally put them in `frontend/.env.local` (or the root `.env` when using Docker). On Vercel, add them under Project Settings → Environment Variables and redeploy.

## Editing the content

All content is plain data; the site, the assistant and the console read the same files.

| What | Where |
|---|---|
| Profile, experience, education, certifications, testimonials, contact, CV link | `frontend/src/data/portfolio.ts` |
| Projects (details, links, categories, screenshots) | `frontend/src/data/projects.ts` |
| Project categories, placeholder text, status and icon | `frontend/src/data/projectCategories.ts` |
| Skills shown in the 3D explorer | `skillCategories` in `data/portfolio.ts` |
| Technology logos | `frontend/src/lib/three/techIcons.ts` |
| What the assistant must treat as unknown | `GAPS` in `frontend/src/lib/assistant/knowledge.ts` |

### Assets (`frontend/public/`)

| Asset | Location |
|---|---|
| Logo / tab icon | `public/Logo.png`, `src/app/icon.png` |
| Profile photo | `public/images/` — set `PROFILE_IMAGE_SRC` in `src/lib/constants.ts` |
| Project screenshots | `public/projects/` — mapped in `IMAGE_FILES` in `data/projects.ts` |
| Client photos | `public/testimonials/` — `photo` field in `data/portfolio.ts` |
| CV (PDF) | `public/resume/` — `contact.resumeUrl` in `data/portfolio.ts` |
| Certificate | `public/certificates/` — `image` field in `data/portfolio.ts` |

### Adding a project

1. Add an entry to `entries` in `data/projects.ts`.
2. Map its screenshot in `IMAGE_FILES` and its categories in `CATEGORY_IDS` (ids come from `projectCategories.ts`).
3. Optional detail sections (shown only when present): `objective`, `implementation`, `showcase`, `challenges`, `status`.

A category with no projects automatically shows its placeholder.

## Project structure

```text
.
├── docker-compose.yml
├── .env.example
└── frontend/
    ├── public/                 images, projects, CV, certificate
    └── src/
        ├── app/                layout, page, icon, API route (api/chat)
        ├── components/
        │   ├── 3d/             Technical Universe scene
        │   ├── animation/      GSAP root wrapper
        │   ├── assistant/      launcher, overlay, keypad
        │   ├── console/        developer console
        │   ├── overlay/        shared fullscreen overlay shell
        │   ├── projects/       carousel card, archive, detail view
        │   ├── sections/       page sections
        │   ├── tour/           guided tour
        │   └── ui/             shared UI pieces
        ├── data/               all site content
        ├── hooks/              reusable hooks
        ├── lib/                animations, 3D helpers, assistant server code, routing
        └── types/              shared types
```

## Keyboard shortcuts

| Key | Action |
|---|---|
| `/` | Open the AI assistant |
| `` ` `` | Toggle the developer console |
| `Esc` | Close any overlay or the tour |

(Shortcuts are ignored while typing in a text field.)

## Deployment (Vercel)

1. Import the repository in Vercel.
2. Set **Root Directory** to `frontend`.
3. Add the environment variables above.
4. Deploy. Pushes to the main branch redeploy automatically.

## Notes and limitations

- **Rate limiting is best effort.** On serverless hosting each instance keeps its own counter. The hard protections are the input length cap, the output token cap and the model timeout.
- **Free-tier AI quotas change.** Check your limits in Google AI Studio. Visitors' questions are sent to Google when the assistant is used.
- The assistant answers only from the data files above. Anything not listed there is treated as unknown.
- The 3D explorer defaults to off on small screens and when Save-Data or a low core count is detected; visitors can toggle it.