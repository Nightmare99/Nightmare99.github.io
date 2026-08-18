# Vishal Kumar — Portfolio Website

A modern portfolio built with **React**, **TypeScript**, **Vite**, and **TailwindCSS**.
The current experience is a dark, neo-brutalist, terminal-inspired **system map** with a flat
blueprint-grid background, Lenis-powered smooth scrolling, and content sections sourced from
Firebase/Firestore.

## Features

- **Flat blueprint-grid background** with a scroll-linked "system rail" section map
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
- Framer Motion
- Lenis
- Zustand
- Firebase / Firestore
- Lucide React

## Project Structure

```text
src/
├── components/
│   ├── background/      # Flat blueprint-grid backdrop and system rail nav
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
