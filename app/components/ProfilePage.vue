<script setup>
import {
  work,
  history,
  links,
  email,
  github,
  slugs,
  studies,
  live,
  skills,
  gallery,
  highlights,
} from "../../content.mjs";
const { arabic = false, id } = defineProps({ arabic: Boolean, id: Number });
const i = Number(arabic),
  t = (a, b) => (arabic ? b : a),
  home = t("/", "/ar/"),
  path = id < 0 ? "" : "projects/" + slugs[id] + "/",
  other = t("/ar/", "/") + path;
const nav = [
  ["intro", "Home", "الرئيسية"],
  ["about", "About", "نبذة"],
  ["work", "Projects", "المشاريع"],
  ["skills", "Skills", "المهارات"],
  ["experience", "Experience", "الخبرة"],
  ["contact", "Contact", "تواصل"],
];
const item = work[id],
  pics = gallery.slice([0, 6, 11][id], [6, 11, 15][id]);
const title =
  (item ? item[0] + " | " : "") +
  t(
    "Mostafa Barakat | Full-Stack Software Engineer",
    "مصطفى بركات | مهندس برمجيات",
  );
const desc = item
  ? item[5][i]
  : t(
      "I build full-stack web applications and REST APIs using PHP, Laravel, Vue.js, Nuxt.js and TypeScript. My work includes multi-tenant SaaS platforms, digital media systems and e-commerce applications.",
      "أطوّر تطبيقات الويب وواجهات برمجة التطبيقات باستخدام PHP وLaravel وVue.js وNuxt.js وTypeScript. تشمل خبرتي منصات البرمجيات كخدمة (SaaS)، والإعلام الرقمي والتجارة الإلكترونية.",
    );
const base = useRuntimeConfig().public.siteUrl.replace(/\/$/, "");
const image = base + "/" + (item ? item[1] + ".jpg" : "social.jpg");
const coverSet = name => [400, 800, 1280]
  .map(w => `/optimized/${name}-${w}.webp ${w}w`).join(", ");
const font = t("/inter-latin-wght-normal.woff2", "/cairo-arabic-wght-normal.woff2");
useHead({ link: [{ rel: "preload", as: "font", type: "font/woff2", crossorigin: "anonymous", href: font }] });
useSeoMeta({
  ogUrl: base ? base + home + path : undefined,
  ogSiteName: "BarakatDev",
  ogImageAlt: item ? item[0] : "Mostafa Barakat | Full-Stack Software Engineer",
  ogImageWidth: 1280,
  ogImageHeight: 640,
  title,
  description: desc,
  ogTitle: title,
  ogDescription: desc,
  ogImage: image,
  ogType: "website",
  twitterCard: "summary_large_image",
  twitterImage: image,
  robots: base ? "index, follow" : "noindex",
});
useHead({
  htmlAttrs: { lang: t("en", "ar"), dir: t("ltr", "rtl") },
  link: base
    ? [
        { rel: "canonical", href: base + home + path },
        ...["en", "ar", "x-default"].map((lang) => ({
          rel: "alternate",
          hreflang: lang,
          href: base + (lang === "ar" ? "/ar/" : "/") + path,
        })),
      ]
    : [],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person", "@id": base + "/#mostafa",
            name: "Mostafa Barakat", alternateName: "مصطفى بركات",
            jobTitle: "Full-Stack Software Engineer",
            url: base + "/", image: base + "/avatar.jpg",
            sameAs: [links.LinkedIn, github],
          },
          {
            "@type": "WebSite", "@id": base + "/#website",
            name: "BarakatDev", url: base + "/", inLanguage: ["en", "ar"],
            author: { "@id": base + "/#mostafa" },
          },
          {
            "@type": "WebPage", name: title, description: desc,
            url: base + home + path, inLanguage: t("en", "ar"),
            isPartOf: { "@id": base + "/#website" },
            author: { "@id": base + "/#mostafa" },
          },
        ],
      }),
    },
  ],
});
const menu = ref(false),
  current = ref(item ? "work" : "intro"),
  modal = ref(),
  index = ref(0),
  light = ref(false);
