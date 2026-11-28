# Think Beyond: Future Regret Simulator

> Explore possible futures before making major decisions.

**Future Regret Simulator** helps you think through a big decision ("Should I quit my job and start freelancing?"), or simply ask *"Where could I be in 5 years, given where I am now?"*. You describe your real situation, and AI writes four possible futures about **you**:

| Path | What it shows |
| --- | --- |
| 🟢 **Success** | Everything clicks |
| 🔴 **Failure** | It falls apart |
| 🟠 **Regret** | The "what if" lingers |
| 🟣 **Unexpected** | Life takes a detour |

Each future has a personal story that uses the details you gave (your studies, job, money, family, age and goals), an emotion, a 0–100 outcome score and **milestones** along the way. You also get **insights**: what matters most, next steps you can take this month, and warning signs to watch for. Then you answer three questions: which future scares you most, which feels most realistic, and which you would choose. The future you choose writes you a **letter**.

The AI runs in a small serverless function that calls Claude, with the API key kept on the server. If AI isn't available (no key, no connection or too many requests), the app switches automatically to its built-in story engine of 64 templates, so it always gives a result. Saved simulations stay in your browser's Local Storage; there's no account and no tracking.

**Live demo:** https://apophiathink-beyond.vercel.app

![Home page in dark mode](docs/screenshots/home-dark.png)

## Features

- **Two ways to start**: *A decision I'm facing* or *My future in general*, with your current situation, optional age, a 1, 3, 5 or 10 year horizon, three 1–10 sliders, validation and character counters
- **Personalised AI futures**: four stories written from your own words, each with milestones (e.g. "Month 6", "Year 2"), an emotion and a score
- **Insights**: a short summary, the factors that matter most, concrete next steps and warning signs
- **AI letter from your future self**, written from the path you would choose
- **Offline fallback**: the built-in engine (16 templates per path plus rule-based insights) takes over automatically and tells you why
- **Regenerate, edit, download (.md) and print / save as PDF** for any result
- **Animated decision timeline**: the tree draws itself in, and clicking a branch jumps to that future and highlights it
- **Flip cards**: the front shows the title, emotion and an animated score ring; flip a card to read the full story
- **Reflection** with keyboard-friendly radio cards, plus optional notes
- **"Dear Present Me…" letter** that depends on the future you would choose
- **History** of saved simulations with score bars, a detail dialog (including the letter), and delete or delete-all with confirmation
- **Dark and light mode**: follows your system setting by default and remembers your choice
- **Responsive**: a mobile-first layout with a bottom tab bar on phones, and a vertical timeline on small screens
- **Accessible**: semantic landmarks, a skip link, visible focus styles, a native `<dialog>` modal, `inert` on the hidden side of each card, and ARIA live status messages
- **Respects `prefers-reduced-motion`**: every entrance animation shows its final state immediately
- **Tolerates corrupted data**: broken Local Storage entries are skipped instead of crashing the app

## Screenshots

> The AI screenshots were taken against a local test stand-in for the API, so the story text there is sample text, not real AI output.

| "My future in general" form | AI writing your futures |
| --- | --- |
| ![Situation form](docs/screenshots/ai-form.png) | ![Loading screen](docs/screenshots/ai-loading.png) |

| Milestones on a flipped card | Insights for you |
| --- | --- |
| ![Card with milestones](docs/screenshots/ai-card-back.png) | ![Insights](docs/screenshots/ai-insights.png) |

| Light mode | Offline fallback |
| --- | --- |
| ![Home in light mode](docs/screenshots/home-light.png) | ![Offline notice](docs/screenshots/offline-notice.png) |

| Animated timeline | Flip cards |
| --- | --- |
| ![Decision timeline](docs/screenshots/timeline.png) | ![Future cards](docs/screenshots/future-cards.png) |

| Letter from your future self | History |
| --- | --- |
| ![Future letter](docs/screenshots/future-letter.png) | ![History](docs/screenshots/history.png) |

