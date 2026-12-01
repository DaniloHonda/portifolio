<script setup>
import { experience } from '../data/site.js'
import { tr, lang } from '../i18n.js'
</script>

<template>
  <section id="experiencia" class="sec">
    <div class="inn">
      <div class="head">
        <div>
          <div class="kicker">{{ tr({ pt: 'experiência', en: 'experience' }) }}</div>
          <h2 v-if="lang === 'pt'" class="sh">Por onde eu <em>passei</em>.</h2>
          <h2 v-else class="sh">Where I have <em>worked</em>.</h2>
        </div>
      </div>
      <ol class="orbit">
        <li v-for="(e, i) in experience" :key="i" :class="{ now: i === 0 }">
          <div class="date">{{ tr(e.date) }}</div>
          <div class="node"><i></i></div>
          <div class="what">
            <h3>{{ tr(e.title) }}</h3>
            <div class="org">{{ tr(e.org) }}</div>
            <ul>
              <li v-for="b in e.bullets" :key="b.pt">{{ tr(b) }}</li>
            </ul>
            <div v-if="e.chips.length" class="chips" style="margin-top:14px">
              <span v-for="c in e.chips" :key="c">{{ c }}</span>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.orbit { list-style: none; margin: 0; padding: 0; }
.orbit > li { display: grid; grid-template-columns: 180px 40px 1fr; gap: 0 24px; padding-bottom: 56px; position: relative; }
.orbit > li:last-child { padding-bottom: 0; }
.date { font-family: var(--mono); font-size: 13px; color: var(--dim); padding-top: 8px; text-align: right; }
.node { position: relative; display: flex; justify-content: center; }
.node::before { content: ''; position: absolute; top: 18px; bottom: -56px; width: 1px; background: linear-gradient(var(--line-2), var(--line)); }
.orbit > li:last-child .node::before { display: none; }
.node i { position: relative; margin-top: 10px; width: 13px; height: 13px; border-radius: 50%; border: 1px solid var(--line-2); background: var(--void); }
.now .node i { background: var(--gold); border-color: var(--gold); box-shadow: 0 0 0 6px rgba(245,185,113,.12), 0 0 22px 4px rgba(245,185,113,.45); }
h3 { margin: 0; font-weight: 650; font-size: clamp(24px, 2.4vw, 32px); line-height: 1.15; letter-spacing: -0.03em; color: var(--star); }
.org { margin: 6px 0 16px; font-family: var(--mono); font-size: 12px; letter-spacing: 0.02em; color: var(--gold-2); }
ul { margin: 0; padding: 0; list-style: none; max-width: 70ch; }
ul li { position: relative; padding-left: 22px; margin-bottom: 8px; font-size: 16px; line-height: 1.6; color: var(--star-2); }
ul li::before { content: ''; position: absolute; left: 2px; top: 12px; width: 8px; height: 1px; background: var(--dim); }
@media (max-width: 760px) {
  .orbit > li { grid-template-columns: 22px 1fr; gap: 0 18px; }
  .date { grid-column: 2; text-align: left; padding: 0 0 6px; }
  .node { grid-column: 1; grid-row: 1 / span 2; }
  .what { grid-column: 2; }
}
</style>
