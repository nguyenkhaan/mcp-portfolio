# Cloud Engineer Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

## Overview

Production-oriented portfolio site for a cloud engineer, implemented from the [Figma Make design](https://www.figma.com/make/KQHYP1UenRxco0iOLJejCR/Portfolio-Website-for-Cloud-Engineer--Community-?p=f&t=oZdaGADWj8lVPliR-0) using the **Next.js App Router**, **TypeScript**, and **Tailwind CSS v4**. It includes a single-page marketing layout (hero, about, skills, projects, contact), a dedicated **About** route, and **project case-study** pages with static generation for performance and SEO.

## Tech stack

- **Framework:** Next.js 16 (App Router, React Compiler enabled)
- **UI:** Tailwind CSS 4, Motion (animations), Radix Slot (button composition)
- **Icons:** Lucide React (UI icons) plus inline SVG brand marks where Lucide no longer ships them
- **Tooling:** TypeScript, ESLint (`eslint-config-next`)

## Prerequisites

- **Node.js** 20+ recommended (aligned with `@types/node` in the project)
- **npm** (or compatible package manager)

## Setup & installation

```bash
git clone <your-repo-url>
cd mcp
npm install
```

### Environment

Optional — set the public site URL for accurate metadata (Open Graph, canonical URLs):

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If omitted, metadata falls back to `http://localhost:3000`.

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root path `/` redirects to `/home`.

## Build & production

```bash
npm run build
npm start
```

- **Lint:** `npm run lint`
- **API sample:** `GET /api/example` returns a small JSON payload

## Project structure

The app follows the repository’s required `src/` layout: `app/` routes (including grouped routes under `(routes)`), `components/` (ui + layout), `features/` (portfolio + example module scaffolding), `constants/`, `types/`, `lib/`, `styles/`, and placeholders for `hooks/`, `services/`, `store/`, and `assets/`.

## License

Private project (`"private": true` in `package.json`). Adjust as needed for your deployment.
