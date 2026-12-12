<script setup>
import Icono from '../../components/Icono.vue'
import NavInferior from '../../components/NavInferior.vue'
import { estado, estadoInfo } from '../../store'

// HU-12: avisos cuando el reporte cambia de estado (en la app y por correo).
function marcarLeidas() { estado.notificaciones.forEach((n) => (n.nueva = false)) }
</script>

<template>
  <div class="movil">
    <header class="barra-app">
      <h1>Avisos</h1>
      <button class="btn btn--peq" style="background: rgba(255,255,255,.14); color: #fff" @click="marcarLeidas">Marcar leídos</button>
    </header>
    <main class="movil__contenido">
      <div class="aviso-correo"><Icono nombre="check" :tam="16" color="#1e7a46" :grosor="2.6" /> También te enviamos estos avisos a laura.perez@correo.com</div>
      <RouterLink v-for="n in estado.notificaciones" :key="n.id" :to="`/app/reporte/${n.reporte}`" class="tarjeta notif" :class="{ nueva: n.nueva }">
        <span class="ic" :style="{ background: estadoInfo(n.estado).fondo, color: estadoInfo(n.estado).color }">
          <Icono :nombre="n.estado === 'resuelto' ? 'check' : n.estado === 'atencion' ? 'reloj' : 'ojo'" :tam="20" :grosor="2.2" />
        </span>
        <div>
          <div class="fila entre"><b>{{ estadoInfo(n.estado).nombre }} · {{ n.reporte }}</b><span class="muted peq">{{ n.hace }}</span></div>
          <p>{{ n.texto }}</p>
        </div>
      </RouterLink>
      <h3 class="titulo-seccion">Preferencias</h3>
      <div class="tarjeta prefs">
        <label class="fila entre"><span>Avisos en la app</span><input type="checkbox" checked /></label>
        <label class="fila entre"><span>Avisos por correo</span><input type="checkbox" checked /></label>
      </div>
    </main>
    <NavInferior />
  </div>
</template>

<style scoped>
.aviso-correo { font-size: 12.5px; color: #2f5d46; background: #e2f4e9; border-radius: 10px; padding: 9px 11px; display: flex; gap: 7px; align-items: center; margin-bottom: 12px; }
.notif { display: flex; gap: 12px; margin-bottom: 10px; align-items: flex-start; border-left: 4px solid transparent; }
.notif.nueva { border-left-color: var(--ambar); }
.notif .ic { width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; flex-shrink: 0; }
.notif b { font-size: 13.5px; }
.notif p { margin: 4px 0 0; font-size: 13.5px; line-height: 1.45; color: #34423f; }
.notif > div { flex: 1; }
.prefs { display: flex; flex-direction: column; gap: 12px; font-size: 14px; font-weight: 500; }
.prefs input { width: 20px; height: 20px; accent-color: var(--verde); }
</style>
