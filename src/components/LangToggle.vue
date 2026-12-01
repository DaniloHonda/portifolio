<script setup>
import { lang } from '../i18n.js'
</script>

<template>
  <div class="lang" role="group" :aria-label="lang === 'pt' ? 'Idioma' : 'Language'">
    <button type="button" :aria-pressed="lang === 'pt'" @click="lang = 'pt'">PT</button>
    <button type="button" :aria-pressed="lang === 'en'" @click="lang = 'en'">EN</button>
  </div>
</template>

<style scoped>
.lang { display: inline-flex; padding: 3px; border-radius: 999px; border: 1px solid var(--line-2); background: rgba(5, 6, 10, 0.5); backdrop-filter: blur(8px); }
button { font: 600 12px/1 var(--mono); letter-spacing: 0.06em; color: var(--dim); background: transparent; border: 0; border-radius: 999px; padding: 8px 11px; cursor: pointer; transition: color 0.2s, background 0.2s; }
button:hover { color: var(--star); }
button[aria-pressed='true'] { background: var(--star); color: var(--void); }
@media (pointer: coarse) { button { padding: 11px 13px; } }
</style>
