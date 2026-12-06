# Uzaif — Ansari

Editorial portfolio for **Mohd Uzaif Ansari** — Computer Science & Engineering undergraduate (B.Tech 2023–2027), Artificial Intelligence Intern at EdiGlobe, and IEEE UPCON 2026 published researcher.

## Features

- Full-viewport burgundy and cream (`#efeee9`) editorial hero built with React, TypeScript, and Tailwind CSS
- Layered portrait cutout positioned above the continuous horizontal marquee (`Uzaif — Ansari`)
- Staggered entrance animations with `prefers-reduced-motion` support
- Responsive mobile navigation drawer and slide-over **Story**, **Jobs**, and **Message** panels covering education, technical skills, experience, projects, IEEE research, and direct resume access

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer) — or [Bun](https://bun.sh/)

## Run Locally

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. **Install dependencies**

   Using `npm`:

   ```bash
   npm install
   ```

   Or using `bun`:

   ```bash
   bun install
   ```

3. **Environment variables (optional)**

   The portfolio runs out of the box with no API keys required. If you need environment variables later, copy `.env.example` to `.env` (never commit `.env`):

   ```bash
   cp .env.example .env
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server on port `3000` |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Remove build output (`dist/`) |

## Project Structure

```text
├── index.html                        # HTML entry point and font loading
├── public/assets/aistudio/           # Portrait image and resume PDF
├── src/
│   ├── App.tsx                       # Main hero layout and mobile drawer
│   ├── components/SectionDrawer.tsx  # Slide-over Story / Jobs / Message panels
│   ├── data/resume.ts                # Portfolio copy and resume data
│   ├── hooks/useCutoutPortrait.ts    # Client-side studio backdrop cutout
│   ├── index.css                     # Tailwind theme and animations
│   └── main.tsx                      # React root mount
├── package.json
└── vite.config.ts
```
