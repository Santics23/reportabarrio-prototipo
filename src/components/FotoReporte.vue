<script setup>
// Ilustración que reemplaza la fotografía real en el prototipo.
defineProps({ categoria: String, variante: { type: Number, default: 0 }, alto: { type: [Number, String], default: '100%' } })
</script>

<template>
  <svg class="foto" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" :style="{ height: typeof alto === 'number' ? alto + 'px' : alto }">
    <!-- Vías: calle con hueco -->
    <template v-if="categoria === 'vias'">
      <rect width="160" height="120" :fill="variante % 2 ? '#a9b4bb' : '#bcc6cc'" />
      <rect y="0" width="160" height="38" fill="#d7dde0" />
      <rect y="34" width="160" height="6" fill="#8c979e" />
      <path d="M0 78h160" stroke="#f5f5f5" stroke-width="3" stroke-dasharray="16 12" />
      <ellipse :cx="78 + variante * 6" cy="84" rx="34" ry="15" fill="#4a5258" />
      <ellipse :cx="78 + variante * 6" cy="82" rx="27" ry="10" fill="#5f6e78" opacity=".9" />
      <path :d="`M${44 + variante * 6} 86l-12 6m70-8 14 4m-58 13-6 10`" stroke="#6b757b" stroke-width="1.5" fill="none" />
      <rect x="10" y="8" width="26" height="26" fill="#e9c99b" /><rect x="120" y="4" width="34" height="30" fill="#c9d8e2" />
    </template>
    <!-- Alumbrado: poste apagado de noche -->
    <template v-else-if="categoria === 'alumbrado'">
      <rect width="160" height="120" fill="#1f2b44" />
      <circle cx="132" cy="20" r="7" fill="#e8e3c7" opacity=".85" />
      <rect y="92" width="160" height="28" fill="#2b364d" />
      <rect x="0" y="56" width="40" height="36" fill="#28324a" /><rect x="8" y="64" width="8" height="8" fill="#e8c86b" opacity=".7" />
      <path d="M70 120V30q0-8 8-8h22" stroke="#7c879b" stroke-width="4" fill="none" />
      <path d="M96 20h16l-3 7H99z" fill="#5a6476" />
      <path :d="variante ? 'M104 30l-3 5' : 'M104 28l-1 1'" stroke="#5a6476" stroke-width="2" />
      <circle cx="116" cy="70" r="3" fill="#9aa4b5" /><rect x="114" y="73" width="4" height="19" fill="#9aa4b5" />
    </template>
    <!-- Espacios públicos: banca rota en zona verde -->
    <template v-else-if="categoria === 'espacios'">
      <rect width="160" height="120" fill="#cfe6f0" />
      <rect y="58" width="160" height="62" fill="#7fb36a" />
      <circle cx="24" cy="44" r="20" fill="#4f8f45" /><rect x="22" y="56" width="4" height="16" fill="#6b4f2a" />
      <circle cx="140" cy="40" r="16" fill="#5d9c50" />
      <path d="M48 84l30 6 4-6 30-4" stroke="#9a9a96" stroke-width="7" fill="none" stroke-linejoin="round" />
      <path d="M54 88v14M104 82v16" stroke="#8a8a86" stroke-width="5" />
      <path d="M80 86l-3 10m6-9 4 9" stroke="#5c4b3c" stroke-width="1.4" />
    </template>
    <!-- Aseo: bolsas de basura en una esquina -->
    <template v-else>
      <rect width="160" height="120" fill="#e4dccf" />
      <rect y="0" width="160" height="70" fill="#d1b89a" />
      <rect x="0" y="66" width="160" height="6" fill="#a8927a" />
      <rect y="72" width="160" height="48" fill="#b7b0a7" />
      <ellipse cx="58" cy="86" rx="20" ry="16" fill="#2c2c30" />
      <ellipse cx="88" cy="90" rx="18" ry="14" fill="#3a3a3f" />
      <ellipse cx="74" cy="76" rx="14" ry="12" fill="#45454b" />
      <ellipse :cx="112 + variante * 4" cy="96" rx="12" ry="9" fill="#7e9cc0" />
      <path d="M40 100l-6 4m60-2 10 3m-38 3h-8" stroke="#8a6d4c" stroke-width="3" />
    </template>
  </svg>
</template>

<style scoped>
.foto { width: 100%; display: block; border-radius: inherit; }
</style>
