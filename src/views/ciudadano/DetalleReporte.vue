<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icono from '../../components/Icono.vue'
import Chips from '../../components/Chips.vue'
import FotoReporte from '../../components/FotoReporte.vue'
import MapaBarrio from '../../components/MapaBarrio.vue'
import { estado, estadoInfo, sector, formatoFecha } from '../../store'
import { ESTADOS } from '../../data/mock'

const route = useRoute()
const router = useRouter()
const r = computed(() => estado.reportes.find((x) => x.id === route.params.id) || estado.reportes[0])
// HU-11: el ciudadano ve en qué etapa va su reporte.
const pasos = ESTADOS.filter((e) => e.id !== 'descartado')
const indice = computed(() => pasos.findIndex((p) => p.id === r.value.estado))
const eventoDe = (id) => (r.value.historial || []).find((h) => h.estado === id)
</script>

<template>
  <div class="movil">
    <header class="barra-app">
      <button class="icono-btn" @click="router.back()"><Icono nombre="atras" /></button>
      <h1>Reporte {{ r.id }}</h1>
    </header>
    <main class="movil__contenido" style="padding-bottom: 24px">
      <div class="galeria">
        <div class="principal"><FotoReporte :categoria="r.categoria" /></div>
        <div class="miniaturas">
          <div v-for="i in Math.min(r.fotos, 3)" :key="i" class="mini" :class="{ act: i === 1 }"><FotoReporte :categoria="r.categoria" :variante="i - 1" /></div>
        </div>
      </div>

      <div class="tarjeta">
        <div class="fila entre"><Chips tipo="categoria" :valor="r.categoria" /><Chips tipo="estado" :valor="r.estado" /></div>
        <h2>{{ r.titulo }}</h2>
        <p class="desc">{{ r.descripcion }}</p>
        <div class="meta">
          <span><Icono nombre="pin" :tam="15" /> {{ r.direccion }} · {{ sector(r.sector).nombre }}</span>
          <span><Icono nombre="reloj" :tam="15" /> Reportado el {{ formatoFecha(r.fecha) }}</span>
          <span><Icono nombre="corazon" :tam="15" /> {{ r.apoyos }} vecinos también lo vieron</span>
        </div>
      </div>

      <h3 class="titulo-seccion">Seguimiento</h3>
      <div class="tarjeta linea">
        <div v-for="(p, i) in pasos" :key="p.id" class="hito" :class="{ hecho: i <= indice, actual: i === indice }">
          <div class="marca" :style="i <= indice ? { background: p.color, borderColor: p.color } : {}">
            <Icono v-if="i < indice" nombre="check" :tam="13" color="#fff" :grosor="3" />
          </div>
          <div class="texto">
            <b>{{ p.nombre }}</b>
            <template v-if="eventoDe(p.id)">
              <span class="muted peq">{{ eventoDe(p.id).fecha }}</span>
              <p>{{ eventoDe(p.id).nota }}</p>
            </template>
            <span v-else class="muted peq">Pendiente</span>
          </div>
        </div>
      </div>

      <h3 class="titulo-seccion">Ubicación</h3>
      <div class="tarjeta" style="padding: 0; overflow: hidden">
        <MapaBarrio :reportes="[r]" :seleccionado="r.id" alto="150px" />
      </div>
    </main>
  </div>
</template>

<style scoped>
.galeria { margin: -16px -16px 12px; background: #000; }
.principal { height: 210px; }
.miniaturas { display: flex; gap: 6px; padding: 8px 12px; background: #0f1b19; }
.mini { width: 48px; height: 40px; border-radius: 7px; overflow: hidden; opacity: 0.6; }
.mini.act { opacity: 1; outline: 2px solid var(--ambar); }
h2 { font-size: 18px; margin: 12px 0 6px; line-height: 1.3; }
.desc { margin: 0 0 12px; font-size: 14px; line-height: 1.5; color: #34423f; }
.meta { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--texto-2); border-top: 1px solid var(--borde); padding-top: 10px; }
.meta span { display: flex; align-items: center; gap: 7px; }
.linea { padding: 16px 14px 4px; }
.hito { display: flex; gap: 12px; position: relative; padding-bottom: 14px; }
.hito:not(:last-child)::before { content: ''; position: absolute; left: 10px; top: 22px; bottom: 0; width: 2px; background: var(--borde); }
.hito.hecho:not(:last-child)::before { background: #9fc3bd; }
.marca { width: 22px; height: 22px; border-radius: 50%; border: 2px solid #c7d0ce; background: #fff; flex-shrink: 0; display: grid; place-items: center; }
.hito.actual .marca { box-shadow: 0 0 0 5px rgba(29, 95, 168, 0.14); }
.texto { display: flex; flex-direction: column; gap: 1px; }
.texto b { font-size: 14px; }
.hito:not(.hecho) .texto b { color: #98a3a0; }
.texto p { margin: 3px 0 0; font-size: 13px; color: #3d4a47; }
</style>