const scroll = () => {
  if (item) {
    current.value = "work";
    return;
  }
  current.value = nav
    .filter(
      ([n]) => document.getElementById(n)?.getBoundingClientRect().top <= 160,
    )
    .at(-1)?.[0];
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 5)
    current.value = "contact";
};
onMounted(() => {
  light.value = document.documentElement.dataset.mode === "light";
  scroll();
  window.addEventListener("scroll", scroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", scroll));
function toggle() {
  light.value = !light.value;
  const mode = light.value ? "light" : "dark";
  document.documentElement.dataset.mode = mode;
  try {
    localStorage.setItem("mode", mode);
  } catch {}
}
function move(n) {
  index.value = (index.value + n + pics.length) % pics.length;
}
const cv = "/Mostafa_Barakat_CV.pdf";
const docs = [
  "/SALWNI_Project_Showcase.pdf",
  "/Sabbara_Post_Backend_Development_Showcase.pdf",
];
const status = ref("");
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email);
    status.value = t("Copied", "تم النسخ");
  } catch {
    status.value = t(
      "Select the address to copy manually",
      "حدّد العنوان لنسخه يدويًا",
    );
  }
}
const projectLink = (n) =>
  home + "projects/" + slugs[(id + n + slugs.length) % slugs.length] + "/";
