# Adnan Idrisi — Portfolio

Personal portfolio for Mohammad Adnan Idrisi built with Vite, React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis, and Three.js.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Editing Content

- **Profile, skills, timeline, achievements, and links**: Edit `src/data/profile.ts`.
- **Projects (`/projects/:slug`)**: Edit `src/data/projects.ts`.
- **Design tokens (colors, typography, spacing, motion)**: Edit `src/styles/tokens.css`.
- **Resume PDF**: Replace `public/Adnan_Idrisi_Resume.pdf`.

## Adding Screenshots & Live Demo URLs

1. Place verified application screenshots in `public/media/<slug>/`.
2. Update `SelectedProjects.tsx` and `ProjectDetail.tsx` to render your image inside the preview frame.
3. When a project is deployed, add `demoUrl: 'https://...'` in `src/data/projects.ts`.

## Deploying to Vercel & Domain Cutover

1. Push this folder to a new GitHub repository (e.g. `AdnanIdrisi/adnan-portfolio`).
2. Import the repository in Vercel to preview on `*.vercel.app` while keeping `adnanidrisi.me` on the old repository.
3. Once approved, add `adnanidrisi.me` in **Vercel → Project Settings → Domains** and update your DNS records.
