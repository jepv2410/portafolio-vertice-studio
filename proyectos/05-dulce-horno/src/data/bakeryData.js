export const ORDER_STATUSES = [
  {
    id: 'recibido',
    label: 'Recibido',
    shortDesc: 'Pedido confirmado y agendado en cocina.',
    workshopTip: 'Verificar ingredientes y fecha de horneado.',
  },
  {
    id: 'horneado',
    label: 'En horneado',
    shortDesc: 'Bizcochos artesanales en horno de piedra.',
    workshopTip: 'Control de temperatura y enfriado en rejilla.',
  },
  {
    id: 'decoracion',
    label: 'Decoración',
    shortDesc: 'Relleno, alisado, flores y detalles finales.',
    workshopTip: 'Aplicar cobertura, extras y tarjeta manuscrita.',
  },
  {
    id: 'listo',
    label: 'Listo para entrega',
    shortDesc: 'Empacado en caja fría, listo para retiro o envío.',
    workshopTip: 'Notificar al cliente en su franja horaria.',
  },
];

export function normalizeStatusId(statusOrId) {
  if (!statusOrId) return 'recibido';
  const raw = String(statusOrId).trim().toLowerCase();
  const found = ORDER_STATUSES.find(
    (s) => s.id === raw || s.label.toLowerCase() === raw
  );
  return found ? found.id : 'recibido';
}

export function statusToLabel(statusOrId) {
  const id = normalizeStatusId(statusOrId);
  return ORDER_STATUSES.find((s) => s.id === id)?.label || 'Recibido';
}

export const READY_TODAY_CAKES = [
  {
    id: 'ready-red-velvet',
    name: 'Red Velvet & Mascarpone',
    subtitle: 'Cacao suave, terciopelo rojo y frosting de queso crema batido',
    servings: '10–12 porciones',
    price: 36900,
    initialStock: 2,
    tag: 'Favorita de la casa',
    readyTime: 'Lista desde las 11:00',
    artVariant: 'red-velvet',
    specs: {
      sizeLabel: '12 personas (20 cm)',
      spongeLabel: 'Red Velvet',
      fillingLabel: 'Queso Crema Mascarpone',
      frostingLabel: 'Cream Cheese Suave',
      extrasLabels: ['Frutas frescas'],
    },
  },
  {
    id: 'ready-maracuya',
    name: 'Tres Leches de Maracuyá',
    subtitle: 'Bizcocho esponjoso embebido con glaseado cítrico y merengue dorado',
    servings: '8–10 porciones',
    price: 32500,
    initialStock: 3,
    tag: 'Recién salida',
    readyTime: 'Lista ahora',
    artVariant: 'maracuya',
    specs: {
      sizeLabel: '10 personas (18 cm)',
      spongeLabel: 'Vainilla de Madagascar',
      fillingLabel: 'Curd de Maracuyá',
      frostingLabel: 'Merengue Suizo Tostado',
      extrasLabels: ['Flores comestibles'],
    },
  },
  {
    id: 'ready-cacao',
    name: 'Selva Negra Cacao 70%',
    subtitle: 'Chocolate belga intenso, compota de cerezas y crema chantilly',
    servings: '12 porciones',
    price: 39500,
    initialStock: 1,
    tag: 'Última unidad',
    readyTime: 'Lista ahora',
    artVariant: 'chocolate',
    specs: {
      sizeLabel: '12 personas (20 cm)',
      spongeLabel: 'Chocolate Belga 70%',
      fillingLabel: 'Ganache & Cerezas',
      frostingLabel: 'Ganache Chocolate Oscuro',
      extrasLabels: ['Frutas frescas'],
    },
  },
  {
    id: 'ready-limon',
    name: 'Limón Amalfi & Amapolas',
    subtitle: 'Miga húmeda de limón natural, curd artesanal y macarons cítricos',
    servings: '6–8 porciones',
    price: 27900,
    initialStock: 4,
    tag: 'Fresca y ligera',
    readyTime: 'Lista desde las 12:00',
    artVariant: 'limon',
    specs: {
      sizeLabel: '6–8 personas (15 cm)',
      spongeLabel: 'Limón Artesanal',
      fillingLabel: 'Curd de Limón',
      frostingLabel: 'Buttercream Vainilla',
      extrasLabels: ['Macarons artesanales'],
    },
  },
  {
    id: 'ready-frutilla',
    name: 'Naked Cake Frutos del Bosque',
    subtitle: 'Capas semi-desnudas de vainilla, dulce de leche y berries orgánicos',
    servings: '12 porciones',
    price: 35900,
    initialStock: 2,
    tag: 'Artesanal',
    readyTime: 'Lista ahora',
    artVariant: 'naked-berries',
    specs: {
      sizeLabel: '12 personas (20 cm)',
      spongeLabel: 'Vainilla de Madagascar',
      fillingLabel: 'Crema de Frutilla',
      frostingLabel: 'Naked Rústica',
      extrasLabels: ['Frutas frescas', 'Flores comestibles'],
    },
  },
];

