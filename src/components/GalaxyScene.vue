<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import * as THREE from 'three'
import { useLoop } from '@tresjs/core'

// Galáxia espiral vista bem inclinada: núcleo creme, disco interno quente, bordas
// azuladas, braços enrolados com faixas de poeira marrom e aglomerados alaranjados.
const props = defineProps({ offsetX: { type: Number, default: 0 } })
const emit = defineEmits(['ready'])

const R = 6.2
const R0 = 0.35
const PITCH = THREE.MathUtils.degToRad(11)
const DUST_SHIFT = 0.55 // fase da poeira em relação ao braço (borda interna)

let seed = 1712
function rand() {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
function gauss() {
  let u = 0
  while (u === 0) u = rand()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand())
}
const armAngle = (r) => Math.log(Math.max(r, R0) / R0) / Math.tan(PITCH)
// ondulação lenta dos braços: deixa o desenho menos geométrico
const wobble = (r, k) => 0.22 * Math.sin(r * 1.7 + k * 2.1) + 0.12 * Math.sin(r * 4.3 + k)

// intensidade dos braços no ponto (r, θ): dois braços principais + ramos menores
function armDensity(r, th) {
  const psi = th - armAngle(r) - wobble(r, 0)
  const main = Math.pow(0.5 + 0.5 * Math.cos(2 * psi), 2.2)
  const spur = Math.pow(0.5 + 0.5 * Math.cos(4 * psi + 1.3 + Math.sin(r * 2.3)), 3)
  return { a: 0.25 + 0.6 * main + 0.3 * spur, psi }
}
function dustiness(psi, r) {
  const lane = Math.pow(0.5 + 0.5 * Math.cos(2 * (psi - DUST_SHIFT)), 10)
  const lane2 = 0.6 * Math.pow(0.5 + 0.5 * Math.cos(4 * (psi - DUST_SHIFT * 0.6) + Math.sin(r * 2.3)), 14)
  return Math.min(1, lane + lane2)
}

const C = (h) => new THREE.Color(h)
const PAL = {
  core: C('#fff6e6'),
  cream: C('#fbead2'),
  tan: C('#e8d4bb'),
  white: C('#eef2ff'),
  blue: C('#93b1ff'),
  deep: C('#5f86f2'),
  orange: C('#ffad5c'),
  dust: C('#2b170b')
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uFade;
  attribute float aSize;
  attribute float aRand;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(uSize * aSize * uPixelRatio / -mv.z, 1.0, 170.0 * uPixelRatio);
    float tw = 0.8 + 0.2 * sin(uTime * (0.7 + aRand * 2.2) + aRand * 60.0);
    vColor = aColor;
    vAlpha = uFade * mix(1.0, tw, step(0.9, aSize) * step(aSize, 2.6));
  }
