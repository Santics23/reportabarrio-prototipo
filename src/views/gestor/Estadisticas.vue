<script setup>
import { computed } from 'vue'
import Icono from '../../components/Icono.vue'
import { CATEGORIAS, POR_MES, DIAS_SOLUCION, ESTADOS } from '../../data/mock'
import { estado, categoria } from '../../store'

// HU-18: estadísticas para presentar ante la alcaldía, con exportación a PDF.
const meses = POR_MES.slice(3).concat([])
const semanas = [
  { s: 'Sem 1', vias: 3, alumbrado: 2, espacios: 1, aseo: 2 },
  { s: 'Sem 2', vias: 5, alumbrado: 1, espacios: 1, aseo: 3 },
  { s: 'Sem 3', vias: 7, alumbrado: 3, espacios: 2, aseo: 3 },
  { s: 'Sem 4', vias: 6, alumbrado: 3, espacios: 2, aseo: 3 },
]
const maxSem = Math.max(...semanas.map((w) => CATEGORIAS.reduce((a, c) => a + w[c.id], 0)))
const MES = { recibido: 9, revision: 7, atencion: 9, resuelto: 19, descartado: 3 }
const porEstado = computed(() => ESTADOS.map((e) => ({ ...e, n: MES[e.id] })))
const totalR = computed(() => porEstado.value.reduce((a, e) => a + e.n, 0))
const maxDias = Math.max(...DIAS_SOLUCION.map((d) => d.dias))

// Dona por estado
const arcos = computed(() => {
  let acum = 0
  const R = 52, C = 2 * Math.PI * R
  return porEstado.value.map((e) => {
    const len = (e.n / totalR.value) * C
    const a = { ...e, dash: `${len} ${C - len}`, off: -acum }
    acum += len
    return a
  })
})
function exportar() { window.print() }
</script>

<template>
  <div>
    <div class="panel__cabecera">
      <div><h1>Estadísticas</h1><p>Piloto del 1 al 31 de julio de 2027 · todas las categorías</p></div>
      <div class="fila">
        <select class="sel"><option>Julio 2027</option><option>Junio 2027</option></select>
        <button class="btn btn--primario btn--peq" @click="exportar"><Icono nombre="descarga" :tam="16" />Exportar a PDF</button>
      </div>
    </div>

    <div class="kpis">
      <div class="kpi"><div class="etq">Reportes en el mes</div><div class="valor">47</div><div class="delta" style="color:#1e7a46">▲ 32 más que junio</div></div>
      <div class="kpi"><div class="etq">Tiempo promedio de solución</div><div class="valor">5,8 días</div><div class="delta" style="color:#1e7a46">▼ 1,4 días frente a junio</div></div>
      <div class="kpi"><div class="etq">Usuarios registrados</div><div class="valor">38</div><div class="delta muted">Meta del piloto: 30</div></div>
      <div class="kpi"><div class="etq">Reportes resueltos</div><div class="valor">41 %</div><div class="delta muted">19 de 47</div></div>
    </div>

    <div class="graficas">
      <section class="tarjeta">
        <h3>Reportes por semana y categoría</h3>
        <svg viewBox="0 0 420 220" class="g">
          <g v-for="t in [0, 5, 10, 15, 20]" :key="t">
            <line x1="36" :x2="410" :y1="190 - (t / 20) * 165" :y2="190 - (t / 20) * 165" stroke="#e6eae9" />
            <text x="28" :y="194 - (t / 20) * 165" text-anchor="end" class="ax">{{ t }}</text>
          </g>
          <g v-for="(w, i) in semanas" :key="w.s" :transform="`translate(${70 + i * 88},0)`">
            <template v-for="(c, j) in CATEGORIAS" :key="c.id">
              <rect x="0" :width="46"
                :y="190 - (CATEGORIAS.slice(0, j + 1).reduce((a, cc) => a + w[cc.id], 0) / 20) * 165"
                :height="(w[c.id] / 20) * 165 - 1.5" :fill="c.color" rx="2" />
            </template>
            <text x="23" y="208" text-anchor="middle" class="ax">{{ w.s }}</text>
          </g>
        </svg>
        <div class="leyenda"><span v-for="c in CATEGORIAS" :key="c.id"><i :style="{ background: c.color }"></i>{{ c.nombre }}</span></div>
      </section>

      <section class="tarjeta">
        <h3>Estado de los reportes</h3>
        <div class="dona">
          <svg viewBox="0 0 140 140" width="150">
            <circle v-for="a in arcos" :key="a.id" cx="70" cy="70" r="52" fill="none" :stroke="a.color" stroke-width="20"
              :stroke-dasharray="a.dash" :stroke-dashoffset="a.off" transform="rotate(-90 70 70)" />
            <text x="70" y="68" text-anchor="middle" class="tot">{{ totalR }}</text>
            <text x="70" y="84" text-anchor="middle" class="ax">reportes</text>
          </svg>
          <ul>
            <li v-for="e in porEstado" :key="e.id"><i :style="{ background: e.color }"></i>{{ e.nombre }}<b>{{ e.n }}</b></li>
          </ul>
        </div>
      </section>

      <section class="tarjeta ancho">
        <h3>Tiempo promedio de solución por categoría (días)</h3>
        <div v-for="d in DIAS_SOLUCION" :key="d.categoria" class="fila-dias">
          <span class="nom">{{ categoria(d.categoria).nombre }}</span>
          <div class="pista"><span :style="{ width: (d.dias / maxDias) * 100 + '%', background: categoria(d.categoria).color }"></span></div>
          <b>{{ d.dias.toString().replace('.', ',') }}</b>
        </div>
        <p class="muted peq nota">El tiempo de respuesta se mide desde que el reporte se registra hasta que cambia a «Resuelto». Los reportes falsos o duplicados no se cuentan.</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.sel { border: 1.5px solid var(--borde); border-radius: 9px; padding: 8px 10px; font-size: 13px; background: #fff; }
.graficas { display: grid; grid-template-columns: 1.5fr 1fr; gap: 16px; }
.ancho { grid-column: 1 / -1; }
h3 { margin: 0 0 10px; font-size: 15px; }
.g { width: 100%; }
.ax { font-size: 10px; fill: #7b8784; }
.tot { font-size: 24px; font-weight: 700; fill: #1c2a28; }
.leyenda { display: flex; gap: 14px; font-size: 12px; color: var(--texto-2); flex-wrap: wrap; }
.leyenda span { display: flex; align-items: center; gap: 5px; }
.leyenda i, .dona i { width: 11px; height: 11px; border-radius: 3px; display: inline-block; }
.dona { display: flex; align-items: center; gap: 18px; margin-top: 16px; }
.dona ul { list-style: none; padding: 0; margin: 0; flex: 1; display: flex; flex-direction: column; gap: 9px; font-size: 13px; }
.dona li { display: flex; align-items: center; gap: 8px; }
.dona li b { margin-left: auto; font-variant-numeric: tabular-nums; }
.fila-dias { display: grid; grid-template-columns: 150px 1fr 50px; gap: 12px; align-items: center; margin: 10px 0; font-size: 13.5px; }
.pista { height: 14px; background: #eef1f0; border-radius: 7px; overflow: hidden; }
.pista span { display: block; height: 100%; border-radius: 7px; }
.fila-dias b { text-align: right; font-variant-numeric: tabular-nums; }
.nota { margin: 12px 0 0; }
</style>
