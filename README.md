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

- **Profile, links, resume path, and projects**: Edit `src/data/projects.ts`.
- **Design tokens (colors, typography, spacing, motion)**: Edit `src/styles/tokens.css`.
- **Resume PDF**: Replace `public/Adnan_Idrisi_Resume.pdf` (filename referenced by `PROFILE.resumePath`).

## Replacing Placeholder Media & Live Demo URLs

1. Add your screenshots or short looping videos (MP4/WebM) to `public/media/` (for example `public/media/repolens.png`).
2. Update `ProjectDetail.tsx` or `projects.ts` to render your image/video inside the 16:9 media frame.
3. When `Aether` or `Creator Support Platform` are deployed, add `liveUrl: 'https://...'` and update `status: 'Live'` in `src/data/projects.ts`.

## Deploying to Vercel & Domain Cutover

1. Push this folder to a new GitHub repository (for example `AdnanIdrisi/adnan-portfolio`).
2. Import the repository in Vercel and deploy to get a `*.vercel.app` preview URL.
3. Once approved, add `adnanidrisi.me` in **Vercel → Project Settings → Domains** and update your DNS records to point to Vercel.
4. To roll back, point DNS back to GitHub Pages (`AdnanIdrisi/Portfolio`).
