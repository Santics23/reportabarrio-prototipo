<script setup>
// Plano simulado del barrio piloto. En producción se reemplaza por Leaflet + OpenStreetMap.
import { computed } from 'vue'
import { SECTORES } from '../data/mock'
import { categoria } from '../store'

const props = defineProps({
  reportes: { type: Array, default: () => [] },
  modo: { type: String, default: 'pines' }, // pines | calor | seleccion
  marcador: { type: Object, default: null },
  seleccionado: { type: String, default: null },
  mostrarSectores: { type: Boolean, default: false },
  alto: { type: String, default: '100%' },
})
const emit = defineEmits(['punto', 'seleccionar'])

// Calles verticales y horizontales (levemente inclinadas para que parezca un plano real)
const callesV = [
  { x1: 22, x2: 16, nombre: 'Cra. 5' }, { x1: 78, x2: 70, nombre: 'Cra. 6' }, { x1: 140, x2: 132, nombre: 'Cra. 8' },
  { x1: 206, x2: 200, nombre: 'Cra. 9' }, { x1: 272, x2: 268, nombre: 'Cra. 10' }, { x1: 338, x2: 336, nombre: 'Cra. 12' },
]
const callesH = [
  { y1: 20, y2: 30, nombre: 'Calle 9' }, { y1: 104, y2: 118, nombre: 'Calle 11' }, { y1: 160, y2: 170, nombre: 'Calle 12' },
  { y1: 214, y2: 222, nombre: 'Calle 13' }, { y1: 268, y2: 274, nombre: 'Calle 15' },
]

const abiertos = computed(() => props.reportes.filter((r) => !['resuelto', 'descartado'].includes(r.estado)))
const conteo = computed(() => {
  const c = {}
  SECTORES.forEach((s) => (c[s.id] = 0))
  abiertos.value.forEach((r) => (c[r.sector] = (c[r.sector] || 0) + 1))
  return c
})
const maximo = computed(() => Math.max(1, ...Object.values(conteo.value)))
function colorCalor(n) {
  const t = n / maximo.value
  if (n === 0) return 'rgba(46,148,87,0.18)'
  if (t < 0.34) return 'rgba(242,183,5,0.30)'
  if (t < 0.67) return 'rgba(234,120,30,0.42)'
  return 'rgba(206,52,44,0.50)'
}

function clic(e) {
  if (props.modo !== 'seleccion') return
  const svg = e.currentTarget
  const pt = svg.createSVGPoint()
  pt.x = e.clientX; pt.y = e.clientY
  const p = pt.matrixTransform(svg.getScreenCTM().inverse())
  emit('punto', { x: Math.round(p.x), y: Math.round(p.y) })
}
</script>

