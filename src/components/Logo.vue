<script setup>
defineProps({ tam: { type: Number, default: 34 }, claro: Boolean })
</script>

<template>
  <span class="logo">
    <svg :width="tam" :height="tam" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" :fill="claro ? '#ffffff' : '#12403C'" /><path d="M16 6c-4.4 0-8 3.4-8 7.7C8 19.5 16 26 16 26s8-6.5 8-12.3C24 9.4 20.4 6 16 6z" fill="#F2B705" /><circle cx="16" cy="13.5" r="3.2" :fill="claro ? '#ffffff' : '#12403C'" /></svg>
    <span class="txt" :class="{ claro }">Reporta<b>Barrio</b></span>
  </span>
</template>

<style scoped>
.logo { display: inline-flex; align-items: center; gap: 9px; }
.txt { font-size: 19px; font-weight: 500; letter-spacing: -0.01em; color: #12403c; }
.txt b { font-weight: 800; }
.txt.claro { color: #fff; }
</style>
