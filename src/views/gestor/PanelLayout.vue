<script setup>
import Logo from '../../components/Logo.vue'
import Icono from '../../components/Icono.vue'
import { estado } from '../../store'
</script>

<template>
  <div class="panel">
    <aside class="panel__lateral">
      <div style="padding: 4px 8px 22px"><Logo :tam="32" claro /><div class="sub">Panel de gestión · JAC</div></div>
      <RouterLink to="/panel/bandeja"><Icono nombre="bandeja" :tam="20" />Bandeja de reportes</RouterLink>
      <RouterLink to="/panel/mapa"><Icono nombre="calor" :tam="20" />Mapa de calor</RouterLink>
      <RouterLink to="/panel/estadisticas"><Icono nombre="grafica" :tam="20" />Estadísticas</RouterLink>
      <a href="#"><Icono nombre="ajustes" :tam="20" />Categorías y sectores</a>
      <span style="flex: 1"></span>
      <div class="perfil">
        <span class="avatar">MR</span>
        <div><b>{{ estado.usuarios.gestor.nombre }}</b><small>{{ estado.usuarios.gestor.cargo }}</small></div>
        <RouterLink to="/login" class="salir"><Icono nombre="salir" :tam="18" /></RouterLink>
      </div>
    </aside>
    <main class="panel__main"><RouterView /></main>
  </div>
</template>

<style scoped>
.sub { font-size: 12px; color: #a9c2bf; margin-top: 6px; padding-left: 2px; }
.perfil { display: flex; align-items: center; gap: 10px; padding: 12px 8px 0; border-top: 1px solid rgba(255,255,255,.12); }
.perfil b { display: block; font-size: 13.5px; color: #fff; }
.perfil small { white-space: nowrap; font-size: 11px; color: #a9c2bf; }
.perfil div { flex: 1; }
.avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--ambar); color: #2a2100; font-weight: 700; font-size: 13px; display: grid; place-items: center; }
.salir { padding: 6px !important; }
</style>
