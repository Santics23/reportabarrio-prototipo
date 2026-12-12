<script setup>
import Icono from './Icono.vue'
import { estado } from '../store'
</script>

<template>
  <nav class="nav-inferior">
    <RouterLink to="/app"><Icono nombre="inicio" />Inicio</RouterLink>
    <RouterLink to="/app/mapa"><Icono nombre="mapa" />Mapa</RouterLink>
    <RouterLink to="/app/nuevo" class="crear"><span class="circulo"><Icono nombre="mas" :tam="26" :grosor="2.6" color="#2a2100" /></span>Reportar</RouterLink>
    <RouterLink to="/app/notificaciones">
      <span style="position: relative">
        <Icono nombre="campana" />
        <span v-if="estado.notificaciones.some((n) => n.nueva)" class="badge">{{ estado.notificaciones.filter((n) => n.nueva).length }}</span>
      </span>
      Avisos
    </RouterLink>
  </nav>
</template>

<style scoped>
.nav-inferior { grid-template-columns: repeat(4, 1fr); }
.badge { position: absolute; top: -4px; right: -8px; background: #c2412f; color: #fff; font-size: 10px; font-weight: 700; border-radius: 999px; padding: 1px 5px; border: 2px solid #fff; }
</style>
