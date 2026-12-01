<script setup>
import { tr, lang } from '../i18n.js'

const T = {
  kicker: { pt: 'sobre', en: 'about' },
  p: [
    {
      pt: 'Estou no último ano de Ciência da Computação no Mackenzie e trabalho com People Analytics na XP, montando os dashboards e as automações que o time de recrutamento usa no dia a dia.',
      en: 'I am in the final year of Computer Science at Mackenzie and work in People Analytics at XP Inc., building the dashboards and automations the recruiting team uses every day.'
    },
    {
      pt: 'Antes, passei pelo desenvolvimento full stack: o sistema de atendimentos da Secretaria de Direitos Humanos de São Paulo e um marketplace B2B na residência do MackLeaps.',
      en: 'Before that I worked as a full stack developer: the citizen services system of São Paulo’s Department of Human Rights, and a B2B marketplace during the MackLeaps residency.'
    },
    {
      pt: 'Fora do expediente, gosto de construir para mim mesmo. O Dento, meu assistente pessoal, nasceu assim. O TCC saiu de uma curiosidade parecida: será que uma IA generalista enxerga retinopatia tão bem quanto um modelo treinado só para isso?',
      en: 'Outside work I like building things for my own use. Dento, my personal assistant, started that way. My thesis came from a similar question: can a general-purpose AI spot diabetic retinopathy as well as a model trained only for it?'
    }
  ],
  answer: { pt: 'Não enxerga.', en: 'It can’t.' },
  ficha: [
    [{ pt: 'Base', en: 'Based in' }, { pt: 'São Paulo, SP', en: 'São Paulo, Brazil' }],
    [{ pt: 'Agora', en: 'Now' }, { pt: 'Data Analytics na XP Inc., People Analytics', en: 'Data Analytics at XP Inc., People Analytics' }],
    [{ pt: 'Formação', en: 'Education' }, { pt: 'Ciência da Computação, Mackenzie · dez/2026', en: 'BSc Computer Science, Mackenzie · Dec 2026' }],
    [{ pt: 'Idiomas', en: 'Languages' }, { pt: 'Português, inglês fluente (EF SET C2), espanhol intermediário', en: 'Portuguese (native), English (fluent, EF SET C2), Spanish (intermediate)' }]
  ]
}
</script>

<template>
  <section id="sobre" class="sec about">
    <div class="inn grid">
      <div>
        <div class="kicker">{{ tr(T.kicker) }}</div>
        <h2 v-if="lang === 'pt'" class="sh">Gosto de dado que vira <em>decisão</em>, e de ferramenta que eu mesmo uso.</h2>
        <h2 v-else class="sh">I like data that turns into <em>decisions</em>, and tools I use myself.</h2>
      </div>
      <div class="text">
        <p>{{ tr(T.p[0]) }}</p>
        <p>{{ tr(T.p[1]) }}</p>
        <p>{{ tr(T.p[2]) }} <span class="serif">{{ tr(T.answer) }}</span></p>
        <dl>
          <template v-for="([k, v], i) in T.ficha" :key="i">
            <dt>{{ tr(k) }}</dt>
            <dd>{{ tr(v) }}</dd>
          </template>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about { background: radial-gradient(70% 60% at 0% 0%, rgba(157, 180, 255, 0.06), transparent 70%), var(--void-2); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.grid { display: grid; grid-template-columns: 1fr; gap: 48px 96px; }
@media (min-width: 960px) { .grid { grid-template-columns: 1fr 1fr; } }
.sh { font-size: clamp(38px, 4.6vw, 62px); }
.text p { margin: 0 0 20px; font-size: 18px; line-height: 1.7; color: var(--star-2); }
.text .serif { font-size: 22px; }
dl { display: grid; grid-template-columns: 110px 1fr; margin: 36px 0 0; border-top: 1px solid var(--line); }
dt, dd { margin: 0; padding: 14px 0; border-bottom: 1px solid var(--line); font-size: 15px; }
dt { font-family: var(--mono); font-size: 12px; color: var(--dim); padding-top: 17px; }
dd { color: var(--star); }
</style>
