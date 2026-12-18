# Laasya Shanmukhi Sai Kanneganti — Portfolio

Personal developer portfolio showcasing my projects, skills, experience, education, and achievements. Built with React, TypeScript, TanStack Start, Tailwind CSS, Framer Motion, and Three.js.

## Features

- Interactive 3D hero and globe visuals with graceful reduced-motion and non-WebGL fallbacks
- Responsive sections for About, Skills, Experience, Education, Projects, Achievements, and Contact
- Dark and light theme toggle
- Resume download button
- Contact form backed by a server function and database storage

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **3D Graphics:** Three.js, React Three Fiber, Drei
- **Routing / SSR:** TanStack Start & TanStack Router
- **Backend & Storage:** Supabase / PostgreSQL, Drizzle ORM, Zod
- **Tooling:** Vite, Vitest, ESLint, Prettier

## Project Structure

- `src/data/portfolio.ts` — portfolio copy, links, projects, experience, and achievements
- `src/components/portfolio/` — page section components
- `src/components/three/` — Three.js scenes and `Scene3D` wrapper
- `src/routes/` — TanStack Start routes and root layout
- `src/lib/` — contact schema/server function, theme helper, and utilities
- `drizzle/` — database schema and migrations

## Getting Started

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env` and fill in your environment variables before running the contact form backend.

## Available Scripts

- `npm run dev` — start the development server
- `npm run build` — build for production
- `npm run preview` — preview the production build locally
- `npm run test` — run tests with Vitest
- `npm run lint` — run ESLint
- `npm run format` — format files with Prettier

## Contact

- Email: laasyashanmukhisaik@gmail.com
- GitHub: https://github.com/Laasya80
- LinkedIn: https://www.linkedin.com/in/laasya-shanmukhi-sai-kanneganti-66a3972b9
