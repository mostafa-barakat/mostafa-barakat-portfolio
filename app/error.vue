<script setup>
defineProps(["error"]);
const ar = useRoute().path.startsWith("/ar/");
</script>
<template>
  <main>
    <section>
      <h1>{{ error.statusCode }}</h1>
      <p>{{ ar ? "تعذّر عرض الصفحة" : "This page is unavailable." }}</p>
      <a class="btn" :href="ar ? '/ar/' : '/'">{{
        ar ? "العودة للرئيسية" : "Back home"
      }}</a>
    </section>
  </main>
</template>
