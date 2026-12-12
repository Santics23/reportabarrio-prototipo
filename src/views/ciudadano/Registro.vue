<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import Icono from '../../components/Icono.vue'
import { SECTORES } from '../../data/mock'
import { estado } from '../../store'

const router = useRouter()
const f = reactive({ nombre: 'Laura Pérez', correo: 'laura.perez@correo.com', clave: 'barrio2027', sector: 'S5', acepta: false })

// HU-01: validaciones básicas de los campos. HU-05: aceptación obligatoria de la política.
const errores = computed(() => ({
  nombre: f.nombre.trim().length < 3 ? 'Escribe tu nombre completo.' : '',
  correo: !/^\S+@\S+\.\S+$/.test(f.correo) ? 'El correo no es válido.' : '',
  clave: f.clave.length < 8 ? 'Mínimo 8 caracteres.' : '',
}))
const valido = computed(() => !Object.values(errores.value).some(Boolean) && f.acepta)

function registrar() {
  if (!valido.value) return
  estado.usuario = estado.usuarios.ciudadano
  router.push('/app')
}
</script>

<template>
  <div class="movil">
    <header class="barra-app">
      <RouterLink to="/login" class="icono-btn"><Icono nombre="atras" /></RouterLink>
      <h1>Crear cuenta</h1>
    </header>
    <form class="movil__contenido" @submit.prevent="registrar" style="padding-bottom: 28px">
      <p class="muted intro">Solo pedimos los datos necesarios para que puedas reportar y recibir avisos.</p>
      <div class="campo" :class="{ 'con-error': errores.nombre }">
        <label>Nombre completo</label>
        <input v-model="f.nombre" />
        <span class="error" v-if="errores.nombre">{{ errores.nombre }}</span>
      </div>
      <div class="campo" :class="{ 'con-error': errores.correo }">
        <label>Correo electrónico</label>
        <input v-model="f.correo" type="email" />
        <span class="error" v-if="errores.correo">{{ errores.correo }}</span>
      </div>
      <div class="campo" :class="{ 'con-error': errores.clave }">
        <label>Contraseña</label>
        <input v-model="f.clave" type="password" />
        <span class="ayuda" v-if="!errores.clave"><Icono nombre="escudo" :tam="13" /> Se guarda cifrada.</span>
        <span class="error" v-else>{{ errores.clave }}</span>
      </div>
      <div class="campo">
        <label>¿En qué sector del barrio vives?</label>
        <select v-model="f.sector">
          <option v-for="s in SECTORES" :key="s.id" :value="s.id">{{ s.nombre }}</option>
        </select>
        <span class="ayuda">Se usa para las estadísticas por sector (pedido de la JAC).</span>
      </div>

      <div class="politica">
        <div class="fila" style="align-items: flex-start">
          <Icono nombre="escudo" :tam="22" color="#12403c" />
          <div>
            <b>Tratamiento de datos personales</b>
            <p>Tus datos se usan solo para gestionar tus reportes y enviarte avisos sobre su estado, según la Ley 1581 de 2012. Puedes consultarlos, actualizarlos o pedir que se eliminen.</p>
            <a href="#">Leer la política completa</a>
          </div>
        </div>
        <label class="check">
          <input type="checkbox" v-model="f.acepta" />
          <span>Leí y acepto la política de tratamiento de datos</span>
        </label>
      </div>

      <button class="btn btn--primario btn--bloque" :disabled="!valido">Crear mi cuenta</button>
      <p class="muted peq" style="text-align: center" v-if="!f.acepta">Debes aceptar la política para continuar.</p>
    </form>
  </div>
</template>

<style scoped>
.intro { font-size: 14px; margin: 0 0 16px; }
.politica { background: #fff; border: 1.5px solid var(--borde); border-radius: 14px; padding: 14px; margin-bottom: 16px; font-size: 13px; }
.politica svg { flex-shrink: 0; }
.politica p { margin: 4px 0 6px; color: var(--texto-2); line-height: 1.45; }
.politica a { color: var(--verde-2); font-weight: 600; }
.check { display: flex; gap: 10px; align-items: center; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--borde); font-weight: 600; }
.check input { width: 20px; height: 20px; accent-color: var(--verde); }
</style>
