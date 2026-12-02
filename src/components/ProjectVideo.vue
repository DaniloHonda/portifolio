<script setup>
// Vídeo demonstrativo de um projeto: mudo, em loop, só toca enquanto está na tela.
// Quem pede menos movimento (prefers-reduced-motion) vê só o pôster.
// Arquivos em public/videos/<nome>-<idioma>.mp4 e .jpg (pôster); `bilingue` falso usa <nome>.mp4.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { lang } from '../i18n.js'

const props = defineProps({
  nome: { type: String, required: true },
  bilingue: { type: Boolean, default: true },
  alt: { type: String, default: '' }
})

const base = import.meta.env.BASE_URL + 'videos/'
const arquivo = computed(() => base + props.nome + (props.bilingue ? '-' + lang.value : ''))
const video = ref(null)
let visivel = false
let obs = null
const calmo = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

function ajustar() {
  const v = video.value
  if (!v || calmo) return
  if (visivel) v.play().catch(() => {})
  else v.pause()
}

onMounted(() => {
  obs = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; ajustar() }, { threshold: 0.35 })
  obs.observe(video.value)
})
onBeforeUnmount(() => obs && obs.disconnect())
// trocar o idioma troca o arquivo (novo <video> por causa do :key): observa o elemento novo
watch(arquivo, async () => {
  await nextTick()
  obs.disconnect()
  obs.observe(video.value)
})
</script>

<template>
  <video
    ref="video"
    class="pv"
    :key="arquivo"
    :poster="arquivo + '.jpg'"
    :aria-label="alt"
    muted
    loop
    playsinline
    disablepictureinpicture
    preload="none"
  >
    <source :src="arquivo + '.mp4'" type="video/mp4" />
  </video>
</template>

<style scoped>
.pv { display: block; width: 100%; height: 100%; object-fit: cover; background: #07080d; }
</style>
