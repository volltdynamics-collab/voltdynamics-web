/*
  Catálogo de VoltDynamics.
  Para agregar o editar un producto, solo modifica esta lista.
  - group:  categoría (ver GROUPS abajo)
  - specs:  datos cortos que aparecen como etiquetas
  - stock:  texto libre (ej. "1 disponible", "Disponible")
  - price:  déjalo vacío para mostrar "Consultar"; ejemplo: "S/ 120"
  - img:    (opcional) ruta de una foto, ej. "img/pack-14s3p.jpg"
*/

const GROUPS = {
  packs:         { label: 'Baterías y packs',      icon: 'i-battery' },
  celdas:        { label: 'Celdas y materiales',   icon: 'i-cell' },
  proteccion:    { label: 'BMS y protección',      icon: 'i-shield' },
  energia:       { label: 'Cargadores y energía',  icon: 'i-plug' },
  convertidores: { label: 'Convertidores DC-DC',   icon: 'i-chip' },
  conectores:    { label: 'Conectores y cables',   icon: 'i-cable' },
  mecatronica:   { label: 'Mecatrónica y fijación', icon: 'i-gear' },
  herramientas:  { label: 'Herramientas y otros',  icon: 'i-tool' }
};

const PRODUCTS = [
  /* ---------- Baterías y packs ---------- */
  {
    name: 'Pack 14S3P · 9,6 Ah con BMS',
    group: 'packs', featured: true,
    img: 'img/1795834017405_image.png',
    desc: 'Pack de alta tensión con BMS de 20 A, fusible de 15 A, jack hembra para carga y XT60 hembra para descarga. Se entrega con su cargador.',
    specs: ['14S3P', '9,6 Ah', 'BMS 20 A', 'Fusible 15 A', 'Carga hasta 58,8 V'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Pack 2S1P · 8,4 V · 3,2 Ah',
    group: 'packs',
    img: 'img/1795834540034_image.png',
    desc: 'Dos celdas en serie. Carga por USB-C y descarga por conector jack.',
    specs: ['2S1P', '8,4 V a plena carga', '3,2 Ah', 'Carga USB-C'],
    stock: '2 disponibles', price: ''
  },
  {
    name: 'Pack 3S1P · 12,6 V · 3,2 Ah',
    group: 'packs',
    desc: 'Tres celdas en serie. Carga por conector jack y descarga por XT60 hembra.',
    specs: ['3S1P', '12,6 V a plena carga', '3,2 Ah', 'Descarga XT60'],
    stock: '2 disponibles', price: ''
  },

  /* ---------- Celdas y materiales ---------- */
  {
    name: 'Celda EVE 18650 · 3,2 Ah',
    group: 'celdas',
    desc: 'Celda recargable de ion-litio formato 18650 de la marca EVE.',
    specs: ['18650', '3,2 Ah', 'EVE', 'Li-ion'],
    stock: '93 disponibles', price: ''
  },
  {
    name: 'Cinta de níquel 0,1 × 8 mm',
    group: 'celdas',
    desc: 'Tira de níquel para soldadura por puntos en packs de baterías.',
    specs: ['0,1 × 8 mm', 'Por metro'],
    stock: '8 m', price: ''
  },
  {
    name: 'Cinta de níquel 0,1 × 3 mm',
    group: 'celdas',
    desc: 'Tira de níquel para soldadura por puntos en packs de baterías.',
    specs: ['0,1 × 3 mm', 'Por metro'],
    stock: '10 m', price: ''
  },
  {
    name: 'Funda termorretráctil PVC · 70 mm',
    group: 'celdas',
    desc: 'Manguito aislante termorretráctil para packs de baterías 18650.',
    specs: ['Ø interno 70 mm', 'PVC', 'Por metro'],
    stock: '1 m', price: ''
  },
  {
    name: 'Funda termorretráctil PVC · 80 mm',
    group: 'celdas',
    desc: 'Manguito aislante termorretráctil para packs de baterías 18650.',
    specs: ['Ø interno 80 mm', 'PVC', 'Por metro'],
    stock: '1 m', price: ''
  },
  {
    name: 'Aislantes de papel para celdas',
    group: 'celdas',
    desc: 'Arandelas de papel aislante para los terminales de celdas 18650, 21700 y 32650.',
    specs: ['18650 / 21700 / 32650', 'Bolsa de 100'],
    stock: '100 unidades', price: ''
  },
  {
    name: 'Espaciador plástico para celda 18650',
    group: 'celdas',
    desc: 'Separador de 1P para ordenar y fijar celdas cilíndricas 18650 en el pack.',
    specs: ['18650', '1P'],
    stock: '90 unidades', price: ''
  },

  /* ---------- BMS y protección ---------- */
  {
    name: 'BMS 3S · 10 A',
    group: 'proteccion',
    desc: 'Sistema de gestión y protección para baterías de tres celdas en serie.',
    specs: ['3S', '10 A'],
    stock: '2 disponibles', price: ''
  },
  {
    name: 'BMS 2S · 13 A',
    group: 'proteccion',
    desc: 'Sistema de gestión y protección para baterías de dos celdas en serie.',
    specs: ['2S', '13 A'],
    stock: '2 disponibles', price: ''
  },
  {
    name: 'BMS 1S · 5 A',
    group: 'proteccion',
    desc: 'Sistema de gestión y protección para una sola celda de litio.',
    specs: ['1S', '5 A'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Fusible térmico RY · 15 A',
    group: 'proteccion',
    desc: 'Dispositivo de protección térmica para circuitos eléctricos.',
    specs: ['15 A', '250 V'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Portafusible de panel · 5 × 20 mm',
    group: 'proteccion',
    desc: 'Soporte de panel para fusibles cilíndricos de 5 × 20 mm.',
    specs: ['5 × 20 mm', 'Montaje en panel'],
    stock: '2 disponibles', price: ''
  },

  /* ---------- Cargadores y energía ---------- */
  {
    name: 'Cargador 52 V · 5 A',
    group: 'energia',
    desc: 'Cargador con salida de 58,8 V y 5 A, con conector jack. Para packs de 14 celdas en serie.',
    specs: ['Salida 58,8 V', '5 A', 'Conector jack'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Cargador 36 V · 2 A',
    group: 'energia',
    desc: 'Cargador con salida de 42 V y 2 A, con conector jack. Para packs de 10 celdas en serie.',
    specs: ['Salida 42 V', '2 A', 'Conector jack'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Fuente de alimentación 12 V · 10 A',
    group: 'energia',
    desc: 'Fuente de corriente continua de 12 V y 10 A (120 W).',
    specs: ['12 V', '10 A', '120 W'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Adaptador AC-DC 6 V · 2 A',
    group: 'energia',
    desc: 'Adaptador de corriente alterna a continua con salida de 6 V y 2 A.',
    specs: ['6 V', '2 A'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Módulo de carga HW-373 · USB-C',
    group: 'energia',
    desc: 'Placa de carga de baterías de litio con entrada USB tipo C.',
    specs: ['Entrada USB-C'],
    stock: '5 disponibles', price: ''
  },
  {
    name: 'Módulo de carga LX-LISC-V2 · 2S USB-C',
    group: 'energia',
    desc: 'Placa de carga para dos celdas de litio en serie. No incluye BMS.',
    specs: ['2S', 'Entrada USB-C', 'Sin BMS'],
    stock: '3 disponibles', price: ''
  },

  /* ---------- Convertidores DC-DC ---------- */
  {
    name: 'Convertidor reductor solar · 20 A',
    group: 'convertidores',
    desc: 'Módulo CC-CC ajustable con función CC/CV. Entrada de 48, 60 o 72 V y salidas de 36, 24, 19 o 12 V.',
    specs: ['Entrada 48/60/72 V', 'Salida 36/24/19/12 V', '20 A'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Convertidor DC-DC · 240 W · 10 A',
    group: 'convertidores',
    desc: 'Convertidor reductor de 48–60 V a 24 V, hasta 10 A.',
    specs: ['Entrada 48–60 V', 'Salida 24 V', '10 A'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Convertidor DC-DC ajustable · 200 W · 15 A',
    group: 'convertidores',
    desc: 'Módulo reductor con entrada de 8–60 V y salida ajustable de 1–36 V.',
    specs: ['Entrada 8–60 V', 'Salida 1–36 V', '15 A'],
    stock: '2 disponibles', price: ''
  },
  {
    name: 'Convertidor DC-DC LM2596',
    group: 'convertidores',
    desc: 'Módulo regulador de tensión continua ajustable basado en el LM2596.',
    specs: ['Ajustable', 'LM2596'],
    stock: '3 disponibles', price: ''
  },

  /* ---------- Conectores y cables ---------- */
  {
    name: 'Conectores XT60 · macho y hembra',
    group: 'conectores',
    desc: 'Juego de conectores para baterías LiPo y sistemas de corriente continua.',
    specs: ['XT60', 'Par macho + hembra'],
    stock: '1 par', price: ''
  },
  {
    name: 'Conector jack DC macho · 5,5 × 2,1 mm',
    group: 'conectores',
    desc: 'Conector de alimentación de corriente continua.',
    specs: ['5,5 × 2,1 mm', 'Macho'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Adaptador jack DC macho · 5,5 × 2,1 mm',
    group: 'conectores',
    desc: 'Adaptador para alimentar cámaras CCTV y tiras LED.',
    specs: ['5,5 × 2,1 mm', 'CCTV / LED'],
    stock: '2 disponibles', price: ''
  },
  {
    name: 'Adaptador jack DC tipo Y',
    group: 'conectores',
    desc: 'Distribuidor macho y hembra para conexiones de CCTV y tiras LED.',
    specs: ['5,5 × 2,1 mm', 'Tipo Y'],
    stock: '3 disponibles', price: ''
  },
  {
    name: 'Cable adaptador jack 5,5 × 2,5 mm a 3/4 pines',
    group: 'conectores',
    desc: 'Cable de alimentación de 20 cm, compatible con SATO TG-5011-19V-ES.',
    specs: ['5,5 × 2,5 mm', '20 cm'],
    stock: '2 disponibles', price: ''
  },

  /* ---------- Mecatrónica y fijación ---------- */
  {
    name: 'Servomotor Tower Pro MG996R',
    group: 'mecatronica',
    desc: 'Servomotor de alto torque con engranajes metálicos.',
    specs: ['11 kg·cm', 'Engranajes metálicos'],
    stock: '3 disponibles', price: ''
  },
  {
    name: 'Servomotor digital FeeTech FT90M',
    group: 'mecatronica',
    desc: 'Servomotor digital de doble eje.',
    specs: ['6 V', '2,3 kg·cm', 'Digital'],
    stock: '8 disponibles', price: ''
  },
  {
    name: 'Encoder magnético doble Hall · motor 775',
    group: 'mecatronica',
    desc: 'Sensor magnético para medir velocidad y sentido de giro de motores DC 775.',
    specs: ['Doble Hall', 'Motor 775'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Rodamiento MR105ZZ · 5 × 10 × 4 mm',
    group: 'mecatronica',
    desc: 'Rodamiento miniatura de bolas con doble blindaje metálico.',
    specs: ['5 × 10 × 4 mm', 'ZZ'],
    stock: '10 disponibles', price: ''
  },
  {
    name: 'Imán circular · 5 × 1,5 mm',
    group: 'mecatronica',
    desc: 'Imán permanente circular de 5 mm de diámetro y 1,5 mm de espesor.',
    specs: ['Ø 5 mm', '1,5 mm de espesor'],
    stock: '84 unidades', price: ''
  },
  {
    name: 'Tornillos Allen DIN 912 · M2',
    group: 'mecatronica',
    desc: 'Cabeza cilíndrica con hexágono interior, acero inoxidable 304 con acabado negro.',
    specs: ['M2', 'Largos: 4, 5, 6, 8, 10, 12, 14, 16 y 20 mm', 'Inox 304'],
    stock: 'Disponible', price: ''
  },
  {
    name: 'Insertos roscados de latón · M2',
    group: 'mecatronica',
    desc: 'Insertos para fijación en piezas plásticas e impresiones 3D. Bolsas de 50 unidades.',
    specs: ['M2', 'Ø 4,2 mm: largos 3, 4, 5, 6 y 8 mm', 'Ø 3,5 mm: largos 3, 4, 5 y 6 mm'],
    stock: 'Disponible', price: ''
  },

  /* ---------- Herramientas y otros ---------- */
  {
    name: 'Probador de capacidad de baterías 18650',
    group: 'herramientas',
    desc: 'Módulo USB-C para medir capacidad (mAh y mWh) y resistencia interna de celdas de litio.',
    specs: ['mAh / mWh', 'Resistencia interna', 'USB-C'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Pistola de aire caliente mini · 300 W',
    group: 'herramientas',
    desc: 'Herramienta eléctrica para termorretracción y trabajos de electrónica.',
    specs: ['300 W'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Pantalla LCD de 7 pulgadas',
    group: 'herramientas',
    desc: 'Pantalla LCD para proyectos electrónicos y sistemas multimedia.',
    specs: ['7"'],
    stock: '1 disponible', price: ''
  },
  {
    name: 'Tira LED protegida',
    group: 'herramientas',
    desc: 'Tira flexible de iluminación LED con recubrimiento protector.',
    specs: ['Por metro'],
    stock: '1 m', price: ''
  }
];
