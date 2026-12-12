<script setup>
defineProps({ nombre: String, tam: { type: Number, default: 22 }, color: { type: String, default: 'currentColor' }, grosor: { type: Number, default: 1.9 } })
</script>

<template>
  <svg :width="tam" :height="tam" viewBox="0 0 24 24" fill="none" :stroke="color" :stroke-width="grosor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="nombre === 'inicio'"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></template>
    <template v-else-if="nombre === 'mapa'"><path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z" /><path d="M9 4v13.5M15 6.5V20" /></template>
    <template v-else-if="nombre === 'campana'"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></template>
    <template v-else-if="nombre === 'mas'"><path d="M12 5v14M5 12h14" /></template>
    <template v-else-if="nombre === 'usuario'"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></template>
    <template v-else-if="nombre === 'atras'"><path d="M15 5 8 12l7 7" /></template>
    <template v-else-if="nombre === 'camara'"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13.5" r="3.5" /></template>
    <template v-else-if="nombre === 'pin'"><path d="M12 21s-7-6-7-11.5A7 7 0 0 1 19 9.5C19 15 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></template>
    <template v-else-if="nombre === 'gps'"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></template>
    <template v-else-if="nombre === 'check'"><path d="m5 12.5 4.5 4.5L19 7.5" /></template>
    <template v-else-if="nombre === 'x'"><path d="M6 6l12 12M18 6 6 18" /></template>
    <template v-else-if="nombre === 'bandeja'"><path d="M3 13h5l1.5 3h5L16 13h5" /><path d="M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z" /></template>
    <template v-else-if="nombre === 'calor'"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.8 1.2 2.7 2 3-.4-3 0-5.8 1-8.5z" /></template>
    <template v-else-if="nombre === 'grafica'"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></template>
    <template v-else-if="nombre === 'filtro'"><path d="M3 5h18l-7 8v6l-4 2v-8z" /></template>
    <template v-else-if="nombre === 'buscar'"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.3-4.3" /></template>
    <template v-else-if="nombre === 'descarga'"><path d="M12 4v11M7 10.5l5 5 5-5M4 20h16" /></template>
    <template v-else-if="nombre === 'alerta'"><path d="M12 3 2 20h20z" /><path d="M12 10v4.5M12 17.3v.2" /></template>
    <template v-else-if="nombre === 'salir'"><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l4-4-4-4M14 12H4" /></template>
    <template v-else-if="nombre === 'reloj'"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></template>
    <template v-else-if="nombre === 'instalar'"><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M12 8v7M9 12l3 3 3-3" /></template>
    <template v-else-if="nombre === 'ojo'"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></template>
    <template v-else-if="nombre === 'via'"><path d="M8 3 5 21M16 3l3 18M12 5v2.5M12 11v2.5M12 17v2" /></template>
    <template v-else-if="nombre === 'luz'"><path d="M7 21V8a4 4 0 0 1 4-4h5" /><path d="M14 4h5l-1.5 3.5h-2z" /><path d="M5 21h4" /></template>
    <template v-else-if="nombre === 'parque'"><circle cx="12" cy="8" r="4.5" /><path d="M12 12.5V21M8 21h8" /></template>
    <template v-else-if="nombre === 'aseo'"><path d="M5 7h14M10 7V4.5h4V7M6.5 7l1 13h9l1-13" /><path d="M10.5 11v5.5M13.5 11v5.5" /></template>
    <template v-else-if="nombre === 'escudo'"><path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z" /><path d="m9 12 2.2 2.2L15.5 10" /></template>
    <template v-else-if="nombre === 'ajustes'"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 15H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.7 4.4V4a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z" /></template>
    <template v-else-if="nombre === 'corazon'"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" /></template>
    <template v-else><circle cx="12" cy="12" r="8" /></template>
  </svg>
</template>
