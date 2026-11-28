# Think Beyond: Future Regret Simulator

> Explore possible futures before making major decisions.

**Future Regret Simulator** helps you think through a big decision ("Should I quit my job and start freelancing?") by showing you four possible futures:

| Path | What it shows |
| --- | --- |
| 🟢 **Success** | Everything clicks |
| 🔴 **Failure** | It falls apart |
| 🟠 **Regret** | The "what if" lingers |
| 🟣 **Unexpected** | Life takes a detour |

Each future comes with a short story, an emotion and a 0–100 outcome score. The stories are built from 64 templates and shaped by your **risk tolerance**, **confidence** and **resources**. You then answer three questions: which future scares you most, which feels most realistic, and which you would choose. Based on your choice you get a **letter from your future self**. Everything is saved in your browser's Local Storage. There's no backend, no account and no tracking.

**Live demo:** https://think-beyond-phi.vercel.app

![Home page in dark mode](docs/screenshots/home-dark.png)

## Features

- **Decision form** with a time horizon (1, 5 or 10 years) and three 1–10 sliders, inline validation and character counters
- **Four generated futures** from 16 templates per path, scored according to your inputs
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

| Light mode | Decision form |
| --- | --- |
| ![Home in light mode](docs/screenshots/home-light.png) | ![Decision form](docs/screenshots/decision-form.png) |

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
- Local Storage for persistence
- Deployed on [Vercel](https://vercel.com)

## Project structure

```
future-regret-simulator/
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
    │   ├── ReflectionForm/    # three questions + notes
    │   └── Timeline/          # CSS-only decision tree
    ├── Pages/
    │   ├── Home/
    │   ├── Simulator/
    │   └── History/
    ├── Utils/
    │   ├── futureGenerator.ts # templates, scoring, letters
    │   ├── storage.ts         # Local Storage CRUD
    │   ├── paths.ts           # path labels/order, formatting
    │   ├── reveal.ts          # scroll-reveal hook
    │   └── theme.ts           # dark/light mode hook
    └── styles/
        ├── global.css         # tokens, layout, nav, buttons, motion
        └── components.css     # pages and components
```

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Apophiah/Think-Beyond.git
cd Think-Beyond/future-regret-simulator
npm install
npm run dev        # http://localhost:5173
```

Other scripts (run them inside `future-regret-simulator/`):

```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint
```

The root `package.json` forwards the same scripts, so `npm run build` also works from the repository root after `npm run install:app`.

## Deployment (Vercel)

`vercel.json` at the repository root tells Vercel to install and build inside `future-regret-simulator/` and serve `future-regret-simulator/dist`. It also rewrites every path to `index.html`, so links like `/history` work after a page refresh. If the Vercel project's **Root Directory** is set to `future-regret-simulator`, the `vercel.json` in that folder supplies the same rewrite.

## Author

Made by **KATUSHABE Apophia** ([@Apophiah](https://github.com/Apophiah)).
