import { slugs } from "./content.mjs";
const base = (process.env.NUXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
const routes = ["/", "/ar/"].flatMap((root) => [
  root,
  ...slugs.map((s) => root + "projects/" + s + "/"),
]);
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  experimental: { payloadExtraction: false, sharedPrerenderData: false },
  features: { inlineStyles: true },
  css: ["~/site.css"],
  runtimeConfig: { public: { siteUrl: base } },
  app: {
    head: {
      link: [{ rel: "icon", href: "/favicon.svg" }],
      script: [
        ...(process.env.VERCEL_ENV === "production" && base ? [
          { innerHTML: "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};window.si=window.si||function(){(window.siq=window.siq||[]).push(arguments)};" },
          { src: "/_vercel/insights/script.js", defer: true },
          { src: "/_vercel/speed-insights/script.js", defer: true },
        ] : []),
        {
          innerHTML:
            "try{document.documentElement.dataset.mode=localStorage.getItem('mode')||'dark'}catch{}",
        },
      ],
    },
  },
  nitro: {
    prerender: { routes },
    hooks: {
      async "prerender:done"(ctx) {
        const fs = await import("node:fs/promises");
        const path = ".output/public/";
        await fs.mkdir(path, { recursive: true });
        await fs.writeFile(
          path + "404.html",
          '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>404 | BarakatDev</title><body style="background:#081422;color:white;text-align:center;padding:15vh 0;font:20px sans-serif"><h1>404</h1><p>Page not found · الصفحة غير موجودة</p><a style="color:#63e6cf" href="/">Home</a> · <a style="color:#63e6cf" href="/ar/">الرئيسية</a></body></html>',
        );
        await fs.writeFile(
          path + "robots.txt",
          "User-agent: *\nAllow: /\n" +
            (base ? "Sitemap: " + base + "/sitemap.xml\n" : ""),
        );
        if (base)
          await fs.writeFile(
            path + "sitemap.xml",
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
              routes
                .map((r) => "<url><loc>" + base + r + "</loc></url>")
                .join("") +
              "</urlset>",
          );
      },
    },
  },
});
