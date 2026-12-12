<script setup>
import { computed } from 'vue'
import { categoria, estadoInfo } from '../store'
import Icono from './Icono.vue'

const props = defineProps({ tipo: String, valor: String })
const info = computed(() => (props.tipo === 'estado' ? estadoInfo(props.valor) : categoria(props.valor)))
const estilo = computed(() =>
  props.tipo === 'estado'
    ? { background: info.value.fondo, color: info.value.color }
    : { background: info.value.color + '1A', color: info.value.color }
)
</script>

<template>
  <span class="chip" :style="estilo">
    <span v-if="tipo === 'estado'" class="bolita" :style="{ background: info.color }"></span>
    <Icono v-else :nombre="info.icono" :tam="14" :grosor="2.2" />
    {{ info.nombre }}
  </span>
</template>

<style scoped>
.bolita { width: 7px; height: 7px; border-radius: 50%; }
</style>
