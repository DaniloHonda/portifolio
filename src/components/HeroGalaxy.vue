<script setup>
import { defineAsyncComponent, onMounted, ref } from 'vue'
import { tr } from '../i18n.js'
import LangToggle from './LangToggle.vue'

// Three.js + TresJS ficam num chunk separado, carregado depois do primeiro paint.
const GalaxyCanvas = defineAsyncComponent(() => import('./GalaxyCanvas.vue'))
const ready = ref(false)
onMounted(() => {
  const start = () => (ready.value = true)
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 800 })
  else setTimeout(start, 150)
})

const T = {
  links: [
    { label: { pt: 'Projetos', en: 'Projects' }, href: '#projetos' },
    { label: { pt: 'Sobre', en: 'About' }, href: '#sobre' },
    { label: { pt: 'Experiência', en: 'Experience' }, href: '#experiencia' }
  ],
  contact: { pt: 'Contato', en: 'Contact' },
  intro: {
    pt: 'Trabalho com dados, BI e IA aplicada. Hoje estou em People Analytics na XP, construindo os dashboards, pipelines e automações que o time de recrutamento usa no dia a dia.',
    en: 'I work with data, BI and applied AI. I am currently in People Analytics at XP Inc., building the dashboards, pipelines and automations the recruiting team relies on every day.'
  },
  cta: { pt: 'Ver projetos', en: 'See projects' },
  facts: {
    pt: 'People Analytics na XP Inc. Ciência da Computação no Mackenzie, formatura em 2026. Inglês fluente.',
    en: 'People Analytics at XP Inc. Computer Science at Mackenzie, graduating in 2026. Fluent in English and Portuguese.'
  }
}
</script>

<template>
  <header class="hero">
    <div class="space"></div>
    <div class="sky"><div class="st st1"></div><div class="st st2"></div></div>

    <div class="galaxy">
      <GalaxyCanvas v-if="ready" />
    </div>
    <div class="veil"></div>

    <nav class="nav">
      <div class="links">
        <a v-for="l in T.links" :key="l.href" :href="l.href">{{ tr(l.label) }}</a>
        <a href="#contato" class="btn sm">{{ tr(T.contact) }}</a>
        <LangToggle />
      </div>
    </nav>

    <div class="copy">
      <h1 class="rise" style="animation-delay:.08s"><span>Danilo</span> <span>Honda</span></h1>
      <p class="intro rise" style="animation-delay:.16s">{{ tr(T.intro) }}</p>
      <div class="cta rise" style="animation-delay:.24s">
        <a href="#projetos" class="btn pri">{{ tr(T.cta) }}</a>
        <a href="https://www.linkedin.com/in/danilohonda" target="_blank" rel="noopener" class="btn">LinkedIn</a>
      </div>
      <p class="facts rise" style="animation-delay:.32s">{{ tr(T.facts) }}</p>
    </div>
  </header>
</template>

<style scoped>
.hero { position: relative; min-height: max(760px, 100svh); overflow: hidden; background: var(--void); display: flex; flex-direction: column; }
.space {
  position: absolute; inset: 0;
  background:
    radial-gradient(60% 55% at 68% 48%, rgba(84, 104, 190, 0.14), transparent 70%),
    radial-gradient(30% 26% at 66% 50%, rgba(245, 205, 150, 0.08), transparent 70%);
}
.galaxy { position: absolute; inset: 0; }
.veil { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(5,6,10,.88) 0%, rgba(5,6,10,.4) 36%, transparent 58%), linear-gradient(to top, var(--void) 0%, transparent 26%); }

.nav { position: relative; z-index: 2; display: flex; justify-content: flex-end; align-items: center; gap: 16px; padding: 22px max(48px, calc((100vw - 1280px) / 2 + 48px)); }
.links { display: flex; align-items: center; gap: 28px; font-size: 15px; }
.links a:not(.btn) { color: var(--star-2); transition: color .2s; }
.links a:not(.btn):hover { color: var(--star); }

.copy { position: relative; z-index: 2; margin-top: auto; padding: 0 0 80px max(48px, calc((100vw - 1280px) / 2 + 48px)); max-width: calc(720px + max(48px, calc((100vw - 1280px) / 2 + 48px))); }
h1 { margin: 0; font-weight: 650; font-variation-settings: 'opsz' 96; font-size: clamp(64px, 9.4vw, 140px); line-height: 0.9; letter-spacing: -0.05em; color: var(--star); }
h1 span { display: block; }
.intro { margin: 30px 0 0; max-width: 48ch; font-size: clamp(17px, 1.45vw, 19px); line-height: 1.65; color: var(--star-2); }
.cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.arrow { display: inline-block; animation: bob 1.8s ease-in-out infinite; }
.facts { margin: 40px 0 0; max-width: 560px; font-size: 14px; line-height: 1.6; color: var(--dim); }
.rise { animation: rise .9s cubic-bezier(.2,.7,.2,1) both; }

@media (max-width: 899px) {
  .veil { background: linear-gradient(to top, var(--void) 8%, rgba(5,6,10,.6) 55%, rgba(5,6,10,.25) 100%); }
  .nav { padding: 18px 22px; }
  .links { gap: 10px; }
  .links a:not(.btn) { display: none; }
  .copy { padding: 0 22px 56px; }
}
</style>
