import { reactive } from 'vue'
import { REPORTES, NOTIFICACIONES, CATEGORIAS, ESTADOS, SECTORES } from './data/mock'

// Estado global sencillo (sin backend). Solo simula el comportamiento.
export const estado = reactive({
  usuario: null,
  usuarios: {
    ciudadano: { nombre: 'Laura Pérez', correo: 'laura.perez@correo.com', rol: 'ciudadano', sector: 'S5' },
    gestor: { nombre: 'Marta Rincón', correo: 'marta.rincon@jac.org', rol: 'gestor', cargo: 'Líder comunal · JAC' },
  },
  reportes: REPORTES.map((r) => ({ ...r })),
  notificaciones: NOTIFICACIONES.map((n) => ({ ...n })),
})

export const categoria = (id) => CATEGORIAS.find((c) => c.id === id)
export const estadoInfo = (id) => ESTADOS.find((e) => e.id === id)
export const sector = (id) => SECTORES.find((s) => s.id === id)

export const misReportes = () =>
  estado.reportes.filter((r) => r.autor === estado.usuarios.ciudadano.nombre)

export function crearReporte(datos) {
  const numero = 143 + estado.reportes.filter((r) => r.id > 'RB-0142').length
  const nuevo = {
    id: `RB-0${numero}`,
    estado: 'recibido',
    fecha: '2027-07-17',
    autor: estado.usuarios.ciudadano.nombre,
    apoyos: 0,
    historial: [{ estado: 'recibido', fecha: 'Ahora', nota: 'Reporte creado desde la app.', responsable: estado.usuarios.ciudadano.nombre }],
    ...datos,
  }
  estado.reportes.unshift(nuevo)
  return nuevo
}

export function cambiarEstado(id, nuevoEstado, nota) {
  const r = estado.reportes.find((x) => x.id === id)
  if (!r) return
  r.estado = nuevoEstado
  r.historial = [...(r.historial || []), { estado: nuevoEstado, fecha: 'Ahora', nota: nota || 'Cambio de estado desde el panel.', responsable: 'Marta Rincón (JAC)' }]
}

export function formatoFecha(iso) {
  const [a, m, d] = iso.split('-')
  const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
  return `${Number(d)} ${meses[Number(m) - 1]} ${a}`
}
