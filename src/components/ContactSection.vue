<script setup>
import { contacts } from '../data/site.js'
import { tr, lang } from '../i18n.js'

const emailLink = contacts.find((c) => c.href.startsWith('mailto:'))
const email = emailLink ? emailLink.href.replace('mailto:', '') : ''
const others = contacts.filter((c) => !c.href.startsWith('mailto:'))
const NAMES = { LINKEDIN: 'LinkedIn', GITHUB: 'GitHub' }
const label = (l) => { const k = l.replace(/[↗→]/g, '').trim(); return NAMES[k] || k }
</script>

<template>
  <section id="contato" class="sec contact">
    <div class="glow"></div>
    <div class="inn">
      <div class="kicker">{{ tr({ pt: 'contato', en: 'contact' }) }}</div>
      <h2 v-if="lang === 'pt'" class="sh big">Vamos <em>conversar?</em></h2>
      <h2 v-else class="sh big">Let’s <em>talk.</em></h2>
      <p class="lead">{{ tr({ pt: 'Para oportunidades ou para conversar sobre dados, BI e IA, o jeito mais rápido é por e-mail.', en: 'For opportunities or to talk about data, BI and AI, email is the fastest way to reach me.' }) }}</p>
      <a v-if="email" class="mail" :href="'mailto:' + email">{{ email }} <span>→</span></a>
      <div class="row">
        <a v-for="c in others" :key="c.label" class="btn" :href="c.href" target="_blank" rel="noopener">{{ label(c.label) }} ↗</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact { overflow: hidden; border-top: 1px solid var(--line); }
.glow { position: absolute; left: 50%; bottom: -380px; width: 900px; height: 600px; transform: translateX(-50%); background: radial-gradient(closest-side, rgba(245,185,113,.18), rgba(157,180,255,.06) 60%, transparent); pointer-events: none; }
.inn { position: relative; padding-top: 140px; padding-bottom: 140px; }
.big { font-size: clamp(56px, 10vw, 150px); letter-spacing: -0.055em; }
.mail {
  display: inline-flex; align-items: baseline; gap: 14px; margin-top: 44px;
  font-weight: 600; font-size: clamp(24px, 3.4vw, 46px); letter-spacing: -0.03em; color: var(--star);
  border-bottom: 1px solid var(--line-2); padding-bottom: 6px; transition: color .25s, border-color .25s;
}
.mail span { color: var(--gold); transition: transform .25s; }
.mail:hover { color: var(--gold-2); border-color: var(--gold); }
.mail:hover span { transform: translateX(6px); }
.row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 36px; }
</style>
