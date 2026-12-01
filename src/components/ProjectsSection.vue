<script setup>
import ProjectCard from './ProjectCard.vue'
import { tr, lang } from '../i18n.js'

const github = ['JurisAI · TypeScript', 'ListfyApp · Dart', 'ListfyAPI · C#', 'ProcessamentoDeArquivosgRPC · C++', 'ComputacaoParalela · C++', 'FinancialWeb · PHP']

const L = {
  deep: { pt: 'abrir deep dive ↗', en: 'read the deep dive ↗' },
  priv: { pt: 'código privado', en: 'private repo' },
  code: { pt: 'código ↗', en: 'code ↗' },
  open: { pt: 'abrir ↗', en: 'open ↗' },
  demo: { pt: 'abrir demo ↗', en: 'open demo ↗' },
  how: { pt: 'como funciona ↗', en: 'how it works ↗' },
  try: { pt: 'testar o app ↗', en: 'try the app ↗' }
}

const P = {
  tcc: {
    tag: { pt: 'TCC · visão computacional', en: 'thesis · computer vision' },
    title: { pt: 'Retinopatia diabética', en: 'Diabetic retinopathy' },
    desc: {
      pt: 'Classifica os cinco estágios da doença em fotos de fundo de olho e compara um modelo treinado para a tarefa com LLMs multimodais de uso geral.',
      en: 'Grades the five stages of the disease from fundus photos and compares a model trained for the task against general-purpose multimodal LLMs.'
    },
    bullets: [
      { pt: 'ConvNeXt-Small como regressão ordinal, com pré-processamento Ben Graham e ajuste de limiares pelo QWK.', en: 'ConvNeXt-Small as ordinal regression, with Ben Graham preprocessing and thresholds tuned on QWK.' },
      { pt: 'Acurácia de 83% e QWK de 0,83 em 5.270 imagens de teste, contra QWK de 0,28 a 0,45 para os LLMs.', en: '83% accuracy and 0.83 QWK on 5,270 test images, versus 0.28 to 0.45 QWK for the LLMs.' },
      { pt: 'Deep dive com método, curva de treino, resultados por estágio, matriz de confusão e Grad-CAM.', en: 'Deep dive with method, training curve, per-stage results, confusion matrix and Grad-CAM.' }
    ],
    chips: ['Python', 'PyTorch', 'timm', 'Deep Learning', { pt: 'Visão computacional', en: 'Computer vision' }],
    caps: [{ pt: 'ACURÁCIA · CONVNEXT-SMALL', en: 'ACCURACY · CONVNEXT-SMALL' }, { pt: 'KAPPA QUADRÁTICO PONDERADO', en: 'QUADRATIC WEIGHTED KAPPA' }, { pt: 'IMAGENS DE TESTE', en: 'TEST IMAGES' }]
  },
  dento: {
    tag: { pt: 'projeto pessoal · agentes de IA', en: 'personal project · AI agents' },
    desc: {
      pt: 'Assistente pessoal que roda no meu servidor e funciona como app no celular, com agenda, notícias, tempo, gastos, investimentos e conversas com o agente Hermes.',
      en: 'A personal assistant that runs on my home server and works as a phone app, with calendar, news, weather, spending, investments and chats with the Hermes agent.'
    },
    bullets: [
      { pt: 'A resposta continua com o app fechado: um job por conversa no servidor, streaming por SSE e retomada de onde parou.', en: 'Replies keep going with the app closed: one server-side job per chat, SSE streaming and resume from where it stopped.' },
      { pt: 'Agenda com lembretes e resumo do dia, gastos com a origem de cada transação e carteira de investimentos pelo Open Finance.', en: 'Calendar with reminders and a daily summary, spending traced to each transaction and an investment portfolio through Open Finance.' },
      { pt: 'Avisos por Web Push com fila SQLite, deduplicação e nova tentativa com backoff exponencial.', en: 'Web Push notifications backed by a SQLite queue, deduplication and exponential backoff retries.' }
    ],
    svg: {
      ask: { pt: 'Tenho algo amanhã?', en: 'Anything tomorrow?' },
      reply: { pt: '2 eventos e 1 notícia relevante', en: '2 events and 1 relevant story' },
      more: { pt: 'quer que eu marque um lembrete?', en: 'want me to set a reminder?' },
      agenda: { pt: 'agenda', en: 'calendar' },
      money: { pt: 'finanças', en: 'finances' },
      news: { pt: 'notícias', en: 'news' },
      brain: { pt: 'segundo cérebro', en: 'second brain' }
    }
  },
  pbi: {
    tag: { pt: 'em produção · BI', en: 'in production · BI' },
    title: { pt: 'Visuais para Power BI', en: 'Power BI visuals' },
    desc: {
      pt: 'Biblioteca proprietária de 16 visuais personalizados, usada pelo time de People Analytics da XP.',
      en: 'A proprietary library of 16 custom visuals used by the People Analytics team at XP Inc.'
    },
    bullets: [
      { pt: 'SLA com mediana e P90, funil com conversão e matriz de calor.', en: 'SLA with median and P90, conversion funnel and heat matrix.' },
      { pt: 'A demo roda o código original sobre um host falso do Power BI, com filtros e formatação de verdade.', en: 'The demo runs the original code on a mock Power BI host, with real filters and formatting.' }
    ],
    screen: {
      funnel: { pt: 'FUNIL · CONVERSÃO', en: 'FUNNEL · CONVERSION' },
      heat: { pt: 'MATRIZ DE CALOR', en: 'HEAT MATRIX' },
      steps: [{ pt: 'Inscrição', en: 'Applied' }, { pt: 'Triagem', en: 'Screening' }, { pt: 'Entrevista', en: 'Interview' }, { pt: 'Decisão', en: 'Decision' }]
    }
  },
  nutri: {
    desc: {
      pt: 'Microsserviços em que a IA estima calorias e macronutrientes a partir de fotos de refeições e monta dietas personalizadas.',
      en: 'Microservices where AI estimates calories and macros from meal photos and builds personalized diets.'
    },
    bullets: [{ pt: 'Autenticação, pacientes e clínicas, com JWT.', en: 'Authentication, patients and clinics, with JWT.' }],
    svg: {
      head: { pt: 'ESTIMATIVA POR FOTO · EXEMPLO', en: 'PHOTO ESTIMATE · EXAMPLE' },
      prot: { pt: 'proteína', en: 'protein' },
      carb: { pt: 'carboidrato', en: 'carbs' },
      fat: { pt: 'gordura', en: 'fat' },
      flow: { pt: 'foto → IA → macros → dieta personalizada', en: 'photo → AI → macros → personalized diet' }
    }
  },
  eco: {
    tag: { pt: 'protótipo · interface', en: 'prototype · interface' },
    desc: {
      pt: 'Protótipo da disciplina de Interação Humano-Computador, publicado na Vercel.',
      en: 'A prototype for my Human-Computer Interaction course, deployed on Vercel.'
    },
    chips: ['TypeScript', 'Vercel', { pt: 'IHC', en: 'HCI' }],
    pin: { pt: 'protótipo · IHC', en: 'prototype · HCI' }
  },
  fullstack: { pt: 'full stack · IA', en: 'full stack · AI' }
}
</script>

