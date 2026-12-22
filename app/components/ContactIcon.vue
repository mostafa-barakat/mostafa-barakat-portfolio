<script setup>
defineProps(["name"]);
</script>
<template>
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path v-if="name === 'email'" d="M2 5h20v14H2zM2 5l10 8L22 5" />
    <path v-else-if="name === 'copy'" d="M8 8h13v13H8zM16 5V3H3v13h2" />
    <path
      v-else-if="name === 'LinkedIn'"
      d="M3 3h18v18H3zM7 10v7m0-10h.01M11 10v7m0-4a3 3 0 0 1 6 0v4"
    />
    <path
      v-else-if="name === 'GitHub'"
      d="M9 21a10 10 0 1 1 6 0v-3l-1-2c5 0 6-6 3-8l-.2-3-3 1.5h-4L7 5v3c-3 2-2 8 3 8l-1 2v3M9 19c-4 0-3-2-5-2"
    />
    <path
      v-else-if="name === 'WhatsApp'"
      d="M3 21l1.4-5A9.3 9.3 0 1 1 8 19.5zM8 8c0 4 4 8 8 8l1-2-3-1-1 1M8 8l2-1 1 3-1 1"
    />
    <path
      v-else-if="name === 'Upwork'"
      d="M2 7v6a3 3 0 0 0 6 0V7c2 5 6 10 10 10a4 4 0 1 0-4-5l-2 9"
    />
    <path v-else d="M2 7h20v13H2zM8 7V4h8v3M2 11q10 5 20 0M12 12v3" />
  </svg>
</template>
