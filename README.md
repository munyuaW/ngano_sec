# Ngano Secondary and Senior School Website

The official website for Ngano Secondary and Senior School, Ngano, Nyandarua County, Kenya. It is a data-driven single-page app built with React, TypeScript, Tailwind CSS and React Router.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-8-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**Live site:** [nganosecondary.sc.ke](https://nganosecondary.sc.ke)

---

## Table of contents

- [Ngano Secondary and Senior School Website](#ngano-secondary-and-senior-school-website)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
  - [What changed in the refactor](#what-changed-in-the-refactor)
  - [Features](#features)
  - [Routes](#routes)
  - [Project structure](#project-structure)
  - [Architecture](#architecture)
  - [Getting started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
    - [Production build](#production-build)
  - [Available scripts](#available-scripts)
  - [Editing content](#editing-content)
  - [Deployment](#deployment)
  - [Accessibility](#accessibility)
  - [Contact](#contact)
  - [Author and license](#author-and-license)

## Overview

The site gives parents, students, staff and alumni one place to find:

- **Home**: a hero carousel, welcome and leadership messages, mission and vision, news and events, Competency-Based Education (CBE) pathways, downloadable resources, a photo gallery, testimonials, a feedback form, a location map and contact details.
- **Departments**: Academics, Games, Student Support and Music, each with its own page and head-of-department message.
- **Portals**: login screens for the Student, Staff and Alumni portals.

## What changed in the refactor

The site started as a static project: three HTML pages (`index.html`, `departments.html`, `login.html`), hand-written CSS and vanilla JavaScript. The refactor rebuilt it as a React + TypeScript app.

| Area          | Before                                                                           | After                                                                                                                                  |
| ------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Stack         | Vanilla HTML, CSS, JS                                                            | React 19, TypeScript, Tailwind CSS 4, Vite                                                                                             |
| Routing       | Separate HTML files, hash anchors (`#games`) and query strings (`?portal=staff`) | React Router in declarative mode with nested routes (`/departments/games`, `/portals/staff`)                                           |
| Content       | Hard-coded in the markup                                                         | Typed data modules in `src/data/`                                                                                                      |
| UI            | Duplicated markup per page                                                       | Reusable components (`Button`, `Card`, `Section`, `PageHero`, `Icon` and more)                                                         |
| Layout        | Header and sidebar copied into every page                                        | One shared `AppLayout` with an `<Outlet />`                                                                                            |
| Navigation    | Fixed sidebar                                                                    | A horizontal navbar with hover dropdowns on large screens and a slide-in menu on mobile                                                |
| Icons         | Font Awesome via CDN                                                             | `lucide-react`, tree-shaken through one `Icon` wrapper                                                                                 |
| Styling       | Three global stylesheets                                                         | Tailwind utilities with semantic design tokens in `src/index.css`                                                                      |
| Accessibility | Partial ARIA labels                                                              | Skip link, landmarks, focus management on route change, keyboard-operable menus, carousel and lightbox, and respect for reduced motion |

## Features

- **Responsive navigation**
  - **Desktop (1280px and up):** a horizontal navbar. Hovering over or focusing **Departments** or **Portals** opens a dropdown. Dropdowns also open on click or <kbd>Enter</kbd>, close on <kbd>Esc</kbd> (focus returns to the menu button) or when focus leaves them, and close after you navigate.
  - **Tablet and mobile:** a menu button opens a slide-in panel with collapsible Departments and Portals groups. Opening it moves focus into the panel. It closes on <kbd>Esc</kbd> or a backdrop click, locks page scrolling while open, and is made `inert` while closed so hidden links can't be reached with the keyboard.
- **Hero carousel**: autoplays and can be paused. It has previous/next buttons and slide indicators, and it stops autoplay when the user prefers reduced motion.
- **Gallery lightbox**: a native `<dialog>` with keyboard navigation between images.
- **Feedback form**: validates input in the browser and sends messages through [Web3Forms](https://web3forms.com). It shows success and error states.
- **Departments**: a filter bar and nested routes. Each category page has its own document title and links that can be shared.
- **Portals**: a tabbed switch between Student, Staff and Alumni, a show/hide password toggle and a "Forgot password" email link.
- **Resources**: downloadable syllabus and CBE implementation PDFs served from `public/downloads/`.
- **Scroll and focus management**: each route change scrolls to the top and moves focus to the main content. In-page anchors scroll smoothly.
- **Back-to-top button** and an embedded location map.

> **Note:** The portal login screens are front-end only. Submitting the form only shows a confirmation; it does not check credentials. A real authentication backend is scheduled for implementation.

## Routes

| Path                                              | Page                                                           |
| ------------------------------------------------- | -------------------------------------------------------------- |
| `/`                                               | Home                                                           |
| `/departments`                                    | All departments                                                |
| `/departments/:slug`                              | One category: `academics`, `games`, `student-support`, `music` |
| `/portals`                                        | Redirects to the default portal                                |
| `/portals/:portalId`                              | Portal login: `students`, `staff`, `alumni` |
| `*`                                               | 404 Not Found                                                  |

The route tree is in `src/App.tsx`:

```tsx
<Routes>
  <Route element={<AppLayout />}>
    <Route index element={<HomePage />} />
    <Route path="departments" element={<DepartmentsLayout />}>
      <Route index element={<DepartmentsOverviewPage />} />
      <Route path=":slug" element={<DepartmentCategoryPage />} />
    </Route>
    <Route path="portals">
      <Route index element={<Navigate to={defaultPortalId} replace />} />
      <Route path=":portalId" element={<PortalLoginPage />} />
    </Route>
    {/* 404 */}
  </Route>
</Routes>
```

## Project structure

```text
ngano_sec/
├── index.html                  # Vite entry HTML (meta tags, fonts, root element)
├── public/
│   ├── images/                 # alumni, background, gallery, hero-slides, logo, teachers
│   └── downloads/              # Syllabus and CBE PDFs
├── src/
│   ├── main.tsx                # Mounts <App /> inside <BrowserRouter>
│   ├── App.tsx                 # Declarative route tree
│   ├── index.css               # Tailwind import, design tokens, base styles
│   ├── types/
│   │   └── index.ts            # Shared TypeScript types for all content
│   ├── data/                   # All site content, with no JSX
│   │   ├── site.ts             # Name, motto, contact details, map, feedback config
│   │   ├── navigation.ts       # Navbar and menu structure
│   │   ├── home.ts             # Hero slides, welcome, leadership, mission and vision
│   │   ├── academics.ts        # CBE pathways and resources
│   │   ├── community.ts        # News, events, testimonials, gallery
│   │   ├── departments.ts      # Department categories and heads of department
│   │   └── portals.ts          # Student, Staff and Alumni portal definitions
│   ├── components/
│   │   ├── ui/                 # Reusable building blocks
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── section.tsx
│   │   │   ├── page-hero.tsx
│   │   │   ├── external-link.tsx
│   │   │   └── icon.tsx        # Single lucide-react icon registry
│   │   └── layout/             # App shell
│   │       ├── app-layout.tsx      # Header, <Outlet />, footer, skip link
│   │       ├── site-header.tsx     # Top contact bar and main header
│   │       ├── desktop-nav.tsx     # Horizontal navbar with hover dropdowns
│   │       ├── mobile-menu.tsx     # Slide-in panel
│   │       ├── mobile-menu-nav.tsx # Collapsible mobile links
│   │       ├── site-footer.tsx
│   │       ├── scroll-manager.tsx  # Scroll and focus on route change
│   │       └── back-to-top.tsx
│   ├── features/               # Page sections grouped by domain
│   │   ├── home/               # Hero carousel, news, CBE, resources, gallery, lightbox, feedback, contact
│   │   ├── departments/        # Departments layout, pages and cards
│   │   └── portals/            # Portal login page and password field
│   ├── pages/                  # Route-level pages (home, legacy redirects, 404)
│   ├── hooks/                  # useMediaQuery, useDocumentTitle
│   └── lib/                    # cn() class helper, navigation helpers
├── vite.config.ts              # React and Tailwind plugins, @/ path alias
├── tsconfig*.json              # TypeScript project references
└── vercel.json                 # SPA rewrites and security headers
```

## Architecture

- **Data is kept apart from presentation.** Everything a visitor reads, including text, links, images, departments, portals and navigation, lives in typed modules under `src/data/`. Components get that data as props or import it. They never hard-code content.
- **Reusable UI.** `components/ui` holds small primitives that know nothing about this site. `features/*` puts them together into sections for one area, and `pages/` and the route elements assemble whole pages.
- **One layout.** `AppLayout` renders the header, footer, skip link and scroll manager once. Each route renders inside its `<Outlet />`. `DepartmentsLayout` is a nested layout that adds the shared departments hero and filter bar.
- **Navigation built from data.** The desktop navbar and the mobile menu both read `src/data/navigation.ts`, so a link you add there shows up in both.
- **Design tokens.** Colours, fonts and radii are defined once in `src/index.css` with Tailwind's `@theme` and used through semantic classes such as `bg-primary` and `text-muted-foreground`.
- **Path alias.** `@/` points to `src/`, for example `import { Button } from "@/components/ui/button"`.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20.19 or newer (22 LTS or 24 recommended)
- [npm](https://www.npmjs.com) (the repo ships a `package-lock.json`). pnpm and yarn also work.

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/munyuaW/ngano_sec.git
cd ngano_sec

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser. Saved changes reload instantly.

### Production build

```bash
npm run build     # Type-checks, then builds optimised files into dist/
npm run preview   # Serves the dist/ build locally to check it
```

## Available scripts

| Command          | Description                                                      |
| ---------------- | ---------------------------------------------------------------- |
| `npm run dev`    | Start the Vite dev server with hot module replacement            |
| `npm run build`  | Type-check with `tsc -b`, then build for production into `dist/` |
| `npm run preview`| Serve the production build locally                               |
| `npm run typecheck`| Run the TypeScript compiler without building                     |

## Editing content

Most updates only need changes to one file in `src/data/`. You do not need to touch any components.

| To change...                                 | Edit                      |
| -------------------------------------------- | ------------------------- |
| Phone, email, address, map or motto          | `src/data/site.ts`        |
| Hero slides, welcome or leadership messages  | `src/data/home.ts`        |
| News, events, testimonials or gallery images | `src/data/community.ts`   |
| CBE pathways or downloadable resources       | `src/data/academics.ts`   |
| Departments and heads of department          | `src/data/departments.ts` |
| Portal names, descriptions or field labels   | `src/data/portals.ts`     |
| Navbar and mobile menu links                 | `src/data/navigation.ts`  |

**Adding an image or PDF:** put the file in `public/images/...` or `public/downloads/...` and refer to it with a root-relative path such as `/images/gallery/sports-day.jpg`.

**Adding a department category:** add an entry to `src/data/departments.ts`. Its `slug` becomes the `/departments/<slug>` route, and the filter bar, navbar dropdown and mobile menu pick it up automatically.

TypeScript checks every data file against the types in `src/types/index.ts`. A missing or misspelled field shows up as an error in `npm run typecheck`.

## Deployment

The site deploys to [Vercel](https://vercel.com). Vercel detects Vite and runs `npm run build`, which outputs `dist/`. `vercel.json` provides:

- **SPA rewrites:** any path that is not a static asset is served `index.html`, so deep links such as `/departments/music` work when the page is refreshed.
- **Security headers:** `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security` and a restrictive `Permissions-Policy`.

On any other static host, configure a similar fallback that serves `index.html` for unknown routes.

## Accessibility

- A skip-to-content link and semantic landmarks (`header`, `nav`, `main`, `footer`)
- Focus moves to the main content after each route change, and each page sets a descriptive document title
- Dropdowns, the mobile menu, the carousel and the lightbox all work with a keyboard and expose the right ARIA state (`aria-expanded`, `aria-current`, `aria-controls`)
- A visible focus ring on every interactive element
- Autoplay and animations respect `prefers-reduced-motion`
- Form fields have labels, input validation and announced error messages
- Alt text on content images, and icons hidden from screen readers when they are decorative

## Contact

- **Email:** [nganosecondaryschool@gmail.com](mailto:nganosecondaryschool@gmail.com)
- **Phone:** +254 115 080 359
- **Location:** Ngano, Nyandarua County, Kenya

## Author and license

Created by [munyuaw](https://munyuadev.co.ke).

© 2025 Ngano Secondary. All rights reserved.
