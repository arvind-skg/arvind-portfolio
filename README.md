# Arvind S.K. — Developer Portfolio

Personal developer portfolio website for **Arvind S.K.**, Information Technology undergraduate and full-stack developer at SRM Institute of Science and Technology, Ramapuram, Chennai.

## Overview

Built with an editorial, typography-led layout featuring warm ivory surfaces, serif display headings, restrained burgundy accents, and interactive project showcases—including a dedicated **SOW CARE Charitable Trust** before-and-after website comparison slider and full case study views for seven engineering and design projects.

## Features

- **Editorial Portfolio Layout**: Clean 12-column grid with `Newsreader`, `Inter`, and `JetBrains Mono` typography.
- **Interactive Project Showcase**: Category filtering (`All`, `Full Stack`, `AI/ML`, `Web`, `Geospatial`, `Security`, `Sustainability`) across featured and secondary projects (**GeoThamizh**, **VeritasAI**, **SkillBridge**, **AquaHarvest**, **Care Corner**, **SafeRoute**).
- **Project Case Study Modal**: Multi-image screenshot gallery, problem/solution breakdown, architecture workflow, learnings, GitHub repository links, and Previous/Next project navigation.
- **SOW CARE Before & After Comparison**: Accessible touch, mouse, and keyboard-controlled comparison slider with three real screenshot pairs (`Before` vs `After`), browser preview frame, and contribution breakdown.
- **Complete Profile Sections**: Hero with monochrome portrait, About with speaking portrait, Experience timeline, Technical Skills, Leadership & Achievements, Education, Certifications, Contact (with copy-to-clipboard email), and downloadable Resume PDF.
- **Accessible & Responsive**: Respects `prefers-reduced-motion`, mobile-friendly navigation drawer, and semantic HTML.

## Tech Stack

- **Framework**: React 19, Vite 8, TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Icons**: Framer Motion, Lucide React

## Project Structure

```text
arvind-portfolio/
├── public/
│   ├── images/                   # Project screenshots & SOW CARE before/after pairs
│   ├── Arvind_SK_Resume.pdf      # Downloadable resume PDF
│   └── favicon.svg               # Site favicon
├── src/
│   ├── assets/
│   │   └── portraits/            # Monochrome profile & speaking portraits (pic1.png, pic2.png)
│   ├── components/
│   │   ├── About.tsx
│   │   ├── BeforeAfterSlider.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CredentialsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── Skills.tsx
│   │   └── SowCareShowcase.tsx
│   ├── data/
│   │   └── portfolio.ts          # Central typed content & project metadata
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## Installation & Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/arvind-skg/arvind-portfolio.git
   cd arvind-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Typecheck & Production Build**
   ```bash
   npm run typecheck
   npm run build
   npm run preview
   ```

## Deployment

The production build outputs static files to `dist/`, which can be deployed directly to any static host:

- **Vercel / Netlify**: Connect the GitHub repository with build command `npm run build` and output directory `dist`.
- **GitHub Pages**: Build with `npm run build` and publish the `dist/` folder (set `base` in `vite.config.ts` to `'/arvind-portfolio/'` if deploying to `https://<user>.github.io/arvind-portfolio/`).

## Updating Content & Assets

- **Project Screenshots**: Replace or add images in `public/images/` and update paths in `src/data/portfolio.ts`.
- **Portraits**: Replace `src/assets/portraits/pic1.png` or `src/assets/portraits/pic2.png`.
- **Resume**: Replace `public/Arvind_SK_Resume.pdf`.
- **Links & Contact**: Update `PROFILE` and `PROJECTS` in `src/data/portfolio.ts`.
