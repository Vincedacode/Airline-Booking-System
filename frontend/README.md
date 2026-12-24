# Aetheris Airways — Frontend

A React + Vite landing page featuring a scroll-controlled 3D airplane experience.

## Getting started

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Vite runs on `http://localhost:3000`.

## Available scripts

- `npm run dev` — start the local development server.
- `npm run build` — create a production build in `dist/`.
- `npm run preview` — preview the production build.
- `npm run lint` — run the TypeScript compiler check configured by the starter project.

## Project structure

```text
src/
├── components/
│   ├── AirplaneHero/       # Reusable 3D hero and its scene/animation internals.
│   ├── booking/            # Booking UI components.
│   └── layout/             # Shared layout components such as the navbar.
├── pages/
│   ├── Home/               # Home page composition.
│   └── NotFound/           # Fallback page for unknown routes.
├── routes/                 # React Router route declarations.
├── App.jsx                 # Router provider and route entry only.
├── index.css               # Global Tailwind import and base typography.
└── main.jsx                # React application bootstrap.
```

## Where to make changes

- Navbar: `src/components/layout/Navbar.jsx`
- 3D airplane hero: `src/components/AirplaneHero/`
- Booking preview section: `src/components/booking/BookingSection.jsx`
- Home page composition and hero-to-navbar coordination: `src/pages/Home/Home.jsx`
- Routes: `src/routes/AppRoutes.jsx`
- Global styles: `src/index.css`

## Team conventions

1. Keep page-level composition in `src/pages`; avoid putting page markup in `App.jsx`.
2. Put reusable UI in `src/components`, grouped by feature or responsibility.
3. Put future API calls in dedicated service modules (for example, `src/services/flightService.js`).
4. Put shared hooks in `src/hooks` when multiple components need them.
5. Use descriptive component names and keep one primary component per file.
6. Keep the `AirplaneHero` scene, camera, model, and scroll logic together as one feature; update imports if you move its files.
7. Before opening a PR, run `npm run build` and check the affected page in a browser.

## Adding a page

1. Create the page under `src/pages/YourPage/`.
2. Add its route in `src/routes/AppRoutes.jsx`.
3. Put reusable sections/components in `src/components/`.
