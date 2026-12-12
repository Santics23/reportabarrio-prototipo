<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Logo from '../../components/Logo.vue'
import Icono from '../../components/Icono.vue'
import { estado } from '../../store'

const router = useRouter()
const correo = ref('laura.perez@correo.com')
const clave = ref('••••••••••')
const error = ref('')

// HU-02 / HU-04: inicio de sesión y redirección según el rol (simulado).
function entrar() {
  if (!correo.value.includes('@') || clave.value.length < 8) {
    error.value = 'Revisa tu correo y tu contraseña.'
    return
  }
  const gestor = correo.value.endsWith('@jac.org')
  estado.usuario = gestor ? estado.usuarios.gestor : estado.usuarios.ciudadano
  router.push(gestor ? '/panel' : '/app')
}
</script>

<template>
  <div class="movil login">
    <div class="cabeza">
      <div class="mapa-fondo"></div>
      <Logo :tam="40" claro />
      <p class="lema">Tu barrio mejora cuando<br />lo reportas.</p>
    </div>

    <form class="tarjeta formulario" @submit.prevent="entrar">
      <h2>Iniciar sesión</h2>
      <div class="campo">
        <label for="correo">Correo electrónico</label>
        <input id="correo" v-model="correo" type="email" autocomplete="email" />
      </div>
      <div class="campo">
        <label for="clave">Contraseña</label>
        <input id="clave" v-model="clave" type="password" autocomplete="current-password" />
        <span class="error" v-if="error">{{ error }}</span>
      </div>
      <a class="olvido" href="#">¿Olvidaste tu contraseña?</a>
      <button class="btn btn--primario btn--bloque" type="submit">Entrar</button>
      <p class="registro">¿No tienes cuenta? <RouterLink to="/registro">Regístrate</RouterLink></p>
    </form>

    <div class="instalar">
      <Icono nombre="instalar" :tam="26" color="#12403c" />
      <div>
        <b>Instala ReportaBarrio</b>
        <span>Ábrela desde tu pantalla de inicio, sin tiendas.</span>
      </div>
      <button class="btn btn--acento btn--peq" type="button">Instalar</button>
    </div>
  </div>
</template>

<style scoped>
.login { background: var(--fondo); }
.cabeza {
  background: var(--verde); color: #fff; padding: 46px 24px 74px; position: relative; overflow: hidden;
}
.mapa-fondo {
  position: absolute; inset: 0; opacity: 0.13;
  background-image: linear-gradient(#fff 2px, transparent 2px), linear-gradient(90deg, #fff 2px, transparent 2px);
  background-size: 46px 38px; transform: rotate(-8deg) scale(1.3);
}
.lema { position: relative; font-size: 24px; line-height: 1.25; font-weight: 700; margin: 22px 0 0; letter-spacing: -0.01em; }
.formulario { margin: -46px 16px 0; position: relative; padding: 22px 18px; }
.formulario h2 { margin: 0 0 16px; font-size: 19px; }
.olvido { display: block; text-align: right; font-size: 13px; color: var(--verde-2); font-weight: 600; margin: -4px 0 16px; }
.registro { text-align: center; font-size: 14px; color: var(--texto-2); margin: 16px 0 0; }
.registro a { color: var(--verde); font-weight: 700; }
.instalar {
  margin: 18px 16px; background: var(--ambar-claro); border: 1px solid #f3dd8f; border-radius: 14px; padding: 12px 14px;
  display: flex; align-items: center; gap: 12px; font-size: 13px;
}
.instalar div { flex: 1; display: flex; flex-direction: column; }
.instalar span { color: #6b5a1c; font-size: 12px; }
</style>
