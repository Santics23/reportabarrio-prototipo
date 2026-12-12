<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Icono from '../../components/Icono.vue'
import FotoReporte from '../../components/FotoReporte.vue'
import MapaBarrio from '../../components/MapaBarrio.vue'
import { CATEGORIAS, SECTORES } from '../../data/mock'
import { crearReporte, estado } from '../../store'

const router = useRouter()
const route = useRoute()
const demo = route.query.demo === '1'

// HU-07: descripción + hasta 3 fotos. HU-08: categoría. HU-09: ubicación GPS editable. HU-10: compresión.
const f = reactive({
  fotos: demo ? [{ cat: 'vias', kb: 412 }, { cat: 'vias', kb: 386, v: 1 }] : [],
  descripcion: demo ? 'Hueco grande en la esquina de la calle 13 con carrera 9. Ya se tragó la llanta de una moto.' : '',
  categoria: demo ? 'vias' : '',
  punto: { x: 204, y: 214 },
})
const enviado = ref(null)
const valido = computed(() => f.fotos.length > 0 && f.descripcion.trim().length >= 10 && f.categoria)

function agregarFoto() {
  if (f.fotos.length >= 3) return
  f.fotos.push({ cat: f.categoria || 'vias', kb: 360 + Math.round(Math.random() * 120), v: f.fotos.length })
}
function sectorDe(p) {
  // Asignación aproximada del sector según el punto del plano
  const col = p.x < 140 ? 0 : p.x < 272 ? 1 : 2
  const fila = p.y < 105 ? 0 : 1
  return SECTORES[fila * 3 + col]
}
function enviar() {
  if (!valido.value) return
  const s = sectorDe(f.punto)
  enviado.value = crearReporte({
    categoria: f.categoria, titulo: f.descripcion.slice(0, 48) + (f.descripcion.length > 48 ? '…' : ''),
    descripcion: f.descripcion, sector: s.id, x: f.punto.x, y: f.punto.y, fotos: f.fotos.length, direccion: 'Calle 13 con carrera 9',
  })
}
</script>

<template>
  <div class="movil">
    <header class="barra-app">
      <button class="icono-btn" @click="router.back()"><Icono nombre="atras" /></button>
      <h1>Nuevo reporte</h1>
    </header>

    <main v-if="!enviado" class="movil__contenido" style="padding-bottom: 28px">
      <!-- 1. Fotos -->
      <section class="paso">
        <div class="paso__titulo"><span class="num">1</span> Fotos del problema <span class="muted peq">({{ f.fotos.length }}/3)</span></div>
        <div class="fotos">
          <div v-for="(foto, i) in f.fotos" :key="i" class="foto">
            <FotoReporte :categoria="foto.cat" :variante="foto.v || 0" />
            <button class="quitar" type="button" @click="f.fotos.splice(i, 1)"><Icono nombre="x" :tam="14" :grosor="2.6" /></button>
            <span class="peso">{{ foto.kb }} KB</span>
          </div>
          <button v-if="f.fotos.length < 3" type="button" class="foto agregar" @click="agregarFoto">
            <Icono nombre="camara" :tam="26" />
            <span>Tomar o subir</span>
          </button>
        </div>
        <p class="nota"><Icono nombre="check" :tam="14" color="#1e7a46" :grosor="2.6" /> Las fotos se comprimen antes de subirlas para ahorrar datos.</p>
      </section>

      <!-- 2. Descripción -->
      <section class="paso">
        <div class="paso__titulo"><span class="num">2</span> ¿Qué pasa?</div>
        <div class="campo" style="margin: 0">
          <textarea v-model="f.descripcion" rows="3" maxlength="280" placeholder="Ej.: Hueco grande frente a la tienda, se llena de agua cuando llueve."></textarea>
          <span class="ayuda" style="text-align: right">{{ f.descripcion.length }}/280</span>
        </div>
      </section>

      <!-- 3. Categoría -->
      <section class="paso">
        <div class="paso__titulo"><span class="num">3</span> Categoría</div>
        <div class="cats">
          <button v-for="c in CATEGORIAS" :key="c.id" type="button" class="cat" :class="{ activa: f.categoria === c.id }"
            :style="f.categoria === c.id ? { borderColor: c.color, background: c.color + '14' } : {}" @click="f.categoria = c.id">
            <span class="ic" :style="{ color: c.color, background: c.color + '1C' }"><Icono :nombre="c.icono" :tam="20" /></span>
            <span><b>{{ c.nombre }}</b><small>{{ c.detalle }}</small></span>
          </button>
        </div>
      </section>

      <!-- 4. Ubicación -->
      <section class="paso">
        <div class="paso__titulo"><span class="num">4</span> Ubicación</div>
        <div class="mapa-caja">
          <MapaBarrio modo="seleccion" :reportes="[]" :marcador="f.punto" alto="190px" @punto="(p) => (f.punto = p)" />
          <span class="gps"><Icono nombre="gps" :tam="15" :grosor="2.2" /> GPS · precisión 8 m</span>
        </div>
        <p class="nota"><Icono nombre="pin" :tam="14" /> Calle 13 con carrera 9 · {{ sectorDe(f.punto).nombre }}. Toca el mapa si el punto no es exacto.</p>
      </section>

      <button class="btn btn--primario btn--bloque" :disabled="!valido" @click="enviar">Enviar reporte</button>
    </main>

    <main v-else class="movil__contenido exito">
      <div class="ok"><Icono nombre="check" :tam="44" color="#fff" :grosor="3" /></div>
      <h2>¡Reporte enviado!</h2>
      <p class="muted">Tu reporte <b>{{ enviado.id }}</b> quedó como <b>Recibido</b>. Te avisaremos cuando la junta de acción comunal lo revise.</p>
      <RouterLink :to="`/app/reporte/${enviado.id}`" class="btn btn--primario btn--bloque">Ver mi reporte</RouterLink>
      <RouterLink to="/app" class="btn btn--secundario btn--bloque" style="margin-top: 10px">Volver al inicio</RouterLink>
    </main>
  </div>
