export const RESTAURANT = {
  name: 'Brasa & Miga',
  tagline: 'Hamburguesas artesanales & parrilla al carbón',
  status: 'Abierto ahora · Entregas y retiro',
  hours: 'Mar–Dom · 12:00 pm – 11:30 pm',
  location: 'Altamira Sur · Retiro en 15–20 min',
  deliveryEta: '30–40 min',
  pickupEta: '15–20 min',
  deliveryFee: 2.5,
  whatsappNumber: '+58 412 555 0194',
};

export const CATEGORIES = [
  { id: 'combos', label: 'Combos', subtitle: 'Listos con acompañante y bebida' },
  { id: 'hamburguesas', label: 'Hamburguesas', subtitle: 'Carne fresca al carbón y pan brioche' },
  { id: 'acompanantes', label: 'Acompañantes', subtitle: 'Crujientes para compartir o sumar' },
  { id: 'bebidas', label: 'Bebidas', subtitle: 'Frías, cítricas y hechas en casa' },
  { id: 'postres', label: 'Postres', subtitle: 'Cierre tibio de chocolate y cacao' },
];

export const FILTER_CHIPS = [
  { id: 'bestSeller', label: 'Más vendidos' },
  { id: 'spicy', label: 'Picante' },
  { id: 'vegetarian', label: 'Vegetariano' },
];

export const DONENESS_OPTIONS = [
  { id: 'medio', label: 'Término medio', note: 'Centro rosado y muy jugoso' },
  { id: 'tres-cuartos', label: 'Tres cuartos', note: 'Recomendado de la casa' },
  { id: 'bien-cocida', label: 'Bien cocida', note: 'Sellada por completo al carbón' },
];

export const PAYMENT_METHODS = [
  { id: 'pago-movil', label: 'Pago Móvil', detail: 'Confirmación al instante' },
  { id: 'zelle', label: 'Zelle', detail: 'Titular Brasa & Miga LLC' },
  { id: 'efectivo', label: 'Efectivo', detail: 'Divisas o bolívares al cambio' },
  { id: 'tarjeta', label: 'Tarjeta', detail: 'Punto de venta en local o entrega' },
];