</script>
<template>
  <header @keydown.esc="menu = false">
    <div class="bar">
      <a :href="home" class="brand" dir="ltr">Barakat<span>Dev.</span></a>
      <nav :class="{ open: menu }">
        <a
          v-for="[key, en, ar] in nav"
          :key="key"
          :aria-current="current === key ? 'location' : undefined"
          :class="{ active: current === key }"
          :href="home + '#' + key"
          @click="menu = false"
          >{{ t(en, ar) }}</a
        >
      </nav>
      <div class="tools">
        <a :href="other" class="pill">{{ t("العربية", "English") }}</a><button
          @click="toggle"
          :aria-label="t('Switch theme', 'تبديل المظهر')"
          :aria-pressed="light"
        >
          <svg viewBox="0 0 24 24">
            <path v-if="light" d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />
            <g v-else>
              <circle cx="12" cy="12" r="4" />
              <path
                d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"
              />
            </g>
          </svg></button
        ><a class="pill topcv" :href="cv" download>CV ↓</a
        ><button
          class="hamb"
          @click="menu = !menu"
          :aria-expanded="menu"
          :aria-label="t('Menu', 'القائمة')"
        >
          {{ menu ? "×" : "☰" }}
        </button>
      </div>
    </div>
  </header>
  <main class="story" :class="{ study: item }">
    <StoryScene :project="id" />
    <template v-if="!item">
      <div class="launch"><section id="intro">
        <div>
          <small
            >{{ t("Gaza, Palestine", "غزة، فلسطين") }} &nbsp; / &nbsp;
            {{ t("Open to work", "متاح للعمل") }}</small
          >
          <h1>{{ t("Mostafa Barakat", "مصطفى بركات") }}</h1>
          <strong>{{
            t("Full-Stack Software Engineer", "مهندس برمجيات | Full Stack")
          }}</strong>
          <p>{{ desc }}</p>
          <div class="actions">
            <a href="#work" class="btn">{{
              t("View projects", "تصفّح المشاريع")
            }}</a><a class="pill" :href="cv" download
              >{{ t("Download CV", "تحميل السيرة الذاتية") }} ↓</a
            >
          </div>
          <div class="actions social">
            <a :href="links.LinkedIn">LinkedIn</a><a :href="github">GitHub</a>
          </div>
        </div>
        <div class="photo">
          <img
            src="/avatar.jpg"
            fetchpriority="high"
            loading="eager"
            alt="Mostafa Barakat"
            width="460"
            height="460"
          />
        </div>
        <a class="continue" href="#about">↓ &nbsp; {{ t("Scroll to explore", "مرّر للاستكشاف") }}</a>
      </section></div>
      <section id="about" class="split">
        <div>
          <small>01 / {{ t("About", "نبذة") }}</small>
          <h2>{{ t("About Me", "نبذة عني") }}</h2>
        </div>
        <p>
          {{
            t(
              "My background is in computer systems engineering. I work across the stack, from database design and API permissions to Arabic interfaces and deployment. I built SALWNI independently and worked with a team on the backend of Sabbara Post.",
              "تخصصت في هندسة أنظمة الحاسوب. يبدأ عملي بتصميم قواعد البيانات وضبط صلاحيات الوصول، ويشمل تطوير الواجهات العربية ونشر التطبيقات. طوّرت منصة SALWNI بشكل مستقل، وساهمت ضمن فريق في تطوير الأنظمة الخلفية لصبارة بوست.",
            )
          }}
        </p>
      </section>
      <section id="work">
        <div class="chapter"><small>02 / {{ t("Portfolio", "أعمالي") }}</small>
        <h2>{{ t("Selected projects", "مشاريع مختارة") }}</h2></div>
        <div class="grid">
          <article
            v-for="([name, img, stack, repo, role, detail], j) in work"
            :key="repo"
          >
            <a :href="home + 'projects/' + slugs[j] + '/'" :aria-label="name"
              ><img :src="'/' + img + '.jpg'"
                :srcset="coverSet(img)"
                sizes="(max-width: 730px) 91vw, (max-width: 1253px) 58vw, 720px"
                loading="lazy" decoding="async" width="1280" height="640" alt=""
            /></a>
            <div>
              <h3>{{ name }}</h3>
              <b>{{ role[i] }}</b>
              <p>{{ detail[i] }}</p>
              <small dir="ltr">{{ stack }}</small>
              <div class="actions">
                <a :href="home + 'projects/' + slugs[j] + '/'">{{
                  t("Project details", "تفاصيل المشروع")
                }}</a><a :href="live[j] || github + '/' + repo">{{
                  j === 2
                    ? t("Source code", "الكود")
                    : t("Visit site", "زيارة الموقع")
                }}</a>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section id="skills">
        <small>03 / {{ t("Toolkit", "أدواتي") }}</small>
        <h2>{{ t("Technical skills", "المهارات التقنية") }}</h2>
        <div class="pair">
          <div class="box" v-for="([en, ar, list], n) in skills" :key="en">
            <BadgeIcon :n="n" />
            <h3>{{ t(en, ar) }}</h3>
            <div class="tags">
              <span v-for="skill in list.split(' · ')" :key="skill">{{
                skill
              }}</span>
            </div>
          </div>
        </div>
      </section>
      <section id="experience">
        <small>04 / {{ t("Background", "مسيرتي") }}</small>
        <h2>{{ t("Experience", "الخبرة المهنية") }}</h2>
        <div class="job" v-for="(job, j) in history.slice(0, 3)" :key="job[2]">
          <small>{{ job[i] }}</small>
          <div>
            <h3>{{ job[3 + i] }}</h3>
            <b>{{ arabic && j === 1 ? "عمل مستقل" : job[2] }}</b>
            <ul>
              <li v-for="point in highlights[j][i]" :key="point">
                {{ point }}
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section id="learning">
        <small>05 / {{ t("Learning", "الدراسة") }}</small>
        <h2>{{ t("Education & training", "التعليم والتدريب") }}</h2>
        <div class="pair">
          <div class="box">
            <small>{{ history[3][i] }}</small>
            <h3>{{ history[3][3 + i] }}</h3>
            {{ t(history[3][2], "جامعة الأزهر – غزة") }}
          </div>
          <div class="box">
            <small>{{
              t("Feb 2023 · 60 hours", "فبراير ٢٠٢٣ · ٦٠ ساعة")
            }}</small>
            <h3>{{ t("Web development", "تطوير الويب") }}</h3>
            Vision Plus · PHP, Laravel, MySQL, JavaScript
          </div>
        </div>
      </section>
    </template>
    <template v-else
      ><div class="launch"><section id="intro">
        <div>
          <a :href="home + '#work'">{{ t("All projects", "كل المشاريع") }}</a>
          <h1>{{ item[0] }}</h1>
          <strong>{{ item[4][i] }}</strong>
          <p>{{ desc }}</p>
          <small dir="ltr">{{ item[2] }}</small>
          <div class="actions">
            <a class="btn" :href="github + '/' + item[3]">{{
              id === 2
                ? t("View source code", "استعراض الكود المصدري")
                : t("GitHub case study", "دراسة الحالة على GitHub")
            }}</a><a class="pill" v-if="docs[id]" :href="docs[id]" download
              >{{ t("Download PDF", "تحميل PDF") }} ↓</a
            ><a v-if="live[id]" :href="live[id]">{{
              t("Visit site", "زيارة الموقع")
            }}</a>
          </div>
        </div>
        <img :src="'/' + item[1] + '.jpg'"
             :srcset="coverSet(item[1])" sizes="(max-width: 730px) 91vw, (max-width: 1253px) 43vw, 530px"
             fetchpriority="high" :alt="item[0]" />
        <a class="continue" href="#case">↓ &nbsp; {{ t("Explore case study", "استكشف دراسة الحالة") }}</a>
      </section></div>
      <section id="case">
        <h2>{{ t("Case study", "دراسة الحالة") }}</h2>
        <div class="grid">
          <div class="box" v-for="(part, j) in studies[id]" :key="j">
            <small>0{{ j + 1 }}</small>
            <h3>
              {{
                t(
                  ["The challenge", "My approach", "In practice"][j],
                  ["التحدي", "طريقة التنفيذ", "في التطبيق"][j],
                )
              }}
            </h3>
            <p>{{ part[i] }}</p>
          </div>
        </div>
      </section>
      <section id="gallery">
        <h2>{{ t("Project Gallery", "معرض المشروع") }}</h2>
        <div class="pair">
          <button
            class="shot"
            v-for="(pic, j) in pics"
            :key="pic[0]"
            @click="
              index = j;
              modal.showModal();
            "
          >
            <img :src="'/media/' + pic[0]" :alt="pic[i + 1]" loading="lazy" />{{
              pic[i + 1]
            }}
          </button>
        </div>
      </section>
      <dialog
        ref="modal" data-lenis-prevent
        @keydown.left="move(t(-1, 1))"
        @keydown.right="move(t(1, -1))"
        :aria-label="item[0]"
      >
        <img :src="'/media/' + pics[index][0]" :alt="pics[index][i + 1]" />
        <div class="actions">
          <button @click="move(-1)">{{ t("Previous", "السابق") }}</button>{{
            index + 1
          }}
          / {{ pics.length
          }}<button @click="move(1)">{{ t("Next", "التالي") }}</button
          ><button @click="modal.close()">{{ t("Close", "إغلاق") }}</button>
        </div>
      </dialog>
      <div
        class="pager"
        role="navigation"
        :aria-label="t('Project navigation', 'التنقل بين المشاريع')"
      >
        <a :href="projectLink(-1)"
          >{{ t("Previous project", "المشروع السابق")
          }}<b>{{ work[(id + 2) % 3][0] }}</b></a
        >
        <a :href="home + '#work'">{{ t("All projects", "كل المشاريع") }}</a>
        <a :href="projectLink(1)"
          >{{ t("Next project", "المشروع التالي")
          }}<b>{{ work[(id + 1) % 3][0] }}</b></a
        >
      </div></template
    >
    <section id="contact">
      <small>{{ t("Contact", "تواصل") }}</small>
      <h2>{{ t("Let’s work together", "لنعمل معًا") }}</h2>
      <p>
        {{
          t(
            "I’m open to full-stack and Laravel backend roles, as well as freelance projects.",
            "متاح لفرص العمل في تطوير الويب وتطوير الأنظمة الخلفية باستخدام Laravel، وأستقبل مشاريع مستقلة.",
          )
        }}
      </p>
      <div class="mail">
        <a class="email" :href="'mailto:' + email"
          ><ContactIcon name="email" /><bdi>{{ email }}</bdi></a
        ><button class="pill" @click="copyEmail">
          <ContactIcon name="copy" />{{ t("Copy email", "نسخ البريد") }}</button
        ><span role="status">{{ status }}</span>
      </div>
      <div class="actions">
        <a v-for="(url, label) in links" :key="label" :href="url"
          ><ContactIcon :name="label" />{{
            label === "Mostaql" && arabic ? "مستقل" : label
          }}</a
        >
      </div>
    </section>
    <footer>
      © {{ new Date().getFullYear() }} Mostafa Barakat · Nuxt & Vue
      <a href="#intro">{{ t("Back to top", "للأعلى") }} ↑</a>
    </footer>
  </main>
</template>
