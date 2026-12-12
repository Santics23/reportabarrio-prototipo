import { createRouter, createWebHashHistory } from 'vue-router'
import { estado } from './store'

import Login from './views/ciudadano/Login.vue'
import Registro from './views/ciudadano/Registro.vue'
import Inicio from './views/ciudadano/Inicio.vue'
import NuevoReporte from './views/ciudadano/NuevoReporte.vue'
import DetalleReporte from './views/ciudadano/DetalleReporte.vue'
import Notificaciones from './views/ciudadano/Notificaciones.vue'
import MapaCiudadano from './views/ciudadano/MapaCiudadano.vue'
import PanelLayout from './views/gestor/PanelLayout.vue'
import Bandeja from './views/gestor/Bandeja.vue'
import MapaCalor from './views/gestor/MapaCalor.vue'
import Estadisticas from './views/gestor/Estadisticas.vue'
import Boceto from './views/Boceto.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/registro', component: Registro },
  { path: '/app', component: Inicio, meta: { rol: 'ciudadano' } },
  { path: '/app/nuevo', component: NuevoReporte, meta: { rol: 'ciudadano' } },
  { path: '/app/reporte/:id', component: DetalleReporte, meta: { rol: 'ciudadano' } },
  { path: '/app/notificaciones', component: Notificaciones, meta: { rol: 'ciudadano' } },
  { path: '/app/mapa', component: MapaCiudadano, meta: { rol: 'ciudadano' } },
  {
    path: '/panel',
    component: PanelLayout,
    meta: { rol: 'gestor' },
    children: [
      { path: '', redirect: '/panel/bandeja' },
      { path: 'bandeja', component: Bandeja },
      { path: 'mapa', component: MapaCalor },
      { path: 'estadisticas', component: Estadisticas },
    ],
  },
  { path: '/boceto', component: Boceto },
]

const router = createRouter({ history: createWebHashHistory(), routes })

// Control de acceso por rol (HU-04): solo simulado en el prototipo.
router.beforeEach((to) => {
  const rol = to.matched.find((r) => r.meta.rol)?.meta.rol
  if (!rol) return true
  if (!estado.usuario) {
    // Para revisar pantallas sueltas se entra con un usuario de ejemplo.
    estado.usuario = rol === 'gestor' ? estado.usuarios.gestor : estado.usuarios.ciudadano
  }
  if (rol === 'gestor' && estado.usuario.rol !== 'gestor') return '/app'
  return true
})

export default router
