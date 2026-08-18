# Development Guidelines - Vishal Kumar Portfolio

## Project Overview
This is a modern portfolio website built with React, TypeScript, Vite, and TailwindCSS.
The current design is a dark, neo-brutalist, terminal-inspired **system map** with a flat
blueprint-grid background and a scroll-synced "system rail" section nav, Lenis-driven scroll
syncing, and section-based content panels.

## Technology Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Background**: Flat CSS/SVG blueprint grid + system rail (`src/components/background/`) — no WebGL
- **Scrolling**: Lenis
- **State**: Zustand
- **Data**: Firebase / Firestore
- **UI Components**: Custom components with shadcn/ui patterns

## Project Structure

```text
vishalkumar.com/
├── src/
│   ├── components/
│   │   ├── background/        # Flat blueprint-grid backdrop and system rail nav
│   │   ├── sections/          # Main content sections
│   │   ├── ui/                # Reusable UI components
│   │   ├── Navbar.tsx         # Navigation bar
│   │   └── ScrollProvider.tsx # Lenis scroll bridge
│   ├── hooks/                 # Shared hooks
│   ├── lib/                   # Shared utilities and Firebase config
│   ├── services/              # Firestore access layer
│   ├── types/                 # Shared TypeScript types
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # Entry point
│   └── index.css              # Global styles and system-map theme
├── public/                    # Static assets, robots.txt, sitemap.xml
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # TailwindCSS configuration
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts             # Vite build configuration
```

## Component Hierarchy

### Main App Flow
```text
App.tsx
├── ScrollProvider
├── BlueprintGrid (flat, static background + parallax shapes)
├── SystemRail (fixed section-map nav, lg+ only)
├── Navbar (sticky navigation)
└── Main Content
    ├── Hero
    ├── Experience
    ├── Projects
    ├── Skills
    ├── Education
    ├── Achievements
    └── Contact
```

### Section Components Pattern
All section components should follow this structure:
1. **Container**: `<section>` with a unique `id` for navigation
2. **Panel Surface**: Use the system-map panel styling, not the old gradient-card theme
3. **Motion Wrapper**: Framer Motion scroll-triggered effects where appropriate
4. **Title Block**: Clear heading, eyebrow label, and concise supporting copy
5. **Content Grid/List**: Cards, timelines, or mapped data blocks

## Data Locations

Primary data is loaded from Firestore through `src/services/portfolioService.ts`.
If a section still uses local fallback data, keep the structure aligned with the service layer.

### Configuration Files
- **Tailwind Config**: `tailwind.config.js`
  - Theme tokens for the dark system-map palette
- **TypeScript Config**: `tsconfig.json`
  - Path aliases (`@/` points to `./src`)
- **Vite Config**: `vite.config.ts`
  - Path resolution and GitHub Pages build settings

## Design System

### Visual Direction
- **Theme**: Dark-only system-map / terminal interface
- **Accent Palette**: Teal, cyan, blue, violet, and signal red for status states
- **Surfaces**: Deep navy / charcoal panels with thin borders and subtle glow
- **Mood**: Technical, precise, cinematic, and minimal

### Typography
- **Headings**: Clean display or mono-forward treatments depending on section
- **Body**: System font stack / mono utility classes where needed
- **Utility Classes**: `font-mono-tight`, `data-label`, `panel`, `panel-hover`, `scan-line`

### Icon Styling Pattern
Use a consistent system for icons and badges:
```tsx
<div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-400/20 flex items-center justify-center">
  <Icon className="h-5 w-5 text-teal-300" />
</div>
```
- Keep icon colors solid and legible
- Do not use gradient text clipping on SVG icons
- Prefer restrained signal colors over bright rainbow gradients

### Animation Guidelines
#### Framer Motion Patterns
```tsx
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}
```

