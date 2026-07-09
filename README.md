# Vishal Kumar — Portfolio Website

A modern portfolio built with **React**, **TypeScript**, **Vite**, **TailwindCSS**, and **Three.js**.
The current experience is a dark, terminal-inspired **system map** with a persistent 3D scene,
Lenis-powered smooth scrolling, and content sections sourced from Firebase/Firestore.

## Features

- **Three.js system map background** with `@react-three/fiber`
- **Scroll-synced camera and scene overlays**
- **Lenis smooth scrolling** for navigation and section transitions
- **Responsive, panel-based layout** for each portfolio section
- **Firestore-backed content layer** for portfolio data
- **SEO-friendly metadata** with Open Graph, Twitter cards, robots, and sitemap support
- **Reduced-motion support** for accessibility

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Three.js
- `@react-three/fiber`
- `@react-three/drei`
- `@react-three/postprocessing`
- Framer Motion
- Lenis
- Zustand
- Firebase / Firestore
- Lucide React

## Project Structure

```text
src/
├── components/
│   ├── scene/          # Three.js canvas, camera rig, overlays, particles
│   ├── sections/       # Hero, Experience, Projects, Skills, Education, Achievements, Contact
│   ├── ui/             # Reusable UI primitives
│   ├── Navbar.tsx      # Sticky navigation
│   └── ScrollProvider.tsx
├── hooks/
├── lib/
├── services/
├── types/
├── App.tsx
├── main.tsx
└── index.css
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open `http://localhost:5173`.

### Build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## SEO

This project includes:
- A descriptive document title and meta description
- Open Graph and Twitter card metadata
- Canonical URL support
- JSON-LD structured data
- `public/robots.txt`
- `public/sitemap.xml`

## Deployment

The site is configured for GitHub Pages deployment.
Use the provided deploy script when publishing the `dist/` output.

## Notes

- The site is dark-only by design.
- Content is organized as sections and panels rather than a traditional gradient portfolio.
- Avoid introducing image-based workflows into docs or tooling unless required.

## License

MIT License
