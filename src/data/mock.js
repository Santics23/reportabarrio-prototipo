// Datos de ejemplo del barrio piloto. En el producto real vienen de la API REST.

export const CATEGORIAS = [
  { id: 'vias', nombre: 'Vías', detalle: 'Huecos, andenes rotos', color: '#D9731A', icono: 'via' },
  { id: 'alumbrado', nombre: 'Alumbrado público', detalle: 'Luminarias apagadas o intermitentes', color: '#6B57C9', icono: 'luz' },
  { id: 'espacios', nombre: 'Espacios públicos', detalle: 'Parques, zonas verdes, mobiliario', color: '#2E9457', icono: 'parque' },
  { id: 'aseo', nombre: 'Aseo', detalle: 'Basura acumulada, puntos críticos', color: '#2675B5', icono: 'aseo' },
]

export const ESTADOS = [
  { id: 'recibido', nombre: 'Recibido', color: '#5B6B7A', fondo: '#EEF1F4' },
  { id: 'revision', nombre: 'En revisión', color: '#A86A00', fondo: '#FFF4D6' },
  { id: 'atencion', nombre: 'En atención', color: '#1D5FA8', fondo: '#E3EEFB' },
  { id: 'resuelto', nombre: 'Resuelto', color: '#1E7A46', fondo: '#E2F4E9' },
  { id: 'descartado', nombre: 'Falso / duplicado', color: '#A23B3B', fondo: '#FBE7E7' },
]

// Sectores del barrio piloto sobre un plano de 400 x 300.
export const SECTORES = [
  { id: 'S1', nombre: 'Sector Norte', puntos: '0,0 150,0 140,105 0,112', etiqueta: [62, 52] },
  { id: 'S2', nombre: 'Sector Parque', puntos: '150,0 280,0 272,100 140,105', etiqueta: [210, 48] },
  { id: 'S3', nombre: 'Sector Oriental', puntos: '280,0 400,0 400,118 272,100', etiqueta: [338, 52] },
  { id: 'S4', nombre: 'Sector Occidental', puntos: '0,112 140,105 132,300 0,300', etiqueta: [62, 210] },
  { id: 'S5', nombre: 'Sector Centro', puntos: '140,105 272,100 268,300 132,300', etiqueta: [203, 205] },
  { id: 'S6', nombre: 'Sector Sur', puntos: '272,100 400,118 400,300 268,300', etiqueta: [336, 212] },
]

const h = (estado, fecha, nota, responsable) => ({ estado, fecha, nota, responsable })

