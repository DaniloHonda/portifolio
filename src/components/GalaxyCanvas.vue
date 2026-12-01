<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { TresCanvas } from '@tresjs/core'
import GalaxyScene from './GalaxyScene.vue'

const emit = defineEmits(['ready'])

// No desktop a galáxia fica à direita, longe do texto; no celular, centralizada atrás dele.
const offsetX = ref(0)
const place = () => (offsetX.value = window.innerWidth >= 900 ? 2.1 : 0)
onMounted(() => {
  place()
  window.addEventListener('resize', place, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('resize', place))
</script>

<template>
  <TresCanvas alpha :clear-alpha="0" :dpr="[1, 2]">
    <TresPerspectiveCamera :position="[0, 2.6, 8.6]" :fov="45" :look-at="[0, 0.2, 0]" />
    <GalaxyScene :offset-x="offsetX" @ready="(n) => emit('ready', n)" />
  </TresCanvas>
</template>
