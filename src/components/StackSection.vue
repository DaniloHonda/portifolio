<script setup>
import { stack } from '../data/site.js'
import { tr, lang } from '../i18n.js'
</script>

<template>
  <section id="stack" class="sec stack">
    <div class="inn">
      <div class="head">
        <div>
          <div class="kicker">{{ tr({ pt: 'ferramentas', en: 'tools' }) }}</div>
          <h2 v-if="lang === 'pt'" class="sh">Com o que eu <em>trabalho</em>.</h2>
          <h2 v-else class="sh">What I <em>work</em> with.</h2>
        </div>
      </div>
      <div class="cols">
        <div v-for="(g, i) in stack" :key="i" class="col">
          <h3>{{ tr(g.title) }}</h3>
          <ul>
            <li v-for="(it, j) in g.items" :key="j">{{ tr(it) }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stack { background: var(--void-2); border-top: 1px solid var(--line); }
.cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 48px 40px; }
@media (max-width: 860px) { .cols { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
h3 { margin: 0 0 16px; padding-bottom: 12px; border-bottom: 1px solid var(--line); font-family: var(--serif); font-style: italic; font-weight: 400; font-size: 24px; color: var(--gold-2); }
ul { margin: 0; padding: 0; list-style: none; }
li { font-size: 16px; line-height: 2; color: var(--star-2); }
</style>