export const REPORTES = [
  {
    id: 'RB-0142', categoria: 'vias', estado: 'atencion', sector: 'S5', x: 196, y: 168,
    titulo: 'Hueco profundo frente a la tienda La Esquina',
    descripcion: 'Hueco de casi un metro sobre la calle 12. Cuando llueve se llena de agua y los carros lo esquivan invadiendo el andén.',
    direccion: 'Calle 12 # 9-40', fecha: '2027-07-14', fotos: 3, autor: 'Laura Pérez', apoyos: 9,
    historial: [
      h('recibido', '14/07/2027 7:42 a. m.', 'Reporte creado desde la app.', 'Laura Pérez'),
      h('revision', '14/07/2027 6:10 p. m.', 'Validado por el líder comunal. No es duplicado.', 'Marta Rincón (JAC)'),
      h('atencion', '16/07/2027 9:00 a. m.', 'Se envió oficio a la Secretaría de Obras con fotos y ubicación.', 'Marta Rincón (JAC)'),
    ],
  },
  {
    id: 'RB-0139', categoria: 'alumbrado', estado: 'resuelto', sector: 'S2', x: 214, y: 60,
    titulo: 'Tres luminarias apagadas en el parque',
    descripcion: 'Las luminarias del costado norte del parque llevan una semana apagadas y el sector queda muy oscuro.',
    direccion: 'Parque principal, costado norte', fecha: '2027-07-12', fotos: 2, autor: 'Laura Pérez', apoyos: 14,
    historial: [
      h('recibido', '12/07/2027 8:15 p. m.', 'Reporte creado desde la app.', 'Laura Pérez'),
      h('revision', '13/07/2027 7:30 a. m.', 'Validado por el líder comunal.', 'Marta Rincón (JAC)'),
      h('atencion', '13/07/2027 10:05 a. m.', 'Reportado a la empresa de alumbrado público.', 'Marta Rincón (JAC)'),
      h('resuelto', '16/07/2027 4:20 p. m.', 'La empresa cambió las tres bombillas.', 'Marta Rincón (JAC)'),
    ],
  },
  {
    id: 'RB-0137', categoria: 'aseo', estado: 'revision', sector: 'S6', x: 330, y: 236,
    titulo: 'Basura acumulada en la esquina de la cancha',
    descripcion: 'Dejan bolsas de basura fuera del horario de recolección y los perros las rompen.',
    direccion: 'Carrera 8 con calle 15', fecha: '2027-07-15', fotos: 1, autor: 'Laura Pérez', apoyos: 4,
    historial: [
      h('recibido', '15/07/2027 6:55 a. m.', 'Reporte creado desde la app.', 'Laura Pérez'),
      h('revision', '15/07/2027 12:30 p. m.', 'El líder comunal está verificando el punto.', 'Marta Rincón (JAC)'),
    ],
  },
  {
    id: 'RB-0135', categoria: 'espacios', estado: 'recibido', sector: 'S2', x: 236, y: 82,
    titulo: 'Banca rota en el parque infantil',
    descripcion: 'Una banca de concreto está partida y tiene varillas expuestas. Los niños juegan cerca.',
    direccion: 'Parque principal, zona infantil', fecha: '2027-07-16', fotos: 2, autor: 'Laura Pérez', apoyos: 2,
    historial: [h('recibido', '16/07/2027 5:12 p. m.', 'Reporte creado desde la app.', 'Laura Pérez')],
  },
  { id: 'RB-0141', categoria: 'vias', estado: 'recibido', sector: 'S5', x: 170, y: 220, titulo: 'Andén levantado por raíces', descripcion: 'Las raíces de un árbol levantaron el andén.', direccion: 'Calle 13 # 10-12', fecha: '2027-07-16', fotos: 1, autor: 'Carlos Gómez', apoyos: 3, historial: [] },
  { id: 'RB-0140', categoria: 'vias', estado: 'revision', sector: 'S5', x: 222, y: 140, titulo: 'Hueco en la entrada del colegio', descripcion: 'Hueco en la entrada principal.', direccion: 'Carrera 10 # 11-05', fecha: '2027-07-15', fotos: 2, autor: 'Diana Suárez', apoyos: 11, historial: [] },
  { id: 'RB-0138', categoria: 'alumbrado', estado: 'atencion', sector: 'S4', x: 70, y: 180, titulo: 'Luminaria intermitente', descripcion: 'Prende y apaga toda la noche.', direccion: 'Calle 14 # 6-30', fecha: '2027-07-14', fotos: 1, autor: 'José Niño', apoyos: 5, historial: [] },
  { id: 'RB-0136', categoria: 'aseo', estado: 'resuelto', sector: 'S1', x: 50, y: 40, titulo: 'Escombros en el lote', descripcion: 'Dejaron escombros de una obra.', direccion: 'Carrera 5 # 9-02', fecha: '2027-07-13', fotos: 2, autor: 'Ana Martínez', apoyos: 6, historial: [] },
  { id: 'RB-0134', categoria: 'vias', estado: 'atencion', sector: 'S5', x: 236, y: 250, titulo: 'Tapa de alcantarilla hundida', descripcion: 'La tapa está hundida 10 cm.', direccion: 'Calle 15 # 11-20', fecha: '2027-07-13', fotos: 1, autor: 'Pedro Cely', apoyos: 8, historial: [] },
  { id: 'RB-0133', categoria: 'espacios', estado: 'resuelto', sector: 'S3', x: 340, y: 60, titulo: 'Zona verde sin podar', descripcion: 'El pasto está muy alto.', direccion: 'Carrera 12 # 8-15', fecha: '2027-07-12', fotos: 1, autor: 'Luz Barrera', apoyos: 2, historial: [] },
  { id: 'RB-0132', categoria: 'aseo', estado: 'descartado', sector: 'S6', x: 300, y: 200, titulo: 'Basura en la esquina (repetido)', descripcion: 'Mismo punto que RB-0137.', direccion: 'Carrera 8 con calle 15', fecha: '2027-07-15', fotos: 1, autor: 'Usuario 0571', apoyos: 0, historial: [] },
  { id: 'RB-0131', categoria: 'vias', estado: 'recibido', sector: 'S5', x: 180, y: 120, titulo: 'Grieta grande en la vía', descripcion: 'Grieta que crece cada semana.', direccion: 'Calle 11 # 9-80', fecha: '2027-07-16', fotos: 2, autor: 'Sofía Mora', apoyos: 1, historial: [] },
  { id: 'RB-0130', categoria: 'alumbrado', estado: 'recibido', sector: 'S6', x: 352, y: 150, titulo: 'Poste sin bombilla', descripcion: 'El poste no tiene bombilla.', direccion: 'Calle 12 # 13-10', fecha: '2027-07-16', fotos: 1, autor: 'Jorge Ávila', apoyos: 2, historial: [] },
  { id: 'RB-0129', categoria: 'vias', estado: 'revision', sector: 'S4', x: 96, y: 250, titulo: 'Bache en la curva', descripcion: 'Bache peligroso para motos.', direccion: 'Carrera 6 # 15-40', fecha: '2027-07-14', fotos: 1, autor: 'Hernán Díaz', apoyos: 4, historial: [] },
]

