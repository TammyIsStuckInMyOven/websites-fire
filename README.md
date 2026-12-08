# Biomedical Portfolio (`websites-fire`)

A clean, responsive personal portfolio website built for **Abdullah Al Zubaidi** using React, TypeScript, Vite, and Tailwind CSS.

**Live Site:** [abdullah.idwhatname.workers.dev](https://abdullah.idwhatname.workers.dev)

---

## Overview

`websites-fire` is a single-page portfolio web application designed to showcase academic background, technical projects, skills, and contact details in a fast, modern interface.

## Features

- **Responsive Single-Page Layout** — Sticky navigation bar with smooth scrolling across Home, Projects, Skills, About, and Contact sections.
- **Interactive UI Elements** — Subtle animated gradient backdrops and custom CSS hover interactions.
- **Dark Mode Ready** — Built with Tailwind CSS utility classes supporting light and dark palettes.
- **Integrated Contact Form** — Ready-to-use Formspree contact submission flow alongside direct social links.
- **Fast Static Builds** — Powered by Vite for near-instant HMR during development and optimized production bundles.

## Tech Stack

- **Frontend:** React 18, TypeScript
- **Styling:** Tailwind CSS, PostCSS, Autoprefixer
- **Build Tool:** Vite 5
- **Deployment:** Vercel (also compatible with Netlify and GitHub Pages)

## Setup & Installation

```bash
# Clone the repository
git clone https://github.com/TammyIsStuckInMyOven/websites-fire.git
cd websites-fire

# Install dependencies
npm install
```

## Usage

```bash
# Start the local development server (default: http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

### Deployment

- **Vercel:** Import the repository directly—Vite is detected automatically with zero configuration.
- **Netlify:** Set the build command to `npm run build` and the publish directory to `dist`.