#### Scroll-Triggered Animations
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
```

#### Custom CSS Animations
Located in `src/index.css`:
- `blink` for terminal caret effects
- `scan` for panel sweep effects
- Reduced-motion handling must remain intact

## Navigation System

### Navbar Component
**Location**: `src/components/Navbar.tsx`

**Features**:
- Sticky positioning with blur/backdrop treatment
- Smooth scroll to sections via Lenis
- Active section highlighting
- Responsive mobile menu

**Navigation Links** (order matters):
1. Home → `#home`
2. Experience → `#experience`
3. Projects → `#projects`
4. Skills → `#skills`
5. Education → `#education`
6. Achievements → `#achievements`
7. Contact → `#contact`

## Responsive Design

### Breakpoints (TailwindCSS defaults)
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Common Responsive Patterns
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
className="text-4xl md:text-5xl lg:text-6xl"
className="px-4 md:px-6 lg:px-8"
className="flex flex-col md:flex-row"
```

## Best Practices

### 1. Data Management
- Keep data arrays near the component when small
- Use TypeScript interfaces for structured content
- Prefer service-layer data access for Firestore-backed content

### 2. Component Structure
- One section per file
- Keep components focused and single-purpose
- Use composition over complexity

### 3. Styling
- Use Tailwind utility classes
- Maintain the dark system-map aesthetic
- Follow existing panel, scan-line, and status-dot patterns
- Do not reintroduce the old blue→purple→pink portfolio theme

### 4. Animation
- Use `viewport={{ once: true }}` for scroll animations
- Stagger children for list animations
- Keep duration reasonable (0.3s - 0.8s)

### 5. Background
- Treat `src/components/background/` as the source of truth for the background experience
- Keep it flat: no gradients, blur, or lighting — only solid fills, hairlines, and hard-edged shapes
- Drive parallax/motion off `useScrollStore`, not per-frame render loops

### 6. Performance
- Keep bundle size minimal
- Prefer lightweight effects over expensive ones
- Optimize public assets and avoid unnecessary image handling in code paths

## Common Tasks

### Adding a New Section
1. Create component in `src/components/sections/NewSection.tsx`
2. Define data near the top or fetch from the service layer
3. Import Framer Motion if the section animates on scroll
4. Follow the existing panel-based structure
5. Add to `App.tsx` in the correct order
6. Add the navigation link to `Navbar.tsx`
7. Ensure the section has a unique `id`

### Updating Content
1. Locate the source of truth: component data or Firestore service
2. Modify object properties or service queries
3. Ensure required fields remain present
4. Keep content concise and scannable

### Changing Colors
1. Update Tailwind classes and theme tokens carefully
2. Preserve the dark palette and subtle signal accents
3. Keep global CSS aligned with `src/index.css`

### Adding New Animations
1. Define keyframes in `src/index.css`
2. Apply animation class to the element
3. Prefer Framer Motion for view-based motion

## Environment & Build

### Development
```bash
npm run dev
```
Starts dev server at `http://localhost:5173`

### Build
```bash
npm run build
```
Outputs to `dist/`

### Preview Production Build
```bash
npm run preview
```

## Dependencies

### Core
- `react` & `react-dom`: UI framework
- `typescript`: Type safety
- `vite`: Build tool

### Motion
- `framer-motion`
- `lenis`
- `zustand`

### Styling & UI
- `tailwindcss`: Utility-first CSS
- `lucide-react`: Icon library
- `class-variance-authority`
- `clsx` & `tailwind-merge`

### Data
- `firebase`

## Git Workflow
This project is configured for deployment to GitHub Pages at `Nightmare99.github.io`.

## Notes for AI Agents
1. Maintain the system-map design language and avoid reverting to the old gradient portfolio styling
2. Verify data structures before changing section components or Firestore queries
3. Test responsiveness across mobile, tablet, and desktop
4. Keep icons readable and avoid gradient text clipping on SVGs
5. Preserve animation performance and reduced-motion support
6. Use TypeScript types for new data and props
7. Maintain heading hierarchy and accessible navigation labels
8. Do not read images during automated work unless explicitly required

## Contact & Maintenance
- GitHub: [nightmare99](https://github.com/nightmare99)
- Email: vishal.s.kumar99@gmail.com
- LinkedIn: [mnq-](https://www.linkedin.com/in/mnq-/)

---
**Last Updated**: July 2026  
**Version**: 2.0.0
