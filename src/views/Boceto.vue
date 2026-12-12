<script setup>
// Boceto a mano alzada de la idea inicial (wireframe de baja fidelidad), dibujado con rough.js.
import { onMounted, ref } from 'vue'
import rough from 'roughjs'
import '@fontsource/patrick-hand'

const lienzo = ref(null)
const W = 1200, H = 800

onMounted(async () => {
  await document.fonts.load('20px "Patrick Hand"')
  const svg = lienzo.value
  const rc = rough.svg(svg)
  const lapiz = { stroke: '#2b2b2b', strokeWidth: 1.6, roughness: 1.4, bowing: 1.2 }
  const add = (n) => svg.appendChild(n)
  const txt = (x, y, t, size = 22, opts = {}) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', 'text')
    e.setAttribute('x', x); e.setAttribute('y', y)
    e.setAttribute('font-family', 'Patrick Hand'); e.setAttribute('font-size', size)
    e.setAttribute('fill', opts.color || '#2b2b2b')
    if (opts.anchor) e.setAttribute('text-anchor', opts.anchor)
    if (opts.rot) e.setAttribute('transform', `rotate(${opts.rot} ${x} ${y})`)
    e.textContent = t
    add(e)
  }
  const caja = (x, y, w, h, o = {}) => add(rc.rectangle(x, y, w, h, { ...lapiz, ...o }))
  const linea = (x1, y1, x2, y2, o = {}) => add(rc.line(x1, y1, x2, y2, { ...lapiz, ...o }))
  const circulo = (x, y, d, o = {}) => add(rc.circle(x, y, d, { ...lapiz, ...o }))
  const foto = (x, y, w, h) => { caja(x, y, w, h); linea(x, y, x + w, y + h, { strokeWidth: 1 }); linea(x + w, y, x, y + h, { strokeWidth: 1 }) }
  const renglones = (x, y, w, n, sep = 12) => { for (let i = 0; i < n; i++) linea(x, y + i * sep, x + w * (i === n - 1 ? 0.6 : 1), y + i * sep, { strokeWidth: 1.1, stroke: '#555' }) }
  const flecha = (x1, y1, x2, y2) => {
    add(rc.curve([[x1, y1], [(x1 + x2) / 2 + 10, (y1 + y2) / 2 - 18], [x2, y2]], { ...lapiz, stroke: '#1d5fa8', strokeWidth: 1.5 }))
    const a = Math.atan2(y2 - y1, x2 - x1)
    linea(x2, y2, x2 - 12 * Math.cos(a - 0.5), y2 - 12 * Math.sin(a - 0.5), { stroke: '#1d5fa8' })
    linea(x2, y2, x2 - 12 * Math.cos(a + 0.5), y2 - 12 * Math.sin(a + 0.5), { stroke: '#1d5fa8' })
  }
  const nota = (x, y, lineas) => lineas.forEach((l, i) => txt(x, y + i * 24, l, 21, { color: '#1d5fa8' }))

  // Título
  txt(W / 2, 52, 'ReportaBarrio – boceto de la idea inicial', 36, { anchor: 'middle' })
  linea(W / 2 - 290, 62, W / 2 + 290, 64, { stroke: '#c0392b', strokeWidth: 2 })

  // ---------- Teléfono 1: pantalla de inicio ----------
  const p1 = { x: 270, y: 100 }
  caja(p1.x, p1.y, 300, 600, { strokeWidth: 2.4 })
  linea(p1.x + 120, p1.y + 14, p1.x + 180, p1.y + 14, { strokeWidth: 2 })
  caja(p1.x + 12, p1.y + 30, 276, 48, { fill: '#cfd8d6', fillStyle: 'hachure', hachureGap: 7 })
  circulo(p1.x + 38, p1.y + 54, 26, { fill: '#f2c94c', fillStyle: 'solid' })
  txt(p1.x + 58, p1.y + 62, 'ReportaBarrio', 23)
  circulo(p1.x + 262, p1.y + 54, 22)
  txt(p1.x + 22, p1.y + 108, 'Hola, vecino :)', 22)
  txt(p1.x + 22, p1.y + 134, '¿Qué hay que arreglar?', 22)
  caja(p1.x + 22, p1.y + 150, 256, 52, { fill: '#f2c94c', fillStyle: 'cross-hatch', hachureGap: 9 })
  txt(p1.x + 150, p1.y + 184, '+ REPORTAR PROBLEMA', 24, { anchor: 'middle' })
  txt(p1.x + 22, p1.y + 236, 'Mis reportes', 23)
  const estados = ['recibido', 'en atención', 'resuelto ✓']
  for (let i = 0; i < 3; i++) {
    const y = p1.y + 250 + i * 78
    caja(p1.x + 22, y, 256, 66)
    foto(p1.x + 30, y + 8, 50, 50)
    renglones(p1.x + 92, y + 20, 170, 2, 13)
    caja(p1.x + 92, y + 40, 92, 20, { roughness: 1.8 })
    txt(p1.x + 138, y + 56, estados[i], 17, { anchor: 'middle' })
  }
  // Barra inferior
  linea(p1.x, p1.y + 540, p1.x + 300, p1.y + 540)
  const navs = ['inicio', 'mapa', '+', 'avisos']
  navs.forEach((n, i) => {
    const cx = p1.x + 38 + i * 75
    if (n === '+') { circulo(cx, p1.y + 560, 38, { fill: '#f2c94c', fillStyle: 'solid' }); txt(cx, p1.y + 568, '+', 28, { anchor: 'middle' }) }
    else { caja(cx - 11, p1.y + 549, 22, 18); txt(cx, p1.y + 590, n, 16, { anchor: 'middle' }) }
  })
  txt(p1.x + 150, p1.y + 630, '1. Pantalla de inicio', 25, { anchor: 'middle' })

  // ---------- Teléfono 2: nuevo reporte ----------
  const p2 = { x: 700, y: 100 }
  caja(p2.x, p2.y, 300, 600, { strokeWidth: 2.4 })
  linea(p2.x + 120, p2.y + 14, p2.x + 180, p2.y + 14, { strokeWidth: 2 })
  caja(p2.x + 12, p2.y + 30, 276, 48, { fill: '#cfd8d6', fillStyle: 'hachure', hachureGap: 7 })
  txt(p2.x + 28, p2.y + 62, '←  Nuevo reporte', 23)
  txt(p2.x + 22, p2.y + 106, 'Fotos (máx. 3)', 20)
  foto(p2.x + 22, p2.y + 114, 76, 66); foto(p2.x + 112, p2.y + 114, 76, 66)
  caja(p2.x + 202, p2.y + 114, 76, 66, { strokeLineDash: [6, 5] }); txt(p2.x + 240, p2.y + 156, '+ foto', 19, { anchor: 'middle' })
  txt(p2.x + 22, p2.y + 206, '¿Qué pasa?', 20)
  caja(p2.x + 22, p2.y + 214, 256, 56); renglones(p2.x + 32, p2.y + 234, 230, 2, 16)
  txt(p2.x + 22, p2.y + 294, 'Categoría', 20)
  const cats = ['vías', 'luz', 'parque', 'basura']
  cats.forEach((c, i) => {
    const x = p2.x + 22 + (i % 2) * 130, y = p2.y + 302 + Math.floor(i / 2) * 42
    caja(x, y, 122, 34, i === 0 ? { fill: '#9ad0b5', fillStyle: 'hachure', hachureGap: 6 } : {})
    txt(x + 61, y + 24, c, 19, { anchor: 'middle' })
  })
  txt(p2.x + 22, p2.y + 406, 'Ubicación', 20)
  caja(p2.x + 22, p2.y + 414, 256, 104, { fill: '#eeeeee', fillStyle: 'solid' })
  for (let i = 1; i < 4; i++) linea(p2.x + 22 + i * 64, p2.y + 414, p2.x + 18 + i * 64, p2.y + 518, { strokeWidth: 1, stroke: '#888' })
  linea(p2.x + 22, p2.y + 466, p2.x + 278, p2.y + 470, { strokeWidth: 1, stroke: '#888' })
  circulo(p2.x + 150, p2.y + 456, 22, { fill: '#c0392b', fillStyle: 'solid' }); linea(p2.x + 150, p2.y + 466, p2.x + 150, p2.y + 484, { strokeWidth: 2.2 })
  caja(p2.x + 22, p2.y + 534, 256, 48, { fill: '#5b8c85', fillStyle: 'cross-hatch', hachureGap: 9 })
  txt(p2.x + 150, p2.y + 566, 'ENVIAR', 26, { anchor: 'middle' })
  txt(p2.x + 150, p2.y + 630, '2. Crear un reporte', 25, { anchor: 'middle' })

  // ---------- Notas al margen ----------
  nota(40, 260, ['botón grande y', 'amarillo: lo', 'primero que se ve', '(adultos mayores)'])
  flecha(190, 300, p1.x + 18, p1.y + 176)
  nota(40, 420, ['cada reporte con', 'foto y estado', '(semáforo de', 'colores)'])
  flecha(180, 470, p1.x + 88, p1.y + 300)
  nota(40, 610, ['menú abajo,', 'reportar siempre', 'a la mano'])
  flecha(175, 640, p1.x + 140, p1.y + 562)

  nota(1030, 220, ['se comprimen', 'antes de subir', '(datos móviles)'])
  flecha(1022, 214, p2.x + 282, p2.y + 140)
  nota(1030, 370, ['4 categorías', 'de la JAC'])
  flecha(1022, 350, p2.x + 282, p2.y + 330)
  nota(1030, 490, ['GPS automático,', 'el vecino puede', 'mover el pin'])
  flecha(1022, 520, p2.x + 166, p2.y + 456)

  // Flecha entre pantallas
  add(rc.curve([[p1.x + 280, p1.y + 176], [640, 160], [p2.x + 10, p2.y + 100]], { ...lapiz, stroke: '#777', strokeLineDash: [8, 6] }))
  txt(632, 140, 'toca', 20, { color: '#777', anchor: 'middle' })
})
</script>

<template>
  <div class="papel">
    <svg ref="lienzo" :width="W" :height="H" :viewBox="`0 0 ${W} ${H}`"></svg>
  </div>
</template>

<style scoped>
.papel {
  width: 1200px; height: 800px; margin: 0 auto;
  background-color: #fffdf6;
  background-image: linear-gradient(#e3ecf5 1px, transparent 1px);
  background-size: 100% 28px;
}
</style>