export const MENU_ITEMS = [
  // COMBOS (3)
  {
    id: 'combo-brasa-doble',
    category: 'combos',
    name: 'Combo Brasa Doble',
    price: 13.5,
    description:
      'Doble carne smash al carbón (200g), cheddar madurado, cebolla caramelizada, papas rústicas y papelón con limón.',
    prepTime: '18 min',
    artType: 'combo-brasa',
    bestSeller: true,
    spicy: false,
    vegetarian: false,
    hasDoneness: true,
    removable: ['Cebolla caramelizada', 'Pepinillos artesanales', 'Salsa de la casa', 'Lechuga fresca'],
    extras: [
      { id: 'ex-tocineta', name: 'Tocineta ahumada crujiente', price: 1.8 },
      { id: 'ex-cheddar', name: 'Doble queso cheddar fundido', price: 1.4 },
      { id: 'ex-huevo', name: 'Huevo campero a la plancha', price: 1.2 },
      { id: 'ex-dip-ajo', name: 'Dip extra de alioli de ajo asado', price: 0.9 },
    ],
  },
  {
    id: 'combo-humo-jalapeno',
    category: 'combos',
    name: 'Combo Humo & Jalapeño',
    price: 14.9,
    description:
      'Hamburguesa ahumada con glaseado de chipotle, jalapeños asados, tocineta crocante, aros de cebolla y limonada.',
    prepTime: '20 min',
    artType: 'combo-picante',
    bestSeller: true,
    spicy: true,
    vegetarian: false,
    hasDoneness: true,
    removable: ['Jalapeños asados', 'Glaseado chipotle', 'Cebolla morada', 'Tomate'],
    extras: [
      { id: 'ex-carne', name: 'Carne adicional 100g', price: 2.8 },
      { id: 'ex-pepperjack', name: 'Queso pepper jack extra', price: 1.5 },
      { id: 'ex-guacamole', name: 'Guacamole cremoso de la casa', price: 1.7 },
      { id: 'ex-salsa-diabla', name: 'Shot de salsa diabla ahumada', price: 0.8 },
    ],
  },
  {
    id: 'combo-huerta-parrilla',
    category: 'combos',
    name: 'Combo Huerta a la Parrilla',
    price: 13.2,
    description:
      'Portobello al carbón con medallón crujiente de garbanzo, queso de cabra, alioli de ajo asado, papas rústicas y bebida.',
    prepTime: '18 min',
    artType: 'combo-verde',
    bestSeller: false,
    spicy: false,
    vegetarian: true,
    hasDoneness: false,
    removable: ['Queso de cabra', 'Rúcula fresca', 'Tomate confitado', 'Alioli de ajo'],
    extras: [
      { id: 'ex-aguacate', name: 'Láminas de aguacate fresco', price: 1.6 },
      { id: 'ex-provolone', name: 'Provolone gratinado', price: 1.5 },
      { id: 'ex-cebolla-crispy', name: 'Cebolla crispy artesanal', price: 1.1 },
    ],
  },

  // HAMBURGUESAS (4)
  {
    id: 'burger-brasa-casa',
    category: 'hamburguesas',
    name: 'La Brasa de la Casa',
    price: 9.8,
    description:
      '180g de punta trasera molida al día, pan brioche tostado en mantequilla, cheddar fundido, tocineta ahumada y salsa secreta.',
    prepTime: '15 min',
    artType: 'burger-casa',
    bestSeller: true,
    spicy: false,
    vegetarian: false,
    hasDoneness: true,
    removable: ['Pepinillos', 'Cebolla morada', 'Tomate', 'Salsa secreta'],
    extras: [
      { id: 'ex-carne-180', name: 'Doble carne 180g a la brasa', price: 3.9 },
      { id: 'ex-tocineta', name: 'Extra tocineta ahumada', price: 1.8 },
      { id: 'ex-cheddar', name: 'Queso cheddar madurado', price: 1.4 },
      { id: 'ex-cebolla-caram', name: 'Cebolla caramelizada al papelón', price: 1.0 },
    ],
  },
  {
    id: 'burger-miga-hongos',
    category: 'hamburguesas',
    name: 'Miga & Hongos al Carbón',
    price: 11.2,
    description:
      '180g de carne a la parrilla, champiñones salteados al romero, queso gruyère fundido, cebolla crispy y mayo de ajo negro.',
    prepTime: '17 min',
    artType: 'burger-hongos',
    bestSeller: false,
    spicy: false,
    vegetarian: false,
    hasDoneness: true,
    removable: ['Champiñones salteados', 'Cebolla crispy', 'Mayo de ajo negro', 'Rúcula'],
    extras: [
      { id: 'ex-gruyere', name: 'Extra queso gruyère', price: 1.7 },
      { id: 'ex-tocineta', name: 'Tocineta ahumada', price: 1.8 },
      { id: 'ex-trufa', name: 'Toque de aceite de trufa', price: 1.6 },
    ],
  },
  {
    id: 'burger-diabla',
    category: 'hamburguesas',
    name: 'Brasa Diabla',
    price: 10.9,
    description:
      'Doble smash picante, queso pepper jack, jalapeños tatemados, mermelada de ají dulce con chipotle y pepinillos.',
    prepTime: '16 min',
    artType: 'burger-diabla',
    bestSeller: true,
    spicy: true,
    vegetarian: false,
    hasDoneness: true,
    removable: ['Jalapeños tatemados', 'Mermelada de chipotle', 'Pepinillos', 'Cebolla crispy'],
    extras: [
      { id: 'ex-tocineta', name: 'Tocineta ahumada', price: 1.8 },
      { id: 'ex-aguacate', name: 'Aguacate para balancear', price: 1.6 },
      { id: 'ex-extra-picante', name: 'Chiles habaneros encurtidos', price: 0.9 },
    ],
  },
  {
    id: 'burger-portobello',
    category: 'hamburguesas',
    name: 'Portobello Ahumado',
    price: 9.5,
    description:
      'Sombrero de portobello marinado y sellado a la brasa, provolone gratinado, tomate confitado, rúcula y pesto de albahaca.',
    prepTime: '14 min',
    artType: 'burger-portobello',
    bestSeller: false,
    spicy: false,
    vegetarian: true,
    hasDoneness: false,
    removable: ['Pesto de albahaca', 'Tomate confitado', 'Rúcula', 'Queso provolone'],
    extras: [
      { id: 'ex-medallon-garbanzo', name: 'Sumar medallón de garbanzo', price: 2.2 },
      { id: 'ex-aguacate', name: 'Aguacate fresco', price: 1.6 },
      { id: 'ex-cebolla-caram', name: 'Cebolla caramelizada', price: 1.0 },
    ],
  },

  // ACOMPAÑANTES (3)
  {
    id: 'side-papas-rusticas',
    category: 'acompanantes',
    name: 'Papas Rústicas al Carbón',
    price: 4.5,
    description:
      'Papas con piel doblemente fritas, sal marina ahumada, romero crujiente y dip cremoso de alioli de ajo asado.',
    prepTime: '10 min',
    artType: 'side-papas',
    bestSeller: true,
    spicy: false,
    vegetarian: true,
    hasDoneness: false,
    removable: ['Romero crujiente', 'Sal ahumada', 'Dip de alioli'],
    extras: [
      { id: 'ex-cheddar-fundido', name: 'Baño de cheddar fundido', price: 1.6 },
      { id: 'ex-bacon-bits', name: 'Tocineta picada ahumada', price: 1.8 },
      { id: 'ex-dip-chipotle', name: 'Dip de mayo chipotle', price: 0.9 },
    ],
  },
  {
    id: 'side-aros-cebolla',
    category: 'acompanantes',
    name: 'Aros de Cebolla Crunch',
    price: 4.8,
    description:
      'Aros gruesos rebozados en cerveza artesanal oscura, fritos al momento con salsa barbacoa ahumada de la casa.',
    prepTime: '10 min',
    artType: 'side-aros',
    bestSeller: false,
    spicy: false,
    vegetarian: true,
    hasDoneness: false,
    removable: ['Salsa BBQ ahumada', 'Perejil picado'],
    extras: [
      { id: 'ex-dip-ajo', name: 'Dip de alioli de ajo asado', price: 0.9 },
      { id: 'ex-dip-queso', name: 'Dip de queso cheddar tibio', price: 1.4 },
    ],
  },
  {
    id: 'side-tequenos-aji',
    category: 'acompanantes',
    name: 'Tequeños de Queso & Ají',
    price: 5.4,
    description:
      '6 unidades doradas de masa artesanal rellenas de queso llanero, servidas con dip picante de guayaba y chipotle.',
    prepTime: '12 min',
    artType: 'side-tequenos',
    bestSeller: false,
    spicy: true,
    vegetarian: true,
    hasDoneness: false,
    removable: ['Dip picante de guayaba y chipotle'],
    extras: [
      { id: 'ex-3-tequenos', name: 'Sumar 3 tequeños adicionales', price: 2.5 },
      { id: 'ex-dip-tartara', name: 'Dip de tártara artesanal', price: 0.9 },
    ],
  },

  // BEBIDAS (2)
  {
    id: 'drink-papelon',
    category: 'bebidas',
    name: 'Papelón con Limón Helado',
    price: 2.9,
    description:
      'Papelón orgánico infusionado en frío con limón recién exprimido, ralladura cítrica y abundante hielo picado (450 ml).',
    prepTime: '5 min',
    artType: 'drink-papelon',
    bestSeller: true,
    spicy: false,
    vegetarian: true,
    hasDoneness: false,
    removable: ['Hielo picado', 'Rodaja de limón'],
    extras: [
      { id: 'ex-hierbabuena', name: 'Toque de hierbabuena fresca', price: 0.4 },
      { id: 'ex-jengibre', name: 'Shot de jengibre natural', price: 0.5 },
    ],
  },
  {
    id: 'drink-limonada-jengibre',
    category: 'bebidas',
    name: 'Limonada Hierbabuena & Jengibre',
    price: 3.4,
    description:
      'Refrescante mezcla cítrica batida al instante con hojas frescas de hierbabuena, jengibre rallado y toque de miel (450 ml).',
    prepTime: '5 min',
    artType: 'drink-limonada',
    bestSeller: false,
    spicy: false,
    vegetarian: true,
    hasDoneness: false,
    removable: ['Jengibre', 'Hielo', 'Endulzante'],
    extras: [
      { id: 'ex-soda', name: 'Con agua gasificada', price: 0.6 },
      { id: 'ex-parchita', name: 'Pulpa natural de parchita', price: 0.8 },
    ],
  },

  // POSTRES (2)
  {
    id: 'dessert-brownie-horno',
    category: 'postres',
    name: 'Brownie Tibio al Horno',
    price: 5.2,
    description:
      'Chocolate oscuro venezolano 70% de corteza crujiente, acompañado de helado artesanal de vainilla y escamas de sal marina.',
    prepTime: '9 min',
    artType: 'dessert-brownie',
    bestSeller: true,
    spicy: false,
    vegetarian: true,
    hasDoneness: false,
    removable: ['Escamas de sal marina', 'Helado de vainilla', 'Sirope de cacao'],
    extras: [
      { id: 'ex-bola-helado', name: 'Bola extra de helado de vainilla', price: 1.5 },
      { id: 'ex-avellanas', name: 'Topping de avellanas tostadas', price: 1.1 },
    ],
  },
  {
    id: 'dessert-marquesa',
    category: 'postres',
    name: 'Marquesa de Cacao & Avellana',
    price: 4.9,
    description:
      'Capas frías de galleta remojada en espresso suave, crema sedosa de cacao oscuro y lluvia de avellanas tostadas.',
    prepTime: '5 min',
    artType: 'dessert-marquesa',
    bestSeller: false,
    spicy: false,
    vegetarian: true,
    hasDoneness: false,
    removable: ['Avellanas tostadas', 'Cacao espolvoreado'],
    extras: [
      { id: 'ex-arequipe', name: 'Hilo de dulce de leche artesanal', price: 0.9 },
      { id: 'ex-crema', name: 'Crema batida de vainilla', price: 0.8 },
    ],
  },
];

