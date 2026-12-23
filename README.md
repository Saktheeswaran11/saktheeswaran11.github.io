# Saktheeswaran — Personal Portfolio Website

A modern, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

- `public/Saktheeswaran_Resume.pdf` — Downloadable resume PDF.
- `public/images/` — Custom project illustrations.
- `src/data/portfolioData.js` — Single source of truth for all resume content (easy to update).
- `src/components/` — Reusable UI components (`Navbar`, `Hero`, `About`, `Skills`, `Experience`, `Projects`, `Education`, `Credentials`, `Contact`, `Footer`, `CustomCursor`, `LoadingScreen`, `ScrollProgress`, `BackToTop`).
- `src/App.jsx` — Main application wrapper with `MotionConfig reducedMotion="user"`.

## Customization

- Replace the monogram avatar in `src/components/Hero.jsx` and `src/components/About.jsx` with your real portrait photo saved under `public/images/profile.jpg`.
- Add per-project GitHub or live demo URLs inside `src/data/portfolioData.js` whenever your repositories are published.
- To wire the contact form to a backend service (such as Formspree or EmailJS), replace the `mailto:` handler in `src/components/Contact.jsx`.
