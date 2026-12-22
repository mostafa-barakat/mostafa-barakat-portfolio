<script setup>
defineProps(["n"]);
</script>
<template>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path v-if="n === 0" d="M4 3h16v7H4zM4 14h16v7H4zM7 6h3M7 17h3" />
    <path v-else-if="n === 1" d="M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18" />
    <g v-else-if="n === 2">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0" />
    </g>
    <g v-else>
      <circle cx="5" cy="5" r="3" />
      <circle cx="19" cy="5" r="3" />
      <circle cx="5" cy="19" r="3" />
      <path d="M5 8v8m0-2c0-4 14 1 14-6" />
    </g>
  </svg>
</template>