export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

export function getDonenessLabel(donenessId) {
  return DONENESS_OPTIONS.find((d) => d.id === donenessId)?.label ?? '';
}

export function getPaymentLabel(paymentId) {
  return PAYMENT_METHODS.find((p) => p.id === paymentId)?.label ?? paymentId;
}

export function generateTicketCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `#BM-${num}`;
}

export function buildWhatsAppOrderText({
  ticketCode,
  items,
  deliveryMode,
  customerName,
  customerPhone,
  customerAddress,
  paymentMethod,
  subtotal,
  deliveryFee,
  total,
}) {
  const lines = [
    `🔥 *NUEVO PEDIDO — ${RESTAURANT.name.toUpperCase()}*`,
    `Ticket: *${ticketCode}*`,
    `Modalidad: *${deliveryMode === 'delivery' ? 'Delivery' : 'Retiro en local'}*`,
    `Cliente: ${customerName}`,
  ];

  if (customerPhone?.trim()) {
    lines.push(`Teléfono: ${customerPhone.trim()}`);
  }
  if (deliveryMode === 'delivery' && customerAddress?.trim()) {
    lines.push(`Dirección: ${customerAddress.trim()}`);
  }
  lines.push(`Pago: *${getPaymentLabel(paymentMethod)}*`);
  lines.push('');
  lines.push('*Detalle del pedido:*');

  items.forEach((item) => {
    lines.push(`• ${item.quantity}x ${item.name} — ${formatPrice(item.unitPrice * item.quantity)}`);
    if (item.doneness) {
      lines.push(`   Término: ${getDonenessLabel(item.doneness)}`);
    }
    if (item.removed?.length) {
      lines.push(`   Sin: ${item.removed.join(', ')}`);
    }
    if (item.extras?.length) {
      lines.push(
        `   Extras: ${item.extras.map((ex) => `${ex.name} (+${formatPrice(ex.price)})`).join(', ')}`
      );
    }
    if (item.notes?.trim()) {
      lines.push(`   Nota: ${item.notes.trim()}`);
    }
  });

  lines.push('');
  lines.push(`Subtotal: ${formatPrice(subtotal)}`);
  if (deliveryMode === 'delivery') {
    lines.push(`Delivery: ${formatPrice(deliveryFee)}`);
  }
  lines.push(`*TOTAL: ${formatPrice(total)}*`);

  return lines.join('\n');
}