| Simulation details | Mobile |
| --- | --- |
| ![Simulation details dialog](docs/screenshots/history-details.png) | <img src="docs/screenshots/mobile-home.png" alt="Mobile home" width="180"> <img src="docs/screenshots/mobile-timeline.png" alt="Mobile timeline" width="180"> |

## Tech stack

- [React 19](https://react.dev) with function components and hooks only
- [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) for the dev server and build
- [React Router 7](https://reactrouter.com) with the routes `/`, `/simulator` and `/history`, plus a 404 page
- Hand-written CSS with custom properties for theming (no UI library), and an inline SVG icon set
- [Claude API](https://platform.claude.com/docs) (`claude-opus-5-5`) through the official `@anthropic-ai/sdk`, with structured JSON output, called from a Vercel serverless function
- Local Storage for persistence
- Deployed on [Vercel](https://vercel.com)

## Project structure

```
future-regret-simulator/
├── api/futures.ts             # serverless function: AI futures + letters (key stays here)
├── vercel.json                # SPA rewrites + function timeout
├── .env.example               # copy to .env.local for local AI
├── index.html                 # applies the saved theme before first paint
├── public/favicon.svg
└── src/
    ├── App.tsx                # layout, nav, theme toggle, routes
    ├── main.tsx
    ├── types.ts
    ├── Components/
    │   ├── DecisionForm/      # decision input + sliders
    │   ├── FutureCard/        # flip card with score ring
    │   ├── FutureLetter/      # "Dear Present Me…" letter
    │   ├── Icons/             # inline SVG icons
    │   ├── InsightsPanel/     # key factors, next steps, warning signs
    │   ├── LoadingFutures/    # animated loading screen
    │   ├── ReflectionForm/    # three questions + notes
    │   └── Timeline/          # CSS-only decision tree
    ├── Pages/
    │   ├── Home/
    │   ├── Simulator/
    │   └── History/
    ├── Utils/
    │   ├── aiClient.ts        # calls /api/futures, explains fallbacks
    │   ├── exportText.ts      # Markdown download
    │   ├── futureGenerator.ts # offline templates, scoring, letters, insights
    │   ├── storage.ts         # Local Storage CRUD
    │   ├── paths.ts           # path labels/order, formatting
    │   ├── reveal.ts          # scroll-reveal hook
    │   └── theme.ts           # dark/light mode hook
    └── styles/
        ├── global.css         # tokens, layout, nav, buttons, motion
        ├── components.css     # pages and components
        └── features.css       # AI features + print styles
```

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Apophiah/Think-Beyond.git
cd Think-Beyond/future-regret-simulator
npm install
npm run dev        # http://localhost:5173
```

Without an API key the app runs fully on the built-in story engine. To use real AI locally, copy `.env.example` to `.env.local` (it is git-ignored) and add your own key from the [Claude Console](https://platform.claude.com/):

```bash
cp .env.example .env.local   # then edit: ANTHROPIC_API_KEY=...
```

The dev and preview servers serve `/api/futures` with the same code Vercel runs. **Never commit your key.**

Other scripts (run them inside `future-regret-simulator/`):

```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint
```

The root `package.json` forwards the same scripts, so `npm run build` also works from the repository root after `npm run install:app`.

## Deployment (Vercel)

1. In the Vercel project, set **Root Directory** to `future-regret-simulator` (this is where `api/` lives).
2. Under **Settings → Environment Variables**, add `ANTHROPIC_API_KEY` with your key (Production and Preview), then redeploy.
3. Optional: set a monthly spend limit in the Claude Console. Each simulation is one short request; the function also limits each visitor to 12 requests per 10 minutes.

If no key is set, the site still works and uses the built-in story engine.

`vercel.json` at the repository root tells Vercel to install and build inside `future-regret-simulator/` and serve `future-regret-simulator/dist`. It also rewrites every path to `index.html`, so links like `/history` work after a page refresh. If the Vercel project's **Root Directory** is set to `future-regret-simulator`, the `vercel.json` in that folder supplies the same rewrite.

## Author

Made by **KATUSHABE Apophia** ([@Apophiah](https://github.com/Apophiah)).
