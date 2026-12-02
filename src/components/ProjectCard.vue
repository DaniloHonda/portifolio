<script setup>
import { comIdioma } from '../i18n.js'
defineProps({
  index: String,
  url: String,
  tag: String,
  title: String,
  desc: String,
  bullets: { type: Array, default: () => [] },
  chips: { type: Array, default: () => [] },
  links: { type: Array, default: () => [] },
  big: Boolean,
  accent: { type: String, default: '#f5b971' },
  screenHeight: { type: Number, default: 250 }
})
</script>

<template>
  <article class="card" :class="{ big }" :style="{ '--accent': accent }">
    <div class="screen" :style="{ height: screenHeight + 'px' }">
      <slot name="screen" />
      <span class="url">{{ url }}</span>
    </div>
    <div class="body">
      <div class="top">
        <span class="idx">{{ index }}</span>
        <span class="tag">{{ tag }}</span>
      </div>
      <h3>{{ title }}</h3>
      <p class="desc">{{ desc }}</p>
      <ul v-if="bullets.length">
        <li v-for="b in bullets" :key="b">{{ b }}</li>
      </ul>
      <div class="chips"><span v-for="c in chips" :key="c">{{ c }}</span></div>
      <div class="links">
        <template v-for="l in links" :key="l.label">
          <a v-if="l.href" class="btn sm" :class="{ go: l.primary }" :href="comIdioma(l.href)" target="_blank" rel="noopener">{{ l.label }}</a>
          <span v-else class="btn sm off">{{ l.label }}</span>
        </template>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative; display: flex; flex-direction: column;
  border-radius: 22px; overflow: hidden;
  background: linear-gradient(180deg, var(--panel) 0%, var(--void-2) 100%);
  border: 1px solid var(--line);
  transition: transform .35s cubic-bezier(.2,.7,.2,1), border-color .35s, box-shadow .35s;
}
.card:hover {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
  box-shadow: 0 30px 80px -40px color-mix(in srgb, var(--accent) 55%, transparent);
}
.screen { position: relative; overflow: hidden; margin: 10px 10px 0; border-radius: 14px; background: #07080d; border: 1px solid var(--line); }
.url {
  position: absolute; left: 12px; bottom: 10px;
  font-family: var(--mono); font-size: 11px; color: var(--dim);
  background: rgba(5,6,10,.75); backdrop-filter: blur(6px); padding: 3px 9px; border-radius: 999px;
}
.body { padding: 26px 28px 30px; display: flex; flex-direction: column; gap: 14px; flex: 1; }
.big .body { padding: 30px 34px 34px; }
.top { display: flex; align-items: baseline; gap: 14px; }
.idx { font-family: var(--serif); font-style: italic; font-size: 22px; color: var(--accent); line-height: 1; }
.tag { font-family: var(--mono); font-size: 11.5px; letter-spacing: 0.04em; color: var(--dim); }
h3 { margin: 0; font-weight: 650; font-variation-settings: 'opsz' 72; font-size: 30px; line-height: 1.05; letter-spacing: -0.03em; color: var(--star); }
.big h3 { font-size: clamp(34px, 3.4vw, 46px); }
.desc { margin: 0; font-size: 16px; line-height: 1.6; color: var(--star-2); }
ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; }
li { position: relative; padding-left: 22px; font-size: 15px; line-height: 1.55; color: var(--star-2); }
li::before { content: ''; position: absolute; left: 2px; top: 10px; width: 8px; height: 1px; background: var(--accent); }
.links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 8px; }
.btn.go { background: var(--accent); border-color: var(--accent); color: #0b0c10; }
.btn.go:hover { filter: brightness(1.1); }
</style>
