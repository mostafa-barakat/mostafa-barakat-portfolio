# BarakatDev Portfolio · V2.1

Mostafa Barakat’s bilingual software engineering portfolio. Built with Nuxt 4 and Vue 3. The site includes three case studies, fifteen gallery images, two downloadable project showcases and an English CV.

![Portfolio cover](public/social.jpg)

## Run locally
Use Node 24. On a fresh clone run `npm ci`. On an installed V2 project the updater preserves dependencies. Run `npm run dev` for development.

## Check the static build
Run `npm run generate`, then `node check-build.mjs` and `npm run preview`. Check the English and Arabic pages, both color themes, PDF downloads and external links. The checker covers local assets only.

## Deployment
Use this directory as the root of a new repository. Keep the legacy Laravel project in its existing repository. Build with `npm run generate && node check-build.mjs` and serve `.output/public` from the domain root. Set NUXT_PUBLIC_SITE_URL to the final HTTPS origin for production only, then rebuild. Without it, the pages request no indexing and omit the sitemap.

## Maintenance
Edit content.mjs for project and experience data and app/components/ProfilePage.vue for navigation and page copy. Public contact links, CV and showcase files are intentionally downloadable. Keep private files outside public/. Inter and Cairo font licenses are in public/.