<template>
  <section id="projetos" class="sec">
    <div class="inn">
      <div class="head">
        <div>
          <div class="kicker">{{ tr({ pt: 'projetos', en: 'projects' }) }}</div>
          <h2 v-if="lang === 'pt'" class="sh">Coisas que eu <em>construí</em> e uso.</h2>
          <h2 v-else class="sh">Things I <em>built</em> and use.</h2>
        </div>
        <p class="lead">{{ tr({ pt: 'Dados, IA e interface, do protótipo ao produto em uso. Os três primeiros têm um deep dive contando como foram feitos por dentro.', en: 'Data, AI and interfaces, from prototype to product in daily use. The first three come with a deep dive on how they were built.' }) }}</p>
      </div>

      <div class="grid2">
        <ProjectCard
          big
          index="01"
          accent="#ff8a6b"
          :screen-height="340"
          url="danilohonda.github.io/cpdiabeticretinopathy-demo"
          :tag="tr(P.tcc.tag)"
          :title="tr(P.tcc.title)"
          :desc="tr(P.tcc.desc)"
          :bullets="tr(P.tcc.bullets)"
          :chips="tr(P.tcc.chips)"
          :links="[
            { label: tr(L.deep), href: 'https://danilohonda.github.io/cpdiabeticretinopathy-demo/', primary: true },
            { label: tr(L.priv) }
          ]"
        >
          <template #screen>
            <div class="tcc">
              <div class="retina"></div>
              <div class="tcc-stats">
                <div>
                  <div class="stat">83%</div>
                  <div class="cap" style="margin:2px 0 0">{{ tr(P.tcc.caps[0]) }}</div>
                </div>
                <div>
                  <div class="stat">{{ lang === 'pt' ? '0,83' : '0.83' }}</div>
                  <div class="cap" style="margin:2px 0 0">{{ tr(P.tcc.caps[1]) }}</div>
                </div>
                <div>
                  <div class="stat">{{ lang === 'pt' ? '5.270' : '5,270' }}</div>
                  <div class="cap" style="margin:2px 0 0">{{ tr(P.tcc.caps[2]) }}</div>
                </div>
              </div>
            </div>
          </template>
        </ProjectCard>

        <ProjectCard
          big
          index="02"
          accent="#4fbf83"
          :screen-height="340"
          url="danilohonda.github.io/dento-deepdive"
          :tag="tr(P.dento.tag)"
          title="Dento"
          :desc="tr(P.dento.desc)"
          :bullets="tr(P.dento.bullets)"
          :chips="['Python', 'PWA', 'SSE', 'SQLite', 'Hermes', 'LLM']"
          :links="[
            { label: tr(L.deep), href: 'https://danilohonda.github.io/dento-deepdive/', primary: true },
            { label: tr(L.try), href: 'https://danilohonda.github.io/dento-deepdive/#experimente' },
            { label: tr(L.priv) }
          ]"
        >
          <template #screen>
            <svg viewBox="0 0 700 340" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block" role="img" aria-label="Dento orquestra agentes: agenda, notícias, finanças, segundo cérebro e Hermes">
              <defs>
                <radialGradient id="dentoOrb" cx="40%" cy="35%" r="70%">
                  <stop offset="0%" stop-color="#C9F2DA" />
                  <stop offset="45%" stop-color="#4FBF83" />
                  <stop offset="100%" stop-color="#14402A" />
                </radialGradient>
                <filter id="dentoGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="8" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <!-- conexões do orquestrador -->
              <g stroke="#2A2C3D" stroke-width="1.5" fill="none">
                <path d="M350 170 L350 62" />
                <path d="M350 170 L150 120" />
                <path d="M350 170 L150 228" />
                <path d="M350 170 L550 120" />
                <path d="M350 170 L550 228" />
              </g>
              <g stroke="#4FBF83" stroke-width="1.5" fill="none" stroke-dasharray="4 6" opacity="0.8">
                <path d="M350 170 L150 120" />
                <path d="M350 170 L550 228" />
              </g>
              <!-- balão do usuário e resposta do assistente -->
              <rect x="22" y="22" width="190" height="34" rx="17" fill="#1E1F2B" />
              <text x="117" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#D4D0C6">{{ tr(P.dento.svg.ask) }}</text>
              <rect x="470" y="268" width="210" height="46" rx="14" fill="#0A0A0F" stroke="#4FBF83" stroke-opacity="0.6" />
              <text x="575" y="290" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#D4D0C6">{{ tr(P.dento.svg.reply) }}</text>
              <text x="575" y="306" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#7A7D90">{{ tr(P.dento.svg.more) }}</text>
              <!-- orquestrador -->
              <circle cx="350" cy="170" r="66" fill="none" stroke="#4FBF83" stroke-opacity="0.3" />
              <circle cx="350" cy="170" r="48" fill="url(#dentoOrb)" filter="url(#dentoGlow)" />
              <text x="350" y="176" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="700" font-size="20" fill="#06170e">Dento</text>
              <!-- agentes -->
              <g font-family="JetBrains Mono, monospace" font-size="12" text-anchor="middle">
                <rect x="290" y="34" width="120" height="30" rx="15" fill="#0A0A0F" stroke="#4FBF83" />
                <text x="350" y="54" fill="#D4D0C6">Hermes · LLM</text>
                <rect x="80" y="104" width="140" height="32" rx="16" fill="#0A0A0F" stroke="#3FB6C4" />
                <text x="150" y="125" fill="#D4D0C6">{{ tr(P.dento.svg.agenda) }}</text>
                <rect x="80" y="212" width="140" height="32" rx="16" fill="#0A0A0F" stroke="#4FBF83" />
                <text x="150" y="233" fill="#D4D0C6">{{ tr(P.dento.svg.money) }}</text>
                <rect x="480" y="104" width="140" height="32" rx="16" fill="#0A0A0F" stroke="#8F7CF0" />
                <text x="550" y="125" fill="#D4D0C6">{{ tr(P.dento.svg.news) }}</text>
                <rect x="470" y="212" width="160" height="32" rx="16" fill="#0A0A0F" stroke="#8F7CF0" />
                <text x="550" y="233" fill="#D4D0C6">{{ tr(P.dento.svg.brain) }}</text>
              </g>
            </svg>
          </template>
        </ProjectCard>
      </div>

      <div class="grid3">
        <ProjectCard
          index="03"
          accent="#6ccbd0"
          url="danilohonda.github.io/visuais-powerbi-demo/como-funciona.html"
          :tag="tr(P.pbi.tag)"
          :title="tr(P.pbi.title)"
          :desc="tr(P.pbi.desc)"
          :bullets="tr(P.pbi.bullets)"
          :chips="['TypeScript', 'Power BI', 'PBIP']"
          :links="[
            { label: tr(L.how), href: 'https://danilohonda.github.io/visuais-powerbi-demo/como-funciona.html', primary: true }
          ]"
        >
          <template #screen>
            <div style="padding:20px;display:grid;grid-template-columns:1fr 1fr;gap:20px;align-content:start">
              <div>
                <div class="cap">{{ tr(P.pbi.screen.funnel) }}</div>
                <div class="fn" style="width:100%">{{ tr(P.pbi.screen.steps[0]) }}</div>
                <div class="fn" style="width:78%;opacity:0.85">{{ tr(P.pbi.screen.steps[1]) }}</div>
                <div class="fn" style="width:54%;opacity:0.65">{{ tr(P.pbi.screen.steps[2]) }}</div>
                <div class="fn" style="width:40%;opacity:0.5">{{ tr(P.pbi.screen.steps[3]) }}</div>
              </div>
              <div>
                <div class="cap">{{ tr(P.pbi.screen.heat) }}</div>
                <div class="hm"><div v-for="n in 24" :key="n"></div></div>
              </div>
            </div>
          </template>
        </ProjectCard>

        <ProjectCard
          index="04"
          accent="#f5b971"
          url="github.com/devBrait/nutrihub-ai-api"
          :tag="tr(P.fullstack)"
          title="NutriHub"
          :desc="tr(P.nutri.desc)"
          :bullets="tr(P.nutri.bullets)"
          :chips="['C#', '.NET', 'React', 'TypeScript', 'PostgreSQL']"
          :links="[{ label: tr(L.code), href: 'https://github.com/devBrait/nutrihub-ai-api' }]"
        >
          <template #screen>
            <svg viewBox="0 0 700 340" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block" role="img" aria-label="Foto de refeição analisada pela IA, com estimativa de calorias e macronutrientes (exemplo ilustrativo)">
              <!-- prato visto de cima, com três partes -->
              <circle cx="200" cy="170" r="122" fill="#11121A" stroke="#2A2C3D" stroke-width="2" />
              <circle cx="200" cy="170" r="98" fill="#1B1C27" />
              <path d="M200 170 L200 78 A92 92 0 0 1 279.7 216 Z" fill="#F5B971" opacity="0.9" />
              <path d="M200 170 L279.7 216 A92 92 0 0 1 120.3 216 Z" fill="#3FB6C4" opacity="0.85" />
              <path d="M200 170 L120.3 216 A92 92 0 0 1 200 78 Z" fill="#6BBF59" opacity="0.85" />
              <circle cx="200" cy="170" r="22" fill="#1B1C27" />
              <g fill="#D4D0C6" opacity="0.6">
                <circle cx="160" cy="120" r="5" /><circle cx="240" cy="110" r="4" /><circle cx="255" cy="250" r="5" />
              </g>
              <!-- resultado da análise -->
              <text x="380" y="62" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.5" fill="#7A7D90">{{ tr(P.nutri.svg.head) }}</text>
              <text x="380" y="132" font-family="Bricolage Grotesque, sans-serif" font-weight="650" font-size="60" fill="#ECE7DD" letter-spacing="-2">520 kcal</text>
              <g font-family="JetBrains Mono, monospace" font-size="12" fill="#D4D0C6">
                <text x="380" y="180">{{ tr(P.nutri.svg.prot) }}</text>
                <rect x="380" y="190" width="260" height="10" fill="#1E1F2B" /><rect x="380" y="190" width="161" height="10" fill="#F5B971" />
                <text x="380" y="222">{{ tr(P.nutri.svg.carb) }}</text>
                <rect x="380" y="232" width="260" height="10" fill="#1E1F2B" /><rect x="380" y="232" width="213" height="10" fill="#3FB6C4" />
                <text x="380" y="264">{{ tr(P.nutri.svg.fat) }}</text>
                <rect x="380" y="274" width="260" height="10" fill="#1E1F2B" /><rect x="380" y="274" width="99" height="10" fill="#8F7CF0" />
              </g>
              <text x="380" y="318" font-family="JetBrains Mono, monospace" font-size="11" fill="#7A7D90">{{ tr(P.nutri.svg.flow) }}</text>
            </svg>
          </template>
        </ProjectCard>

        <ProjectCard
          index="05"
          accent="#9db4ff"
          url="eco-urban-ihc.vercel.app"
          :tag="tr(P.eco.tag)"
          title="EcoUrban"
          :desc="tr(P.eco.desc)"
          :chips="tr(P.eco.chips)"
          :links="[
            { label: tr(L.open), href: 'https://eco-urban-ihc.vercel.app', primary: true },
            { label: tr(L.code), href: 'https://github.com/DaniloHonda/EcoUrbanIHC' }
          ]"
        >
          <template #screen>
            <div class="mapgrid">
              <div class="pin" style="left:22%;top:34%;background:#6BBF59;box-shadow:0 0 18px 4px #6BBF59"></div>
              <div class="pin" style="left:48%;top:62%;background:#3FB6C4;box-shadow:0 0 18px 4px #3FB6C4"></div>
              <div class="pin" style="left:72%;top:32%;background:#8F7CF0;box-shadow:0 0 18px 4px #8F7CF0"></div>
              <div class="pin" style="left:80%;top:70%;background:#6BBF59;box-shadow:0 0 18px 4px #6BBF59"></div>
              <div class="nd" style="left:50%;top:16%">{{ tr(P.eco.pin) }}</div>
            </div>
          </template>
        </ProjectCard>
      </div>

      <div class="more">
        <span class="serif">{{ tr({ pt: 'e mais umas dezenas no GitHub:', en: 'and a few dozen more on GitHub:' }) }}</span>
        <div class="chips"><span v-for="g in github" :key="g">{{ g }}</span></div>
        <a class="btn sm" href="https://github.com/DaniloHonda" target="_blank" rel="noopener">github.com/DaniloHonda ↗</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tcc { height: 100%; display: flex; align-items: center; justify-content: center; gap: 56px; padding: 0 32px; }