<template>
  <svg class="mapa" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" :style="{ height: alto }" @click="clic">
    <rect width="400" height="300" fill="#ecefe8" />
    <!-- Manzanas -->
    <g fill="#e1e4dc" stroke="#d6dad0" stroke-width=".6">
      <template v-for="(v, i) in callesV.slice(0, -1)" :key="'m' + i">
        <template v-for="(hh, j) in callesH.slice(0, -1)" :key="'mm' + j">
          <rect :x="v.x1 + 8" :y="hh.y1 + 8" :width="callesV[i + 1].x1 - v.x1 - 16" :height="callesH[j + 1].y1 - hh.y1 - 16" rx="3" />
        </template>
      </template>
    </g>
    <!-- Calles -->
    <g stroke="#ffffff" stroke-linecap="round">
      <line v-for="v in callesV" :key="v.nombre" :x1="v.x1" y1="-5" :x2="v.x2" y2="305" stroke-width="9" />
      <line v-for="hh in callesH" :key="hh.nombre" x1="-5" :y1="hh.y1" x2="405" :y2="hh.y2" stroke-width="9" />
    </g>
    <!-- Parque y zona verde -->
    <rect x="150" y="36" width="114" height="62" rx="6" fill="#cfe5c4" stroke="#b5d3a7" />
    <circle cx="172" cy="56" r="7" fill="#a9cf98" /><circle cx="242" cy="78" r="8" fill="#a9cf98" /><circle cx="205" cy="70" r="5" fill="#a9cf98" />
    <text x="207" y="92" text-anchor="middle" class="lugar">Parque principal</text>
    <rect x="286" y="232" width="44" height="34" rx="4" fill="#d7e6f1" stroke="#bcd3e4" /><text x="308" y="252" text-anchor="middle" class="lugar">Cancha</text>
    <rect x="214" y="122" width="50" height="32" rx="4" fill="#efe1c9" stroke="#e1cda9" /><text x="239" y="141" text-anchor="middle" class="lugar">Colegio</text>
    <g class="nombre-calle">
      <text v-for="hh in callesH.slice(1, 4)" :key="'t' + hh.nombre" x="372" :y="hh.y2 + 2.6">{{ hh.nombre }}</text>
    </g>

    <!-- Sectores / mapa de calor -->
    <g v-if="modo === 'calor' || mostrarSectores">
      <polygon v-for="s in SECTORES" :key="s.id" :points="s.puntos"
        :fill="modo === 'calor' ? colorCalor(conteo[s.id]) : 'transparent'" stroke="#12403c" stroke-width="1" stroke-dasharray="4 3" />
      <g v-if="modo === 'calor'">
        <g v-for="s in SECTORES" :key="'e' + s.id">
          <rect :x="s.etiqueta[0] - 34" :y="s.etiqueta[1] - 14" width="68" height="28" rx="6" fill="rgba(255,255,255,.88)" />
          <text :x="s.etiqueta[0]" :y="s.etiqueta[1] - 2" text-anchor="middle" class="sector-n">{{ s.nombre.replace('Sector ', '') }}</text>
          <text :x="s.etiqueta[0]" :y="s.etiqueta[1] + 9" text-anchor="middle" class="sector-c">{{ conteo[s.id] }} {{ conteo[s.id] === 1 ? 'abierto' : 'abiertos' }}</text>
        </g>
      </g>
    </g>

    <!-- Pines de reportes -->
    <g v-if="modo !== 'calor' || true">
      <g v-for="r in (modo === 'calor' ? abiertos : reportes)" :key="r.id" :transform="`translate(${r.x},${r.y})`"
        class="pin" :class="{ sel: r.id === seleccionado, chico: modo === 'calor' }" @click.stop="emit('seleccionar', r.id)">
        <template v-if="modo === 'calor'">
          <circle r="3.4" :fill="categoria(r.categoria).color" stroke="#fff" stroke-width="1.2" />
        </template>
        <template v-else>
          <path d="M0 0c-6-7-9-11-9-15a9 9 0 0 1 18 0c0 4-3 8-9 15z" :fill="categoria(r.categoria).color" stroke="#fff" stroke-width="1.6"
            :opacity="['resuelto', 'descartado'].includes(r.estado) ? 0.45 : 1" />
          <circle cy="-15" r="3.3" fill="#fff" />
        </template>
      </g>
    </g>

    <!-- Marcador de nuevo reporte -->
    <g v-if="marcador" :transform="`translate(${marcador.x},${marcador.y})`">
      <circle r="22" fill="rgba(29,95,168,.14)" stroke="rgba(29,95,168,.35)" />
      <path d="M0 0c-8-9-12-14-12-19a12 12 0 0 1 24 0c0 5-4 10-12 19z" fill="#12403c" stroke="#fff" stroke-width="2" />
      <circle cy="-19" r="4.4" fill="#f2b705" />
    </g>
  </svg>
</template>

<style scoped>
.mapa { width: 100%; display: block; border-radius: inherit; }
.lugar { font-size: 7.5px; fill: #5b6b58; font-weight: 600; }
.nombre-calle text { font-size: 6.5px; fill: #8a938c; font-weight: 600; text-anchor: middle; }
.sector-n { font-size: 8.5px; font-weight: 700; fill: #12403c; }
.sector-c { font-size: 7.5px; fill: #44524f; font-weight: 500; }
.pin { cursor: pointer; }
.pin.sel path { stroke: #12403c; stroke-width: 2.6; }
</style>
