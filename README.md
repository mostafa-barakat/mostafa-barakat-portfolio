# Mostafa Barakat | Software Engineering Portfolio

[Live Website](https://mostafa-barakat-portfolio-nine.vercel.app/) · [Arabic Version](https://mostafa-barakat-portfolio-nine.vercel.app/ar/) · [LinkedIn](https://www.linkedin.com/in/mostafadbarakat/) · [GitHub](https://github.com/mostafa-barakat)

A bilingual software engineering portfolio showcasing my full-stack projects, technical experience, and software development skills through an immersive, scroll-driven 3D experience.

![Portfolio Cover](public/social.jpg)

## Features

- Immersive 3D scrollytelling experience
- Scroll-driven camera movement
- Real-time WebGL rendering
- Smooth scrolling and cinematic transitions
- English and Arabic with RTL support
- Dark and light themes
- Responsive layouts
- Interactive project galleries
- Downloadable CV and project showcases
- Static site generation and SEO optimization
- Reduced-motion support

## Technology Stack

| Technology | Purpose |
|------------|---------|
| Nuxt 4 | Application framework |
| Vue 3 | Component-based user interface |
| Three.js | 3D scene and camera |
| WebGL 2 | Real-time graphics rendering |
| GLSL | Custom shaders |
| Lenis | Smooth scrolling |
| CSS3 | Responsive layouts and transitions |
| Vercel | Hosting and deployment |

## Featured Projects

### SALWNI
Multi-tenant SaaS platform for salon management, scheduling, inventory and financial reporting.

[View Case Study](https://mostafa-barakat-portfolio-nine.vercel.app/projects/salwni/)

### Sabbara Post
Backend development for a digital media and fact-checking platform.

[View Case Study](https://mostafa-barakat-portfolio-nine.vercel.app/projects/sabbara-post/)

### SouqHub
An Arabic multi-vendor e-commerce marketplace.

[View Case Study](https://mostafa-barakat-portfolio-nine.vercel.app/projects/souqhub/)

## 3D Experience

The portfolio uses Three.js and WebGL to create a continuous
three-dimensional environment within each page.

Scroll progress controls camera movement along a curved path
through floating programming symbols, code snippets and flowing
data streams.

The implementation includes:

- Perspective camera and curved camera paths
- Procedural 3D geometry
- Custom GLSL shaders
- Dynamic scene colors
- Pointer-based parallax
- On-demand rendering
- Reduced-motion accessibility

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git

### Installation

```bash
git clone https://github.com/mostafa-barakat/mostafa-barakat-portfolio.git
cd mostafa-barakat-portfolio
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

## Production Build

```bash
npm run generate
node check-build.mjs
npm run preview
```

## Project Structure

| File | Responsibility |
|------|----------------|
| app/components/ProfilePage.vue | Portfolio interface |
| app/components/StoryScene.vue | Scroll and animation management |
| app/world.js | Three.js environment and camera |
| app/site.css | Styling and responsive design |
| app/pages/ | Bilingual routing |
| content.mjs | Portfolio content |
| public/ | Images, fonts and downloadable documents |
| nuxt.config.ts | Application and SEO configuration |
| check-build.mjs | Static build verification |

## SEO and Performance

- Static HTML generation
- Canonical URLs
- Multilingual hreflang tags
- XML sitemap
- Responsive images
- Locally hosted fonts
- Lazy-loaded 3D environment
- Vercel Web Analytics
- Vercel Speed Insights

## Deployment

The portfolio is deployed on Vercel through GitHub integration.

- Build command: `NITRO_PRESET=static npm run generate && node check-build.mjs`
- Output directory: `.output/public`
- Production environment variable: `NUXT_PUBLIC_SITE_URL`

## Author

**Mostafa Barakat**

Full-Stack Software Engineer | Computer Systems Engineering

Gaza, Palestine

- [Portfolio](https://mostafa-barakat-portfolio-nine.vercel.app/)
- [LinkedIn](https://www.linkedin.com/in/mostafadbarakat/)
- [GitHub](https://github.com/mostafa-barakat)

## Third-Party Licenses

License notices for Three.js, Lenis, Inter and Cairo are included
in the public directory.