.tcc-stats { display: flex; flex-direction: column; gap: 16px; }
@media (max-width: 560px) {
  .tcc { gap: 22px; padding: 0 18px; }
  .tcc .retina { width: 130px; height: 130px; }
  .tcc .stat { font-size: 36px; }
}
.retina {
  width: 240px;
  height: 240px;
  border-radius: 50%;
  flex: none;
  background: radial-gradient(circle at 62% 45%, #f2c879 0, #f2c879 7%, #a33a1e 9%, #5a1810 46%, #1a0707 72%, #050304 74%);
  box-shadow: 0 0 60px #e5383b44;
}
.stat {
  font-family: var(--display);
  font-weight: 650;
  font-size: 54px;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--star);
}
.grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 24px; }
.grid3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; margin-top: 24px; }
.more { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; margin-top: 56px; padding-top: 28px; border-top: 1px solid var(--line); }
.more .serif { font-size: 22px; }
.more .btn { margin-left: auto; }
@media (max-width: 860px) { .grid2, .grid3 { grid-template-columns: 1fr; } .more .btn { margin-left: 0; } }
.plate {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  flex: none;
  border: 9px solid #1e1f2b;
  background: radial-gradient(circle at 40% 40%, #c98b4a 0, #8a4f22 40%, #3b2410 75%);
}
.mapgrid {
  position: absolute;
  inset: 0;
  background-color: #06060a;
  background-image: linear-gradient(#1e1f2b 1px, transparent 1px), linear-gradient(90deg, #1e1f2b 1px, transparent 1px);
  background-size: 32px 32px;
}
.pin {
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
}
</style>
