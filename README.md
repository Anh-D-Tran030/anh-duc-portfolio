# Anh Duc Tran Portfolio

Personal portfolio site for Anh Duc Tran: UTS Bachelor of Artificial Intelligence student targeting Applied AI, Machine Learning, and Backend Engineering internships in Sydney, and Co-Founder & CTO of Vaylo Technologies.

The home page covers selected work, experience, skills and contact. Each project opens on its own page (`#operational-rag`, for example) with a step diagram of how it works.

## Stack

- **React 19** + **TypeScript**
- **Vite** (dev server + build)
- Plain CSS with custom properties, CSS and Web Animations, and the View Transitions API
- **WebGL2** for the light, with no graphics library
- **Mona Sans**, self-hosted through Fontsource

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the Vite dev server (HMR)
npm run build    # type-check and build for production
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## Project structure

```
src/
  components/    page sections, project pages and diagrams
  data/          content: site, projects, experience, skills, resumes
  hooks/         hash routing with page transitions, active section
  light/         the neural network, its shader and the canvases it lights
  types/         shared TypeScript interfaces
  index.css      design tokens and styles
```

Content is data-driven: edit the files in `src/data/` to update it without touching the components. A new project also needs a picture in `components/Showcase.tsx`, a phone banner in `components/Banner.tsx` and a crop in `light/crops.ts`.

## The light

The background is a real classifier: 337 weights, trained in the visitor's browser on two interleaved spirals (`light/network.ts`). A shader evaluates the same weights for every pixel (`light/shader.ts`), so colour is the predicted class and brightness is the confidence. Training takes about five seconds, then drawing stops. Without WebGL2 a CSS gradient takes its place, and with reduced motion only the finished result is shown.

## Resumes

Resume buttons (header, introduction and contact panel) render only when `src/data/resumes.ts` lists a file. Put the PDF in `public/resume/` and add an entry.

## Demo videos

Put the recording and a poster image in `public/demo/`, then set `demo` on the project in `src/data/projects.ts`.