`
const softFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float a = exp(-dot(p, p) * 18.0);
    if (a < 0.008) discard;
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`
const spikeFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float core = exp(-dot(p, p) * 90.0);
    float sx = exp(-abs(p.y) * 70.0) * exp(-abs(p.x) * 7.0);
    float sy = exp(-abs(p.x) * 70.0) * exp(-abs(p.y) * 7.0);
    float a = core + 0.55 * (sx + sy);
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`

function layer() {
  const pos = [], col = [], size = [], rnd = []
  return {
    push(x, y, z, c, b, s) {
      pos.push(x, y, z)
      col.push(c.r * b, c.g * b, c.b * b)
      size.push(s)
      rnd.push(rand())
    },
    geometry() {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
      g.setAttribute('aColor', new THREE.Float32BufferAttribute(col, 3))
      g.setAttribute('aSize', new THREE.Float32BufferAttribute(size, 1))
      g.setAttribute('aRand', new THREE.Float32BufferAttribute(rnd, 1))
      return g
    }
  }
}

// cor do disco no raio r: creme no centro, bege no meio, azul na borda
function diskColor(r, out) {
  const t = r / R
  if (t < 0.12) return out.copy(PAL.core).lerp(PAL.cream, t / 0.12)
  if (t < 0.34) return out.copy(PAL.cream).lerp(PAL.tan, (t - 0.12) / 0.22)
  if (t < 0.5) return out.copy(PAL.tan).lerp(PAL.white, (t - 0.34) / 0.16)
  return out.copy(PAL.white).lerp(PAL.blue, Math.min(1, (t - 0.5) / 0.28))
}

function buildStars() {
  const L = layer()
  const c = new THREE.Color()

  // bojo: denso, liso e quente
  for (let i = 0; i < 30000; i++) {
    const r = Math.abs(gauss()) * 0.55
    const th = rand() * Math.PI * 2
    const ph = Math.acos(2 * rand() - 1)
    c.copy(PAL.core).lerp(PAL.cream, Math.min(1, r * 1.6))
    L.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th), c, 0.2 + rand() * 0.15, 0.35 + rand() * 0.5)
  }

  // disco: amostragem por rejeição na densidade dos braços
  let made = 0
  while (made < 120000) {
    const r = 0.25 + Math.min(R, -Math.log(1 - rand() * 0.993) * 1.75)
    const th = rand() * Math.PI * 2
    const { a, psi } = armDensity(r, th)
    if (rand() > a) continue
    made++
    const d = dustiness(psi, r) * (r > 0.6 ? 1 : r / 0.6)
    const y = gauss() * 0.07 * Math.exp(-r * 0.15)
    diskColor(r, c)
    if (r > R * 0.4) c.lerp(PAL.deep, 0.15 + 0.3 * a * Math.min(1, (r / R - 0.4) * 3))
    let b = (0.45 + 0.55 * a) * (1 - 0.15 * (r / R)) * (1 - 0.8 * d)
    let s = 0.32 + rand() * 0.45
    const roll = rand()
    if (roll < 0.006 && r > 1.2 && r < R * 0.8) { c.copy(PAL.orange); b = 1; s = 1.1 + rand() * 1.3 }
    else if (roll < 0.02 && r > R * 0.38) { c.copy(PAL.blue).lerp(PAL.white, rand() * 0.5); b = 0.95; s = 1.0 + rand() * 1.2 }
    L.push(Math.cos(th) * r, y, Math.sin(th) * r, c, b, s)
  }

  // véu de luz: sprites grandes e fracos que somam o brilho contínuo do disco
  made = 0
  while (made < 34000) {
    const r = 0.2 + Math.min(R, -Math.log(1 - rand() * 0.99) * 1.6)
    const th = rand() * Math.PI * 2
    const { a, psi } = armDensity(r, th)
    if (rand() > 0.35 + 0.65 * a) continue
    made++
    const d = dustiness(psi, r) * (r > 0.6 ? 1 : r / 0.6)
    diskColor(r, c)
    const b = (0.04 + 0.045 * a) * (1 - 0.2 * (r / R)) * (1 - 0.7 * d)
    L.push(Math.cos(th) * r, gauss() * 0.06, Math.sin(th) * r, c, b, 3 + rand() * 4)
  }

  // brilho do núcleo, em camadas
  ;[
    { s: 120, c: '#ffcf9a', a: 0.05 },
    { s: 70, c: '#ffd9ae', a: 0.08 },
    { s: 38, c: '#ffe9cc', a: 0.14 },
    { s: 18, c: '#fff4e2', a: 0.18 },
    { s: 8, c: '#ffffff', a: 0.28 }
  ].forEach((g) => L.push(0, 0, 0, C(g.c), g.a, g.s))

  return L.geometry()
}

function buildDust() {
  const L = layer()
  for (let i = 0; i < 38000; i++) {
    const r = 0.55 + Math.pow(rand(), 0.9) * (R * 0.82 - 0.55)
    const k = rand() < 0.7 ? 0 : 1
    const base = armAngle(r) + wobble(r, 0) + DUST_SHIFT * (k ? 0.6 : 1)
    const th = base + (k ? (Math.floor(rand() * 4) * Math.PI) / 2 : Math.floor(rand() * 2) * Math.PI) + gauss() * 0.05
    const rr = r + gauss() * 0.04
    const fade = Math.min(1, (r - 0.55) / 0.6) * Math.min(1, (R * 0.82 - r) / 1.2)
    L.push(Math.cos(th) * rr, gauss() * 0.02, Math.sin(th) * rr, PAL.dust, fade * (k ? 0.6 : 1), 0.8 + rand() * 1.4)
  }
  return L.geometry()
}

function buildSky() {
  const faint = layer()
  const bright = layer()
  for (let i = 0; i < 3200; i++) {
    const th = rand() * Math.PI * 2
    const ph = Math.acos(2 * rand() - 1)
    const r = 45 + rand() * 15
    const c = rand() < 0.25 ? PAL.blue : rand() < 0.3 ? PAL.cream : PAL.white
    faint.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th), c, 0.3 + rand() * 0.6, 7 + rand() * 9)
  }
  for (let i = 0; i < 26; i++) {
    const th = rand() * Math.PI * 2
    const ph = Math.acos(2 * rand() - 1)
    const c = rand() < 0.5 ? PAL.white : rand() < 0.5 ? PAL.blue : PAL.cream
    bright.push(40 * Math.sin(ph) * Math.cos(th), 40 * Math.cos(ph), 40 * Math.sin(ph) * Math.sin(th), c, 0.9, 60 + rand() * 90)
  }
  return { faint: faint.geometry(), bright: bright.geometry() }
}

const uniforms = {
  uTime: { value: 0 },
  uSize: { value: 26 },
  uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
  uFade: { value: 0 }
}
const dustUniforms = { ...uniforms, uFade: { value: 0 } }
const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }
const starMat = new THREE.ShaderMaterial({ vertexShader, fragmentShader: softFragment, uniforms, ...additive })
const spikeMat = new THREE.ShaderMaterial({ vertexShader, fragmentShader: spikeFragment, uniforms, ...additive })
const dustMat = new THREE.ShaderMaterial({ vertexShader, fragmentShader: softFragment, uniforms: dustUniforms, transparent: true, depthWrite: false, blending: THREE.NormalBlending })

const starGeo = buildStars()
const dustGeo = buildDust()
const sky = buildSky()

const stars = new THREE.Points(starGeo, starMat)
const dust = new THREE.Points(dustGeo, dustMat)
const faint = new THREE.Points(sky.faint, starMat)
const bright = new THREE.Points(sky.bright, spikeMat)
;[stars, dust, faint, bright].forEach((p) => (p.frustumCulled = false))
dust.renderOrder = 2

const spin = new THREE.Group()
spin.add(stars, dust)
const tilt = new THREE.Group()
tilt.add(spin)
const BASE_X = 0.1 // inclinação forte: o disco aparece como uma elipse alongada
const BASE_Z = 0.42 // eixo maior na diagonal
tilt.rotation.set(BASE_X, 0, BASE_Z)
tilt.position.set(0, 0.1, -0.6)
const skyGroup = new THREE.Group()
skyGroup.add(faint, bright)
const root = new THREE.Group()
root.add(skyGroup, tilt)

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const pointer = { x: 0, y: 0, tx: 0, ty: 0, speed: 0 }
let last = null
const onMove = (e) => {
  const nx = e.clientX / window.innerWidth - 0.5
  const ny = e.clientY / window.innerHeight - 0.5
  if (last) pointer.speed = Math.min(1, pointer.speed + Math.hypot(nx - last.x, ny - last.y) * 3)
  last = { x: nx, y: ny }
  pointer.tx = nx
  pointer.ty = ny
}
onMounted(() => {
  window.addEventListener('pointermove', onMove, { passive: true })
  emit('ready', starGeo.getAttribute('position').count)
})
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  ;[starGeo, dustGeo, sky.faint, sky.bright].forEach((g) => g.dispose())
  ;[starMat, spikeMat, dustMat].forEach((m) => m.dispose())
})

const { onBeforeRender } = useLoop()
onBeforeRender(({ delta, elapsed }) => {
  uniforms.uTime.value = elapsed
  const k = Math.min(1, elapsed / 2.4)
  const ease = 1 - Math.pow(1 - k, 3)
  uniforms.uFade.value = ease
  dustUniforms.uFade.value = ease * 0.42
  tilt.position.x = props.offsetX
  tilt.scale.setScalar(1.02 + 0.1 * ease)

  // gira sozinha; mexer o mouse dá um empurrão que se dissipa
  pointer.speed *= Math.exp(-delta * 1.6)
  if (!reduceMotion) spin.rotation.y -= delta * (0.035 + pointer.speed * 0.25)

  pointer.x += (pointer.tx - pointer.x) * Math.min(1, delta * 2)
  pointer.y += (pointer.ty - pointer.y) * Math.min(1, delta * 2)
  tilt.rotation.x = BASE_X + pointer.y * 0.14
  tilt.rotation.z = BASE_Z - pointer.x * 0.1
  tilt.rotation.y = pointer.x * 0.12
  skyGroup.rotation.y = pointer.x * 0.04
  skyGroup.rotation.x = pointer.y * 0.03
})
</script>

<template>
  <primitive :object="root" />
</template>
