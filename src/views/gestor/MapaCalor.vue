<script setup>
import { ref, computed } from 'vue'
import Icono from '../../components/Icono.vue'
import MapaBarrio from '../../components/MapaBarrio.vue'
import { CATEGORIAS, SECTORES } from '../../data/mock'
import { estado } from '../../store'

// HU-17: mapa de calor por sectores según los reportes abiertos.
const cat = ref('')
const visibles = computed(() => estado.reportes.filter((r) => !cat.value || r.categoria === cat.value))
const ranking = computed(() =>
  SECTORES.map((s) => {
    const abiertos = visibles.value.filter((r) => r.sector === s.id && !['resuelto', 'descartado'].includes(r.estado))
    const porCat = CATEGORIAS.map((c) => abiertos.filter((r) => r.categoria === c.id).length)
    return { ...s, total: abiertos.length, porCat }
  }).sort((a, b) => b.total - a.total)
)
const max = computed(() => Math.max(1, ...ranking.value.map((r) => r.total)))
</script>

<template>
  <div>
    <div class="panel__cabecera">
      <div><h1>Mapa de calor por sectores</h1><p>Concentración de reportes abiertos (recibidos, en revisión y en atención)</p></div>
      <div class="fila">
        <select v-model="cat" class="sel"><option value="">Todas las categorías</option><option v-for="c in CATEGORIAS" :key="c.id" :value="c.id">{{ c.nombre }}</option></select>
        <button class="btn btn--secundario btn--peq"><Icono nombre="descarga" :tam="16" />Descargar imagen</button>
      </div>
    </div>
    <div class="grid">
      <div class="tarjeta mapa">
        <MapaBarrio modo="calor" :reportes="visibles" alto="520px" />
        <div class="leyenda">
          <b>Reportes abiertos</b>
          <span><i style="background: rgba(46,148,87,.35)"></i>0</span>
          <span><i style="background: rgba(242,183,5,.55)"></i>Bajo</span>
          <span><i style="background: rgba(234,120,30,.65)"></i>Medio</span>
          <span><i style="background: rgba(206,52,44,.7)"></i>Alto</span>
        </div>
      </div>
      <aside class="tarjeta">
        <h3>Sectores con más problemas</h3>
        <div v-for="(s, i) in ranking" :key="s.id" class="sector">
          <div class="fila entre"><b>{{ i + 1 }}. {{ s.nombre }}</b><span class="n">{{ s.total }}</span></div>
          <div class="barra">
            <span v-for="(n, j) in s.porCat" :key="j" :style="{ width: (n / max) * 100 + '%', background: CATEGORIAS[j].color }"></span>
          </div>
        </div>
        <div class="cats">
          <span v-for="c in CATEGORIAS" :key="c.id"><i :style="{ background: c.color }"></i>{{ c.nombre }}</span>
        </div>
        <div class="consejo"><Icono nombre="alerta" :tam="17" />El Sector Centro concentra los huecos en vías. Sirve como argumento para pedir intervención a la Secretaría de Obras.</div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.sel { border: 1.5px solid var(--borde); border-radius: 9px; padding: 8px 10px; font-size: 13px; background: #fff; }
.grid { display: grid; grid-template-columns: 1fr 320px; gap: 16px; align-items: start; }
.mapa { padding: 0; overflow: hidden; position: relative; }
.leyenda { position: absolute; left: 14px; bottom: 14px; background: #fff; border-radius: 10px; padding: 9px 12px; box-shadow: var(--sombra); display: flex; gap: 12px; align-items: center; font-size: 12px; }
.leyenda span { display: flex; align-items: center; gap: 5px; }
.leyenda i, .cats i { width: 14px; height: 10px; border-radius: 3px; display: inline-block; }
h3 { margin: 0 0 14px; font-size: 15px; }
.sector { margin-bottom: 13px; font-size: 13.5px; }
.n { font-weight: 700; font-variant-numeric: tabular-nums; }
.barra { display: flex; height: 9px; border-radius: 5px; background: #eef1f0; overflow: hidden; margin-top: 5px; }
.cats { display: flex; flex-wrap: wrap; gap: 6px 12px; font-size: 11.5px; color: var(--texto-2); margin-top: 4px; }
.cats span { display: flex; align-items: center; gap: 5px; }
.consejo { margin-top: 16px; background: #fff4d6; border-radius: 10px; padding: 10px; font-size: 12.5px; display: flex; gap: 8px; color: #6b4c00; line-height: 1.45; }
.consejo svg { flex-shrink: 0; margin-top: 1px; }
</style>