export const SIZE_OPTIONS = [
  {
    id: '6',
    label: '6 personas',
    dimensions: '15 cm · 1 piso clásico',
    tiers: 1,
    basePrice: 24900,
    description: 'Ideal para celebraciones íntimas o sobremesas.',
  },
  {
    id: '12',
    label: '12 personas',
    dimensions: '20 cm · 1 piso alto',
    tiers: 1,
    tall: true,
    basePrice: 36900,
    description: 'Nuestro formato estrella para cumpleaños y reuniones.',
  },
  {
    id: '20',
    label: '20 personas',
    dimensions: '20 + 15 cm · 2 pisos',
    tiers: 2,
    basePrice: 58900,
    description: 'Presencia protagonista de dos pisos para eventos especiales.',
  },
];

export const SPONGE_OPTIONS = [
  {
    id: 'vainilla',
    label: 'Vainilla',
    detail: 'Vaina de Madagascar y mantequilla de campo',
    price: 0,
    color: '#F3DFB8',
    crumbColor: '#D9B982',
  },
  {
    id: 'chocolate',
    label: 'Chocolate',
    detail: 'Cacao belga 70% húmedo y profundo',
    price: 2500,
    color: '#5A342B',
    crumbColor: '#3E211B',
  },
  {
    id: 'red-velvet',
    label: 'Red Velvet',
    detail: 'Terciopelo rojo con nota sutil de cacao',
    price: 3500,
    color: '#A5383E',
    crumbColor: '#7F2328',
  },
  {
    id: 'limon',
    label: 'Limón',
    detail: 'Ralladura de limón fresco y semillas de amapola',
    price: 2000,
    color: '#F6E6A4',
    crumbColor: '#D4B85A',
  },
];

export const FILLING_OPTIONS = [
  {
    id: 'frutilla',
    label: 'Crema de Frutilla',
    detail: 'Compota casera con crema fresca batida',
    price: 0,
    color: '#E7969B',
  },
  {
    id: 'dulce-leche',
    label: 'Dulce de Leche Artesanal',
    detail: 'Cocción lenta con pizca de sal de mar',
    price: 1500,
    color: '#C68348',
  },
  {
    id: 'ganache',
    label: 'Ganache Semi-amargo',
    detail: 'Emulsión sedosa de chocolate 62%',
    price: 3000,
    color: '#4B2A23',
  },
  {
    id: 'mascarpone',
    label: 'Queso Crema Mascarpone',
    detail: 'Suave, aireado y ligeramente ácido',
    price: 3500,
    color: '#FAF3E7',
  },
  {
    id: 'curd-limon',
    label: 'Curd de Limón',
    detail: 'Crema cítrica aterciopelada',
    price: 2000,
    color: '#F4D36B',
  },
];

export const FROSTING_OPTIONS = [
  {
    id: 'buttercream',
    label: 'Buttercream Vainilla',
    detail: 'Acabado liso sedoso tono crema tibio',
    price: 0,
    bodyColor: '#FFF8EE',
    shadeColor: '#EFE1CF',
    dripColor: '#EBD7C0',
    isNaked: false,
  },
  {
    id: 'terracotta-rose',
    label: 'Buttercream Rosa Terracota',
    detail: 'Tono rubor artesanal con textura espátula',
    price: 2000,
    bodyColor: '#EAB5AA',
    shadeColor: '#D79588',
    dripColor: '#C96A5B',
    isNaked: false,
  },
  {
    id: 'ganache-oscuro',
    label: 'Ganache Chocolate',
    detail: 'Brillo espejo oscuro con goteo artesanal',
    price: 3500,
    bodyColor: '#5B372F',
    shadeColor: '#442620',
    dripColor: '#361C17',
    isNaked: false,
  },
  {
    id: 'merengue',
    label: 'Merengue Suizo Tostado',
    detail: 'Picos suaves sopleteados al instante',
    price: 2500,
    bodyColor: '#FFFDF8',
    shadeColor: '#EBD9BC',
    dripColor: '#D9AE73',
    isNaked: false,
  },
  {
    id: 'naked',
    label: 'Naked Rústica',
    detail: 'Semi-desnuda dejando ver bizcocho y relleno',
    price: 1500,
    bodyColor: '#FBF5EC',
    shadeColor: '#E9DBC8',
    dripColor: null,
    isNaked: true,
  },
];

export const EXTRAS_OPTIONS = [
  {
    id: 'topper',
    label: 'Topper personalizado',
    detail: 'Caligrafía dorada en acrílico reciclable',
    price: 4500,
  },
  {
    id: 'frutas',
    label: 'Frutas frescas',
    detail: 'Frutillas, arándanos, frambuesas y menta',
    price: 5500,
  },
  {
    id: 'macarons',
    label: 'Macarons artesanales',
    detail: '4 macarons de almendra en tonos pastel',
    price: 6200,
  },
  {
    id: 'flores',
    label: 'Flores comestibles',
    detail: 'Pétalos orgánicos y brotes de estación',
    price: 4800,
  },
];

