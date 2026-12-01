<script setup>
import { tr } from '../i18n.js'
</script>

<template>
  <footer>
    <span>Danilo Honda · São Paulo · 2026</span>
    <span class="serif">{{ tr({ pt: 'feito com Vue e Three.js; a galáxia é gerada no seu navegador', en: 'built with Vue and Three.js; the galaxy is generated in your browser' }) }}</span>
    <a href="#">{{ tr({ pt: 'voltar ao topo ↑', en: 'back to top ↑' }) }}</a>
  </footer>
</template>

<style scoped>
footer { display: flex; flex-wrap: wrap; gap: 12px 32px; justify-content: space-between; align-items: center; padding: 28px max(48px, calc((100vw - 1280px) / 2 + 48px)) 36px; border-top: 1px solid var(--line); font-size: 14px; color: var(--dim); }
.serif { font-size: 17px; color: var(--star-2); }
a { color: var(--star-2); display: inline-block; padding: 8px 0; }
a:hover { color: var(--gold-2); }
@media (max-width: 860px) { footer { padding: 24px 22px 32px; } }
</style>
