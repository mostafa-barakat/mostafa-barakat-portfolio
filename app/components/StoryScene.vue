<script setup>
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const props = defineProps({ project: Number });
const canvas = ref(null);
let dispose;
onMounted(() => {
  const el = canvas.value;
  const root = el.closest("main");
  const intro = root.querySelector("#intro");
  const media = intro.querySelector(".photo, :scope > img");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let scene,
    dead = false,
    stops = [0, 1];
  async function start() {
    if (scene || reduce.matches || dead) return;
    try {
      const { buildWorld } = await import("../world");
      if (dead || reduce.matches || scene) return;
      scene = buildWorld(el, props.project);
      if (scene) {
        measure();
        root.classList.add("flight");
      }
    } catch (error) {
      console.warn("3D scene unavailable", error);
    }
  }
  function flightPosition(y) {
    const last = stops.length - 1;
    let i = 0;
    while (i < last - 1 && y > stops[i + 1]) i++;
    const u = clamp((y - stops[i]) / (stops[i + 1] - stops[i]));
    return (i + 0.66 * u + 0.34 * ease(u)) / last;
  }
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ease = (x) => x * x * (3 - 2 * x);
  const parts = [
    ...root.querySelectorAll(
      "section:not(#intro) > h2, .chapter, #about > *, article, .box, .job, .shot, .pager, #contact > :not(h2)",
    ),
  ];
  const sections = [...root.querySelectorAll("section")];
  const rtl = getComputedStyle(root).direction === "rtl";
  let lenis,
    frame,
    targetX = 0,
    targetY = 0,
    px = 0,
    py = 0;
  let metrics = [],
    hold,
    dark,
    compact;
  function measure() {
    compact = innerWidth <= 730;
    dark = document.documentElement.dataset.mode !== "light";
    const rect = (node) => {
      let top = 0;
      for (let current = node; current; current = current.offsetParent)
        top += current.offsetTop;
      return [top, node.offsetHeight];
    };
    intro.parentElement.classList.toggle(
      "long",
      intro.offsetHeight > innerHeight - 68,
    );
    metrics = parts.map((node) =>
      node.classList.contains("chapter")
        ? rect(node.parentElement)
        : rect(node),
    );
    hold = intro.parentElement.offsetHeight - intro.offsetHeight;
    const end = Math.max(
      1,
      document.documentElement.scrollHeight - innerHeight,
    );
    stops = [0];
    const cues = root.querySelectorAll(
      "#about,article,#skills,#experience,#learning,#case,.shot,.pager",
    );
    for (const node of cues) {
      const [top, height] = rect(node);
      const location = top + height / 2 - innerHeight / 2;
      if (
        location - stops.at(-1) > innerHeight * 0.49 &&
        location < end - innerHeight * 0.47
      )
        stops.push(location);
    }
    stops.push(end);
    scene?.resize();
    if (scene) scene.last = -100;
    schedule();
  }
  function move(e) {
    if (e.pointerType !== "mouse") return;
    targetX = e.clientX / innerWidth - 0.5;
    targetY = e.clientY / innerHeight - 0.5;
  }
  function schedule() {
    if (!frame && !reduce.matches) frame = requestAnimationFrame(render);
  }
  function render(now) {
    frame = 0;
    lenis?.raf(now);

    px += (targetX - px) * 0.08;
    py += (targetY - py) * 0.08;
    const y = scrollY,
      h = innerHeight;
    const progress = clamp(
      y / Math.max(1, document.documentElement.scrollHeight - h),
    );
    const lift = ease(
      clamp(y / Math.max(1, hold + h * 0.57, intro.offsetHeight - h * 0.18)),
    );
    const cut = ease(clamp((y - hold) / (0.55 * h)));
    if (
      scene?.scroll !== y ||
      scene?.last < 0 ||
      Math.abs(targetX - px) + Math.abs(targetY - py) > 0.001
    ) {
      root.style.setProperty("--progress", progress);
      intro.style.setProperty("--lift", lift);
      intro.style.setProperty("--cut", cut);
      media.style.setProperty(
        "--yaw",
        px * 12 + (rtl ? -1 : 1) * lift * 46 + "deg",
      );
      media.style.setProperty("--pitch", -py * 10 - lift * 14 + "deg");
      parts.forEach((node, j) => {
        const [top, height] = metrics[j];
        const start = top - y;
        if (start > h * 1.3 || start + height < -0.28 * h) return;
        const enter = ease(clamp((start / h - 0.54) / 0.49));
        const exit = ease(clamp((0.36 - (start + height) / h) / 0.34));
        node.style.setProperty("--in", enter.toFixed(4));
        node.style.setProperty("--out", exit.toFixed(4));
      });
    }
    if (
      scene &&
      (scene.last < 0 ||
        y !== scene.scroll ||
        Math.abs(targetX - px) + Math.abs(targetY - py) > 0.001)
    ) {
      scene.draw({
        travel: flightPosition(y),
        y,
        h,
        px,
        py,
        time: flightPosition(y) * 24,

        hold,
        lift,
        cut,
        dark,
        compact,
        rtl,
        progress,
      });
      scene.last = now;
      scene.scroll = y;
    }
    schedule();
  }
  function setup() {
    lenis?.destroy();
    lenis = null;
    cancelAnimationFrame(frame);
    frame = 0;
    if (!reduce.matches) {
      lenis = new Lenis({
        anchors: true,
        lerp: 0.095,
        smoothWheel: true,
        syncTouch: false,
        prevent: (node) =>
          node.tagName === "DIALOG" || !!root.querySelector("dialog[open]"),
      });
      measure();
      start();
    }
  }
  const resize = new ResizeObserver(measure);
  resize.observe(root);
  sections.forEach((s) => resize.observe(s));
  const theme = new MutationObserver(measure);
  theme.observe(document.documentElement, { attributeFilter: ["data-mode"] });
  addEventListener("pointermove", move);
  addEventListener("resize", measure);
  reduce.addEventListener("change", setup);
  setup();
  dispose = () => {
    dead = true;
    scene?.dispose();
    resize.disconnect();
    theme.disconnect();
    cancelAnimationFrame(frame);
    lenis?.destroy();
    removeEventListener("pointermove", move);
    removeEventListener("resize", measure);
    reduce.removeEventListener("change", setup);
  };
});
onBeforeUnmount(() => dispose?.());
</script>
<template>
  <canvas ref="canvas" class="orbit" aria-hidden="true"></canvas>
  <div class="reading" aria-hidden="true"></div>
</template>