export const NOTIFICACIONES = [
  { id: 1, reporte: 'RB-0142', estado: 'atencion', texto: 'Tu reporte "Hueco profundo frente a la tienda La Esquina" pasó a En atención. Se envió a la Secretaría de Obras.', hace: 'Hace 2 horas', nueva: true },
  { id: 2, reporte: 'RB-0139', estado: 'resuelto', texto: '¡Buenas noticias! Las luminarias del parque ya fueron reparadas. Tu reporte quedó como Resuelto.', hace: 'Ayer', nueva: true },
  { id: 3, reporte: 'RB-0137', estado: 'revision', texto: 'El líder comunal está revisando tu reporte de basura acumulada.', hace: 'Hace 2 días', nueva: false },
  { id: 4, reporte: 'RB-0142', estado: 'revision', texto: 'Tu reporte del hueco en la calle 12 fue validado por la junta de acción comunal.', hace: 'Hace 3 días', nueva: false },
]

// Estadísticas del panel (meses de prueba del piloto).
export const POR_MES = [
  { mes: 'Mar', vias: 0, alumbrado: 0, espacios: 0, aseo: 0 },
  { mes: 'Abr', vias: 0, alumbrado: 0, espacios: 0, aseo: 0 },
  { mes: 'May', vias: 0, alumbrado: 0, espacios: 0, aseo: 0 },
  { mes: 'Jun', vias: 6, alumbrado: 3, espacios: 2, aseo: 4 },
  { mes: 'Jul', vias: 21, alumbrado: 9, espacios: 6, aseo: 11 },
]

export const DIAS_SOLUCION = [
  { categoria: 'vias', dias: 9.4 },
  { categoria: 'alumbrado', dias: 3.2 },
  { categoria: 'espacios', dias: 6.8 },
  { categoria: 'aseo', dias: 2.6 },
]
