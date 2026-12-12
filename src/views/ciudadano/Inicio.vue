<script setup>
import { computed } from 'vue'
import Icono from '../../components/Icono.vue'
import Logo from '../../components/Logo.vue'
import Chips from '../../components/Chips.vue'
import FotoReporte from '../../components/FotoReporte.vue'
import NavInferior from '../../components/NavInferior.vue'
import { estado, misReportes, formatoFecha } from '../../store'
import { CATEGORIAS } from '../../data/mock'

const mios = computed(() => misReportes())
const resumen = computed(() => ({
  total: mios.value.length,
  proceso: mios.value.filter((r) => ['revision', 'atencion'].includes(r.estado)).length,
  resueltos: mios.value.filter((r) => r.estado === 'resuelto').length,
}))
const nuevas = computed(() => estado.notificaciones.filter((n) => n.nueva).length)
</script>

<template>
  <div class="movil">
    <header class="barra-app">
      <Logo :tam="30" claro />
      <span style="flex: 1"></span>
      <RouterLink to="/app/notificaciones" class="icono-btn"><Icono nombre="campana" /><span v-if="nuevas" class="punto"></span></RouterLink>
      <RouterLink to="/login" class="icono-btn"><Icono nombre="usuario" /></RouterLink>
    </header>

    <main class="movil__contenido">
      <section class="saludo">
        <p class="muted">Hola, {{ estado.usuarios.ciudadano.nombre.split(' ')[0] }} 👋</p>
        <h2>¿Viste algo que hay que arreglar en el barrio?</h2>
        <RouterLink to="/app/nuevo" class="btn btn--acento btn--bloque"><Icono nombre="camara" :grosor="2.2" />Hacer un reporte</RouterLink>
      </section>

      <section class="resumen">
        <div><b>{{ resumen.total }}</b><span>Mis reportes</span></div>
        <div><b>{{ resumen.proceso }}</b><span>En proceso</span></div>
        <div><b class="ok">{{ resumen.resueltos }}</b><span>Resueltos</span></div>
      </section>

      <h3 class="titulo-seccion">Mis reportes <small>Ver todos</small></h3>
      <RouterLink v-for="r in mios" :key="r.id" :to="`/app/reporte/${r.id}`" class="tarjeta reporte">
        <div class="miniatura"><FotoReporte :categoria="r.categoria" /></div>
        <div class="info">
          <div class="fila entre"><Chips tipo="categoria" :valor="r.categoria" /><span class="muted peq">{{ formatoFecha(r.fecha) }}</span></div>
          <p class="titulo">{{ r.titulo }}</p>
          <Chips tipo="estado" :valor="r.estado" />
        </div>
      </RouterLink>

      <h3 class="titulo-seccion">Categorías</h3>
      <div class="categorias">
        <RouterLink v-for="c in CATEGORIAS" :key="c.id" to="/app/nuevo" class="cat">
          <span class="ic" :style="{ background: c.color + '1C', color: c.color }"><Icono :nombre="c.icono" :tam="22" /></span>
          {{ c.nombre }}
        </RouterLink>
      </div>
    </main>
    <NavInferior />
  </div>
</template>

<style scoped>
.saludo { background: #fff; border-radius: var(--radio); box-shadow: var(--sombra); padding: 16px; }
.saludo p { margin: 0; font-size: 14px; }
.saludo h2 { font-size: 19px; line-height: 1.3; margin: 4px 0 14px; letter-spacing: -0.01em; }
.resumen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 12px; }
.resumen div { background: #fff; border-radius: 12px; padding: 11px 8px; text-align: center; box-shadow: var(--sombra); display: flex; flex-direction: column; }
.resumen b { font-size: 22px; color: var(--verde); }
.resumen b.ok { color: #1e7a46; }
.resumen span { font-size: 12px; color: var(--texto-2); }
.reporte { display: flex; gap: 12px; padding: 10px; margin-bottom: 10px; }
.miniatura { width: 78px; height: 78px; border-radius: 10px; overflow: hidden; flex-shrink: 0; }
.info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; align-items: flex-start; }
.info .fila { width: 100%; }
.titulo { margin: 0; font-size: 14px; font-weight: 600; line-height: 1.3; }
.categorias { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.cat { background: #fff; border-radius: 12px; padding: 12px; display: flex; align-items: center; gap: 10px; font-size: 13.5px; font-weight: 600; box-shadow: var(--sombra); }
.cat .ic { width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; flex-shrink: 0; }
</style>
