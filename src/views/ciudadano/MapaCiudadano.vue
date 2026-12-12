<script setup>
import { ref, computed } from 'vue'
import Icono from '../../components/Icono.vue'
import Chips from '../../components/Chips.vue'
import MapaBarrio from '../../components/MapaBarrio.vue'
import NavInferior from '../../components/NavInferior.vue'
import { CATEGORIAS } from '../../data/mock'
import { estado, sector } from '../../store'

const filtro = ref('todas')
const sel = ref('RB-0142')
const visibles = computed(() => estado.reportes.filter((r) => r.estado !== 'descartado' && (filtro.value === 'todas' || r.categoria === filtro.value)))
const actual = computed(() => estado.reportes.find((r) => r.id === sel.value))
</script>

<template>
  <div class="movil">
    <header class="barra-app"><h1>Mapa del barrio</h1><Icono nombre="buscar" /></header>
    <div class="filtros">
      <button :class="{ act: filtro === 'todas' }" @click="filtro = 'todas'">Todas</button>
      <button v-for="c in CATEGORIAS" :key="c.id" :class="{ act: filtro === c.id }" @click="filtro = c.id">
        <span class="b" :style="{ background: c.color }"></span>{{ c.nombre.split(' ')[0] }}
      </button>
    </div>
    <div class="mapa-full">
      <MapaBarrio :reportes="visibles" :seleccionado="sel" alto="100%" @seleccionar="(id) => (sel = id)" />
      <div class="leyenda"><span class="b op"></span>Pin claro = resuelto</div>
    </div>
    <RouterLink v-if="actual" :to="`/app/reporte/${actual.id}`" class="tarjeta hoja">
      <div class="fila entre"><Chips tipo="categoria" :valor="actual.categoria" /><Chips tipo="estado" :valor="actual.estado" /></div>
      <b>{{ actual.titulo }}</b>
      <span class="muted peq"><Icono nombre="pin" :tam="13" /> {{ actual.direccion }} · {{ sector(actual.sector).nombre }}</span>
    </RouterLink>
    <NavInferior />
  </div>
</template>

<style scoped>
.filtros { display: flex; gap: 7px; padding: 10px 12px; overflow-x: auto; background: #fff; border-bottom: 1px solid var(--borde); }
.filtros button { border: 1.5px solid var(--borde); background: #fff; border-radius: 999px; padding: 6px 11px; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 6px; white-space: nowrap; cursor: pointer; }
.filtros button.act { background: var(--verde); color: #fff; border-color: var(--verde); }
.b { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.mapa-full { height: calc(100vh - 128px); position: relative; }
.leyenda { position: absolute; top: 10px; right: 10px; background: #fff; border-radius: 8px; padding: 5px 9px; font-size: 11.5px; box-shadow: var(--sombra); display: flex; align-items: center; gap: 6px; }
.b.op { background: #d9731a; opacity: 0.45; }
.hoja { position: fixed; left: 50%; transform: translateX(-50%); bottom: 88px; width: calc(100% - 24px); max-width: 406px; display: flex; flex-direction: column; gap: 6px; z-index: 15; }
.hoja b { font-size: 14.5px; }
.hoja span { display: flex; align-items: center; gap: 5px; }
</style>