export const DELIVERY_SLOTS = [
  { id: 'manana', label: 'Mañana · 10:00 – 12:30' },
  { id: 'mediodia', label: 'Mediodía · 13:00 – 16:00' },
  { id: 'tarde', label: 'Tarde · 16:30 – 19:30' },
];

export const PAYMENT_METHODS = [
  { id: 'transferencia', label: 'Transferencia bancaria', note: 'Envío de comprobante instantáneo' },
  { id: 'tarjeta', label: 'Tarjeta débito / crédito', note: 'Hasta 3 cuotas sin interés' },
  { id: 'link-pago', label: 'Pago digital / QR', note: 'Confirmación automática' },
];

export function formatCLP(amount) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getTomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayISO() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createSeedOrders() {
  const today = getTodayISO();
  const tomorrow = getTomorrowISO();

  return [
    {
      code: 'DH-7391',
      status: 'horneado',
      createdAt: 'Hoy · 08:40',
      orderType: 'custom',
      title: 'Torta a la medida · 12 personas',
      customerName: 'Camila Valdés',
      phone: '+56 9 8421 3390',
      email: 'camila.valdes@ejemplo.cl',
      deliveryMode: 'despacho',
      address: 'Av. Italia 1420, Depto 402, Providencia',
      deliveryDate: tomorrow,
      deliverySlot: 'Mañana · 10:00 – 12:30',
      dedication: 'Feliz cumpleaños mamá, te amamos infinito',
      paymentPlan: '50',
      paymentMethod: 'Transferencia bancaria',
      totalPrice: 54700,
      paidAmount: 27350,
      specs: {
        sizeId: '12',
        sizeLabel: '12 personas',
        spongeId: 'red-velvet',
        spongeLabel: 'Red Velvet',
        fillingId: 'mascarpone',
        fillingLabel: 'Queso Crema Mascarpone',
        frostingId: 'buttercream',
        frostingLabel: 'Buttercream Vainilla',
        extrasIds: ['frutas', 'flores'],
        extrasLabels: ['Frutas frescas', 'Flores comestibles'],
      },
    },
    {
      code: 'DH-7408',
      status: 'decoracion',
      createdAt: 'Hoy · 09:15',
      orderType: 'custom',
      title: 'Torta a la medida · 20 personas',
      customerName: 'Matías Rojas',
      phone: '+56 9 7710 5822',
      email: 'matias.rojas@ejemplo.cl',
      deliveryMode: 'retiro',
      address: 'Retiro en Taller Dulce Horno (Barrio Lastarria)',
      deliveryDate: today,
      deliverySlot: 'Tarde · 16:30 – 19:30',
      dedication: 'Felices 30 Sofía',
      paymentPlan: '100',
      paymentMethod: 'Tarjeta débito / crédito',
      totalPrice: 77100,
      paidAmount: 77100,
      specs: {
        sizeId: '20',
        sizeLabel: '20 personas',
        spongeId: 'chocolate',
        spongeLabel: 'Chocolate',
        fillingId: 'dulce-leche',
        fillingLabel: 'Dulce de Leche Artesanal',
        frostingId: 'terracotta-rose',
        frostingLabel: 'Buttercream Rosa Terracota',
        extrasIds: ['topper', 'macarons'],
        extrasLabels: ['Topper personalizado', 'Macarons artesanales'],
      },
    },
    {
      code: 'DH-7422',
      status: 'listo',
      createdAt: 'Hoy · 07:55',
      orderType: 'ready',
      title: 'Tres Leches de Maracuyá',
      customerName: 'Elena Fuentes',
      phone: '+56 9 6340 1984',
      email: 'elena.fuentes@ejemplo.cl',
      deliveryMode: 'retiro',
      address: 'Retiro en Taller Dulce Horno (Barrio Lastarria)',
      deliveryDate: today,
      deliverySlot: 'Mediodía · 13:00 – 16:00',
      dedication: 'Gracias por todo, abuela',
      paymentPlan: '100',
      paymentMethod: 'Pago digital / QR',
      totalPrice: 32500,
      paidAmount: 32500,
      specs: {
        sizeId: '12',
        sizeLabel: '8–10 porciones',
        spongeId: 'vainilla',
        spongeLabel: 'Vainilla de Madagascar',
        fillingId: 'curd-limon',
        fillingLabel: 'Curd de Maracuyá',
        frostingId: 'merengue',
        frostingLabel: 'Merengue Suizo Tostado',
        extrasIds: ['flores'],
        extrasLabels: ['Flores comestibles'],
      },
    },
  ];
}
