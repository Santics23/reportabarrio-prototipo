<script setup>
import { ref, reactive, computed } from 'vue'
import Icono from '../../components/Icono.vue'
import Chips from '../../components/Chips.vue'
import FotoReporte from '../../components/FotoReporte.vue'
import { CATEGORIAS, ESTADOS, SECTORES } from '../../data/mock'
import { estado, sector, formatoFecha, cambiarEstado } from '../../store'

// HU-13 bandeja, HU-14 cambio de estado, HU-15 marcar falso/duplicado, HU-16 filtros combinables.
const filtros = reactive({ texto: '', categoria: '', estado: '', sector: '' })
const pagina = ref(1)
const sel = ref('RB-0141')
const nuevoEstado = ref('revision')
const nota = ref('Validado en visita al sector. No es duplicado.')
const aviso = ref('')

const lista = computed(() =>
  estado.reportes
    .filter((r) => !filtros.categoria || r.categoria === filtros.categoria)
    .filter((r) => !filtros.estado || r.estado === filtros.estado)
    .filter((r) => !filtros.sector || r.sector === filtros.sector)
    .filter((r) => !filtros.texto || (r.titulo + r.id + r.direccion).toLowerCase().includes(filtros.texto.toLowerCase()))
)
const actual = computed(() => estado.reportes.find((r) => r.id === sel.value))
const kpi = computed(() => ({
  nuevos: estado.reportes.filter((r) => r.estado === 'recibido').length,
  proceso: estado.reportes.filter((r) => ['revision', 'atencion'].includes(r.estado)).length,
  resueltos: estado.reportes.filter((r) => r.estado === 'resuelto').length,
  descartados: estado.reportes.filter((r) => r.estado === 'descartado').length,
}))
function aplicar() {
  cambiarEstado(sel.value, nuevoEstado.value, nota.value)
  aviso.value = `Estado actualizado. Se notificó al ciudadano por la app y por correo.`
  setTimeout(() => (aviso.value = ''), 3500)
}
function marcarFalso() {
  cambiarEstado(sel.value, 'descartado', 'Marcado como falso o duplicado. Sale del mapa y de las estadísticas.')
  aviso.value = 'Reporte marcado como falso/duplicado.'
}
function limpiar() { Object.assign(filtros, { texto: '', categoria: '', estado: '', sector: '' }) }
</script>