</template>

<style scoped>
.paso { background: #fff; border-radius: var(--radio); box-shadow: var(--sombra); padding: 14px; margin-bottom: 12px; }
.paso__titulo { font-weight: 700; font-size: 15px; display: flex; align-items: center; gap: 8px; margin-bottom: 11px; }
.num { width: 22px; height: 22px; border-radius: 50%; background: var(--verde); color: #fff; font-size: 12px; display: grid; place-items: center; }
.fotos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.foto { aspect-ratio: 1; border-radius: 11px; overflow: hidden; position: relative; }
.quitar { position: absolute; top: 5px; right: 5px; width: 22px; height: 22px; border-radius: 50%; border: none; background: rgba(0,0,0,.55); color: #fff; display: grid; place-items: center; cursor: pointer; }
.peso { position: absolute; left: 5px; bottom: 5px; background: rgba(0,0,0,.55); color: #fff; font-size: 10.5px; padding: 2px 6px; border-radius: 6px; font-weight: 600; }
.agregar { border: 2px dashed #b8c6c3; background: var(--verde-claro); color: var(--verde); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 12px; font-weight: 600; cursor: pointer; }
.nota { display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--texto-2); margin: 10px 0 0; }
.cats { display: grid; gap: 8px; }
.cat { display: flex; align-items: center; gap: 11px; padding: 10px; border: 1.5px solid var(--borde); border-radius: 12px; background: #fff; text-align: left; cursor: pointer; }
.cat .ic { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; flex-shrink: 0; }
.cat b { display: block; font-size: 14px; }
.cat small { color: var(--texto-2); font-size: 12px; }
.mapa-caja { border-radius: 12px; overflow: hidden; position: relative; border: 1px solid var(--borde); }
.gps { position: absolute; bottom: 8px; left: 8px; background: #fff; border-radius: 8px; padding: 4px 8px; font-size: 11.5px; font-weight: 600; display: flex; align-items: center; gap: 5px; color: #1d5fa8; box-shadow: var(--sombra); }
.exito { text-align: center; padding-top: 70px; }
.exito .ok { width: 88px; height: 88px; border-radius: 50%; background: #1e7a46; display: grid; place-items: center; margin: 0 auto 18px; box-shadow: 0 0 0 10px #e2f4e9; }
.exito h2 { margin: 0 0 8px; }
.exito p { margin: 0 0 24px; line-height: 1.5; }
</style>
