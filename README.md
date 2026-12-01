<div align="center">

# Mahdi Mousavi — Developer Portfolio & Case Studies

**Senior Software Engineer** · Building full-stack, AI-powered products from idea to production.

[![Live Site](https://img.shields.io/badge/Live-intro.aromerald.ir-1d4ed8?style=flat-square&logo=vercel&logoColor=white)](https://intro.aromerald.ir/)
[![React](https://img.shields.io/badge/React-19-087ea4?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)

[Live Portfolio](https://intro.aromerald.ir/) · [Projects & Case Studies](https://intro.aromerald.ir/projects) · [Resume](https://intro.aromerald.ir/resume) · [Contact](https://intro.aromerald.ir/contact)

<br />

<img src="public/projects/hero/arayina-hero.png" alt="Mahdi Mousavi Portfolio Preview" width="900" />

</div>

---

## Overview

A modern, bilingual developer portfolio and engineering case-study platform built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**. Designed around a dark-first editorial + Bento Grid aesthetic with refined glassmorphism, pointer-tracking spotlight surfaces, and seamless **English (LTR) / Persian (RTL)** localization.

---

## Highlights

- **Bento Grid & Case-Study Architecture**
  - Featured flagship showcase paired with category-filtered project cards (`All`, `Enterprise`, `Full-Stack`, `AI & LLM`).
  - Deep-dive project pages with role & scope narratives, problem/approach breakdowns, system architecture diagrams, dynamic form-lifecycle flows, engineering decisions, challenges, and a keyboard-accessible lightbox gallery.
- **Full Bilingual i18n & RTL/LTR Support (`en` / `fa`)**
  - Powered by `i18next` and `react-i18next` with automatic browser language detection, `localStorage` persistence, dynamic SEO meta updates, and automatic `dir="ltr"` / `dir="rtl"` switching.
  - Variable typography pairing **Geist Variable** for English with **Vazirmatn Variable** for Persian and monospace tokens for technical metadata.
- **Dark & Light Themes with Zero-Flash Boot**
  - Managed via `next-themes` with an inline pre-paint script in `index.html` to apply theme and text direction before first render.
- **60fps GPU-Accelerated Micro-interactions**
  - `MotionConfig` with `reducedMotion="user"` compliance, spring scroll-progress bar, `layoutId` active navigation/filter pills, viewport reveals, and CSS-variable-driven `SpotlightCard` hover glow (zero React re-renders on pointer move).
- **Interactive Resume & Contact Experience**
  - Structured technical skills matrix, career timeline, downloadable PDF & Word (`.docx`) resumes (`/resume/Arayina.pdf`, `/resume/Arayina.docx`), and one-click email copy feedback.

---

## Routes & Pages

| Route | View | Description |
| :--- | :--- | :--- |
| `/` | **Home** | Hero showcase, engineering stack capabilities, featured Bento projects, skills matrix, and principles |
| `/about` | **About** | Engineering philosophy, full-lifecycle workflow, collaboration, and focus areas |
| `/experience` | **Experience** | Career timeline from 2016 to present with active role indicator and key deliverables |
| `/projects` | **Projects** | Filterable Bento Grid covering enterprise, full-stack, and AI/LLM projects |
| `/projects/:slug` | **Project Details** | Detailed case study with architecture flows, engineering decisions, challenges, and screenshot lightbox |
| `/resume` | **Resume** | Interactive web resume with grouped skills, experience, selected projects, education, and PDF download |
| `/contact` | **Contact** | Availability badge, direct email/GitHub cards, and one-click clipboard copy |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core** | React 19, TypeScript 6, Vite 8, React Router 7 |
| **Styling & UI** | Tailwind CSS v4, `tw-animate-css`, `@base-ui/react`, `shadcn`, `class-variance-authority` |
| **Animation & Icons** | `motion` (`motion/react`), `lucide-react`, `@icons-pack/react-simple-icons` |
| **i18n & Typography** | `i18next`, `react-i18next`, `@fontsource-variable/geist`, `@fontsource-variable/vazirmatn` |
| **Theming & Tooling** | `next-themes`, ESLint 10, `typescript-eslint` |

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD pipeline
├── portfolio-presentations/       # Project portfolio presentation decks (.pptx)
├── public/
│   ├── projects/                  # Project thumbnails and case-study screenshots
│   └── resume/                    # Downloadable PDF & DOCX resumes (Arayina.pdf / Arayina.docx)
├── src/
│   ├── components/
│   │   ├── layout/                # MainLayout (scroll bar + MotionConfig), Navbar, Footer
│   │   ├── projects/              # ProjectCard, ProjectHero, ProjectGallery, architecture & case-study sections
│   │   ├── shared/                # SpotlightCard, MotionPrimitives, SkillsMatrix, ThemeToggle, LanguageSwitcher
│   │   └── ui/                    # Base UI / shadcn primitives (Badge, Button, Card, Tabs)
│   ├── data/
│   │   ├── experience.ts          # Career timeline entries
│   │   ├── profile.ts             # Personal links, metadata, and primary navigation config
│   │   ├── projects.ts            # Project case-study data
│   │   └── skills.ts              # Categorized skill groups and core stack
│   ├── i18n/
│   │   ├── index.ts               # i18next initialization and language detection
│   │   ├── projectTranslations.ts # Persian translations for project case studies
│   │   └── locales/               # en.ts & fa.ts UI translation dictionaries
│   ├── pages/                     # Route views (Home, About, Experience, Projects, ProjectDetails, Resume, Contact)
│   ├── routes/router.tsx          # React Router configuration
│   ├── index.css                  # Design tokens, typography, themes, spotlight & glass utilities
│   └── main.tsx                   # App bootstrap
├── CNAME                          # Custom domain (intro.aromerald.ir)
├── index.html                     # SEO meta tags + zero-flash theme/direction script
└── vite.config.ts                 # Vite + React + Tailwind v4 + @ alias config
```

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended) and **npm**

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server with HMR |
| `npm run build` | Runs TypeScript project checks (`tsc -b`) and builds production assets to `dist/` |
| `npm run preview` | Previews the production `dist/` bundle locally |
| `npm run lint` | Runs ESLint across the workspace |

---

## Deployment

Pushing to `main` automatically triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which:

1. Installs dependencies via `npm ci`
2. Builds the application with `npm run build`
3. Copies `dist/index.html` to `dist/404.html` for client-side SPA routing fallback
4. Publishes `./dist` to **GitHub Pages** mapped to `intro.aromerald.ir` via `CNAME`

---

## Author

**Mahdi Mousavi** — Senior Software Engineer

- Website: [intro.aromerald.ir](https://intro.aromerald.ir/)
- GitHub: [@arayina](https://github.com/arayina)
- Email: [MahdiMousavi40@gmail.com](mailto:MahdiMousavi40@gmail.com)