<template>
  <div>
    <div class="panel__cabecera">
      <div>
        <h1>Bandeja de reportes</h1>
        <p>Barrio piloto · Sogamoso · actualizado hace 5 minutos</p>
      </div>
      <button class="btn btn--secundario btn--peq"><Icono nombre="descarga" :tam="16" />Exportar lista</button>
    </div>

    <div class="kpis">
      <div class="kpi"><div class="etq">Nuevos sin revisar</div><div class="valor">{{ kpi.nuevos }}</div><div class="delta" style="color:#a86a00">Revisar en menos de 48 h</div></div>
      <div class="kpi"><div class="etq">En proceso</div><div class="valor">{{ kpi.proceso }}</div><div class="delta muted">En revisión o en atención</div></div>
      <div class="kpi"><div class="etq">Resueltos</div><div class="valor" style="color:#1e7a46">{{ kpi.resueltos }}</div><div class="delta muted">Últimos 30 días</div></div>
      <div class="kpi"><div class="etq">Falsos o duplicados</div><div class="valor" style="color:#a23b3b">{{ kpi.descartados }}</div><div class="delta muted">Fuera de las estadísticas</div></div>
    </div>

    <div class="contenido">
      <section class="tarjeta lista">
        <div class="filtros">
          <div class="buscar"><Icono nombre="buscar" :tam="17" color="#7b8784" /><input v-model="filtros.texto" placeholder="Buscar por código, título o dirección" /></div>
          <select v-model="filtros.categoria"><option value="">Todas las categorías</option><option v-for="c in CATEGORIAS" :key="c.id" :value="c.id">{{ c.nombre }}</option></select>
          <select v-model="filtros.estado"><option value="">Todos los estados</option><option v-for="e in ESTADOS" :key="e.id" :value="e.id">{{ e.nombre }}</option></select>
          <select v-model="filtros.sector"><option value="">Todos los sectores</option><option v-for="s in SECTORES" :key="s.id" :value="s.id">{{ s.nombre }}</option></select>
          <select><option>Últimos 30 días</option><option>Últimos 7 días</option></select>
          <button class="limpiar" @click="limpiar">Limpiar</button>
        </div>
        <table class="tabla">
          <thead><tr><th style="width: 54px"></th><th>Código</th><th>Reporte</th><th>Categoría</th><th>Sector</th><th>Fecha</th><th>Estado</th></tr></thead>
          <tbody>
            <tr v-for="r in lista.slice(0, 9)" :key="r.id" :class="{ sel: r.id === sel }" @click="sel = r.id" style="cursor: pointer">
              <td><div class="mini"><FotoReporte :categoria="r.categoria" /></div></td>
              <td class="cod">{{ r.id }}</td>
              <td><b class="t">{{ r.titulo }}</b><div class="muted peq">{{ r.direccion }}</div></td>
              <td><Chips tipo="categoria" :valor="r.categoria" /></td>
              <td class="peq">{{ sector(r.sector).nombre.replace('Sector ', '') }}</td>
              <td class="peq" style="white-space: nowrap">{{ formatoFecha(r.fecha).slice(0, -5) }}</td>
              <td><Chips tipo="estado" :valor="r.estado" /></td>
            </tr>
          </tbody>
        </table>
        <div class="paginas">
          <span class="muted peq">Mostrando 1–{{ Math.min(9, lista.length) }} de {{ lista.length }} reportes</span>
          <div class="fila"><button class="pg act">1</button><button class="pg">2</button><button class="pg">›</button></div>
        </div>
      </section>

      <aside v-if="actual" class="tarjeta detalle">
        <div class="fila entre"><span class="cod">{{ actual.id }}</span><Chips tipo="estado" :valor="actual.estado" /></div>
        <div class="foto"><FotoReporte :categoria="actual.categoria" /></div>
        <h3>{{ actual.titulo }}</h3>
        <p class="muted peq">{{ actual.descripcion }}</p>
        <div class="datos peq">
          <span><Icono nombre="pin" :tam="14" />{{ actual.direccion }} · {{ sector(actual.sector).nombre }}</span>
          <span><Icono nombre="usuario" :tam="14" />{{ actual.autor }} · {{ formatoFecha(actual.fecha) }}</span>
          <span><Icono nombre="corazon" :tam="14" />{{ actual.apoyos }} vecinos lo apoyan</span>
        </div>
        <div class="alerta-dup" v-if="actual.id === 'RB-0141'"><Icono nombre="alerta" :tam="16" />Hay 1 reporte parecido a menos de 30 m (RB-0131).</div>
        <div class="campo" style="margin: 12px 0 8px">
          <label>Cambiar estado</label>
          <select v-model="nuevoEstado"><option v-for="e in ESTADOS.filter((e) => e.id !== 'descartado')" :key="e.id" :value="e.id">{{ e.nombre }}</option></select>
        </div>
        <div class="campo" style="margin-bottom: 10px">
          <label>Nota para el ciudadano</label>
          <textarea v-model="nota" rows="2"></textarea>
        </div>
        <button class="btn btn--primario btn--bloque btn--peq" style="padding: 11px" @click="aplicar">Guardar y notificar</button>
        <button class="btn btn--bloque btn--peq falso" @click="marcarFalso"><Icono nombre="x" :tam="15" :grosor="2.4" />Marcar como falso o duplicado</button>
        <p v-if="aviso" class="ok peq"><Icono nombre="check" :tam="15" :grosor="2.6" />{{ aviso }}</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.contenido { display: grid; grid-template-columns: 1fr 330px; gap: 16px; align-items: start; }
.lista { padding: 0; overflow: hidden; }
.filtros { display: flex; gap: 8px; padding: 12px; flex-wrap: wrap; border-bottom: 1px solid var(--borde); align-items: center; }
.filtros select, .buscar { border: 1.5px solid var(--borde); border-radius: 9px; padding: 7px 9px; font-size: 13px; background: #fff; }
.buscar { display: flex; align-items: center; gap: 6px; flex: 1; min-width: 220px; }
.buscar input { border: none; outline: none; flex: 1; font-size: 13px; }
.limpiar { border: none; background: none; color: var(--verde-2); font-weight: 600; font-size: 13px; cursor: pointer; }
.mini { width: 40px; height: 34px; border-radius: 7px; overflow: hidden; }
.cod { white-space: nowrap; font-weight: 700; font-size: 12.5px; color: var(--verde-2); font-variant-numeric: tabular-nums; }
.t { font-weight: 600; font-size: 13.5px; }
.paginas { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; }
.pg { width: 30px; height: 30px; border-radius: 8px; border: 1px solid var(--borde); background: #fff; cursor: pointer; font-size: 13px; }
.pg.act { background: var(--verde); color: #fff; border-color: var(--verde); }
.detalle { position: sticky; top: 0; }
.detalle .foto { height: 150px; border-radius: 10px; overflow: hidden; margin: 10px 0; }
.detalle h3 { margin: 0 0 4px; font-size: 16px; line-height: 1.3; }
.detalle p { margin: 0 0 10px; line-height: 1.45; }
.datos { display: flex; flex-direction: column; gap: 5px; color: var(--texto-2); }
.datos span { display: flex; gap: 6px; align-items: center; }
.alerta-dup { margin-top: 10px; background: #fff4d6; color: #7a5300; font-size: 12.5px; padding: 8px 10px; border-radius: 9px; display: flex; gap: 7px; align-items: center; font-weight: 500; }
.campo select, .campo textarea { padding: 9px 10px; font-size: 13.5px; }
.falso { background: #fff; color: #a23b3b; border: 1.5px solid #e9c3c3; margin-top: 8px; padding: 10px; }
.ok { color: #1e7a46; display: flex; gap: 6px; align-items: center; margin: 10px 0 0; font-weight: 600; }
</style>
