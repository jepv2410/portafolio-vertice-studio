export const STORAGE_KEY = 'nomada_urbano_inventory_v1';
export const ORDERS_STORAGE_KEY = 'nomada_urbano_orders_v1';

export const LOW_STOCK_THRESHOLD = 2;
export const DELIVERY_FEE = 4;
export const EXCHANGE_RATE_BS = 52.5;

export const CATEGORIES = ['Todos', 'Calzado', 'Franelas', 'Gorras', 'Accesorios'];

export const SIZES = ['S', 'M', 'L', 'XL', '40', '41', '42', '43', 'Única'];

export const PAYMENT_DETAILS = {
  pagoMovil: {
    label: 'Pago Móvil',
    bank: 'Banesco (0134)',
    phone: '0414-289-4102',
    rif: 'J-50412890-3',
    holder: 'Nómada Urbano Studio C.A.'
  },
  zelle: {
    label: 'Zelle',
    email: 'pagos@nomadaurbano.studio',
    holder: 'Nomada Urbano LLC',
    memo: 'Solo número de pedido'
  }
};

export const STORE_INFO = {
  name: 'Nómada Urbano',
  pickupAddress: 'Av. Francisco de Miranda, Nivel Galería, Local 14 · Chacao',
  pickupHours: 'Lun–Sáb 10:00 AM – 7:00 PM',
  deliveryNote: 'Entrega motorizada el mismo día en Gran Caracas (2–4 horas)'
};

export function createInitialProducts() {
  return [
    {
      id: 'nu-snk-01',
      sku: 'NU-01',
      name: "Asfalto Low '02",
      category: 'Calzado',
      price: 98,
      edition: 'DROP 02 · CUERO Y GAMUZA',
      description: 'Silueta baja vulcanizada con suela copa en goma cruda y puntera reforzada.',
      artwork: 'sneaker-low',
      paused: false,
      colors: [
        { name: 'Hueso', hex: '#E8E2D5', accentHex: '#262422', secondaryHex: '#C5BBA7' },
        { name: 'Obsidiana', hex: '#1F1F21', accentHex: '#E7E4DC', secondaryHex: '#3B3B40' },
        { name: 'Musgo', hex: '#4B5647', accentHex: '#EAE5DA', secondaryHex: '#2F362C' }
      ],
      sizes: ['40', '41', '42', '43'],
      variants: {
        'Hueso|40': 3,
        'Hueso|41': 2,
        'Hueso|42': 1,
        'Hueso|43': 0,
        'Obsidiana|40': 4,
        'Obsidiana|41': 2,
        'Obsidiana|42': 5,
        'Obsidiana|43': 1,
        'Musgo|40': 0,
        'Musgo|41': 2,
        'Musgo|42': 3,
        'Musgo|43': 2
      }
    },
    {
      id: 'nu-snk-02',
      sku: 'NU-02',
      name: 'Concreto Runner V3',
      category: 'Calzado',
      price: 115,
      edition: 'MESH TÉCNICO · SUELA EVA',
      description: 'Entresuela de doble densidad con paneles reflectivos y malla transpirable.',
      artwork: 'sneaker-runner',
      paused: false,
      colors: [
        { name: 'Grafito', hex: '#383A3F', accentHex: '#F3EFE6', secondaryHex: '#686C74' },
        { name: 'Arena', hex: '#D6C8B4', accentHex: '#181818', secondaryHex: '#9C8C77' }
      ],
      sizes: ['40', '41', '42', '43'],
      variants: {
        'Grafito|40': 2,
        'Grafito|41': 4,
        'Grafito|42': 2,
        'Grafito|43': 3,
        'Arena|40': 1,
        'Arena|41': 0,
        'Arena|42': 4,
        'Arena|43': 2
      }
    },
    {
      id: 'nu-snk-03',
      sku: 'NU-03',
      name: 'Bulevar Suede Mule',
      category: 'Calzado',
      price: 84,
      edition: 'GAMUZA CEPILLADA · CORCHO',
      description: 'Calzado slip-on minimalista con plantilla anatómica y suela estriada urbana.',
      artwork: 'mule',
      paused: false,
      colors: [
        { name: 'Tabaco', hex: '#7D5C43', accentHex: '#F5EFE6', secondaryHex: '#4F3928' },
        { name: 'Carbón', hex: '#28282A', accentHex: '#DDD6C9', secondaryHex: '#49494D' }
      ],
      sizes: ['40', '41', '42', '43'],
      variants: {
        'Tabaco|40': 2,
        'Tabaco|41': 1,
        'Tabaco|42': 0,
        'Tabaco|43': 2,
        'Carbón|40': 3,
        'Carbón|41': 2,
        'Carbón|42': 1,
        'Carbón|43': 0
      }
    },
    {
      id: 'nu-tee-01',
      sku: 'NU-04',
      name: 'Franela Boxy 280g "Tránsito"',
      category: 'Franelas',
      price: 36,
      edition: 'ALGODÓN PEINADO · 280 GSM',
      description: 'Corte cuadrado hombro caído, cuello rib grueso y estampa tipográfica en espalda.',
      artwork: 'tee-boxy',
      paused: false,
      colors: [
        { name: 'Carbón Lavado', hex: '#2D2E30', accentHex: '#EFECE4', secondaryHex: '#48494D' },
        { name: 'Crudo', hex: '#EDE8DC', accentHex: '#151515', secondaryHex: '#CFC7B6' },
        { name: 'Oliva', hex: '#555E4B', accentHex: '#F2EEE6', secondaryHex: '#3A4133' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      variants: {
        'Carbón Lavado|S': 4,
        'Carbón Lavado|M': 2,
        'Carbón Lavado|L': 5,
        'Carbón Lavado|XL': 1,
        'Crudo|S': 3,
        'Crudo|M': 6,
        'Crudo|L': 2,
        'Crudo|XL': 0,
        'Oliva|S': 2,
        'Oliva|M': 3,
        'Oliva|L': 1,
        'Oliva|XL': 2
      }
    },
    {
      id: 'nu-tee-02',
      sku: 'NU-05',
      name: 'Franela Heavyweight "Ruta Norte"',
      category: 'Franelas',
      price: 42,
      edition: 'SERIGRAFÍA DE ALTA DENSIDAD',
      description: 'Tejido compacto de caída estructurada con coordenadas del estudio en pecho.',
      artwork: 'tee-heavy',
      paused: false,
      colors: [
        { name: 'Blanco Tiza', hex: '#F4F2EC', accentHex: '#111111', secondaryHex: '#D8D3C7' },
        { name: 'Negro Tinta', hex: '#171718', accentHex: '#F3F0E8', secondaryHex: '#353538' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      variants: {
        'Blanco Tiza|S': 5,
        'Blanco Tiza|M': 1,
        'Blanco Tiza|L': 3,
        'Blanco Tiza|XL': 2,
        'Negro Tinta|S': 2,
        'Negro Tinta|M': 4,
        'Negro Tinta|L': 0,
        'Negro Tinta|XL': 3
      }
    },
    {
      id: 'nu-tee-03',
      sku: 'NU-06',
      name: 'Longsleeve Waffle "Estación 04"',
      category: 'Franelas',
      price: 48,
      edition: 'TEJIDO TÉRMICO · 310 GSM',
      description: 'Manga larga en algodón waffle texturizado con costuras planas expuestas.',
      artwork: 'longsleeve',
      paused: false,
      colors: [
        { name: 'Piedra', hex: '#C7C0B4', accentHex: '#181818', secondaryHex: '#9C9486' },
        { name: 'Grafito', hex: '#34363A', accentHex: '#ECE8DF', secondaryHex: '#505359' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      variants: {
        'Piedra|S': 0,
        'Piedra|M': 2,
        'Piedra|L': 2,
        'Piedra|XL': 1,
        'Grafito|S': 3,
        'Grafito|M': 3,
        'Grafito|L': 1,
        'Grafito|XL': 0
      }
    },
    {
      id: 'nu-cap-01',
      sku: 'NU-07',
      name: 'Gorra 5-Panel Nylon "Nómada"',
      category: 'Gorras',
      price: 28,
      edition: 'NYLON REPELENTE · BROCHE TÁCTICO',
      description: 'Perfil bajo ultraligero con correa ajustable de cinta tejida y etiqueta tejida.',
      artwork: 'cap-5panel',
      paused: false,
      colors: [
        { name: 'Negro Mate', hex: '#1B1B1D', accentHex: '#F0EDE6', secondaryHex: '#3B3B40' },
        { name: 'Arena', hex: '#D8CCB8', accentHex: '#181818', secondaryHex: '#B2A38C' },
        { name: 'Bosque', hex: '#2F4337', accentHex: '#EFEBE2', secondaryHex: '#1E2D24' }
      ],
      sizes: ['Única'],
      variants: {
        'Negro Mate|Única': 5,
        'Arena|Única': 2,
        'Bosque|Única': 1
      }
    },
    {
      id: 'nu-cap-02',
      sku: 'NU-08',
      name: 'Dad Cap Sarga "Distrito"',
      category: 'Gorras',
      price: 26,
      edition: 'ALGODÓN LAVADO · BORDADO PLANO',
      description: 'Corona desestructurada de 6 paneles con visera curva y hebilla metálica cepillada.',
      artwork: 'cap-dad',
      paused: false,
      colors: [
        { name: 'Crudo', hex: '#EAE4D7', accentHex: '#1B1B1B', secondaryHex: '#C5BCAB' },
        { name: 'Azul Marino', hex: '#222F42', accentHex: '#EFECE4', secondaryHex: '#384A66' }
      ],
      sizes: ['Única'],
      variants: {
        'Crudo|Única': 2,
        'Azul Marino|Única': 0
      }
    },
    {
      id: 'nu-acc-01',
      sku: 'NU-09',
      name: 'Crossbody Ripstop 3L',
      category: 'Accesorios',
      price: 44,
      edition: 'CORDURA RIPSTOP · CIERRE YKK',
      description: 'Bolso cruzado compacto con divisor interno acolchado y gancho rápido para llaves.',
      artwork: 'crossbody',
      paused: false,
      colors: [
        { name: 'Negro Técnico', hex: '#1A1B1D', accentHex: '#E8E5DD', secondaryHex: '#3D3F44' },
        { name: 'Caqui', hex: '#8E8268', accentHex: '#151515', secondaryHex: '#635A46' }
      ],
      sizes: ['Única'],
      variants: {
        'Negro Técnico|Única': 3,
        'Caqui|Única': 2
      }
    },
    {
      id: 'nu-acc-02',
      sku: 'NU-10',
      name: 'Medias Crew Ribbed Pack x2',
      category: 'Accesorios',
      price: 18,
      edition: 'ALGODÓN PEINADO · TALÓN REFORZADO',
      description: 'Dúo de medias caña media con tejido acanalado firme y marca tejida en puño.',
      artwork: 'socks',
      paused: false,
      colors: [
        { name: 'Hueso + Negro', hex: '#EAE4D8', accentHex: '#151515', secondaryHex: '#1F1F21' },
        { name: 'Arena + Oliva', hex: '#D8CBB6', accentHex: '#282F23', secondaryHex: '#535D49' }
      ],
      sizes: ['Única'],
      variants: {
        'Hueso + Negro|Única': 7,
        'Arena + Oliva|Única': 1
      }
    }
  ];
}

export function getVariantKey(colorName, size) {
  return `${colorName}|${size}`;
}

export function getVariantStock(product, colorName, size) {
  const key = getVariantKey(colorName, size);
  const val = product.variants[key];
  return typeof val === 'number' && val > 0 ? val : 0;
}

export function getProductTotalStock(product) {
  return Object.values(product.variants).reduce((sum, qty) => sum + (qty > 0 ? qty : 0), 0);
}

export function getColorTotalStock(product, colorName) {
  return product.sizes.reduce((sum, size) => sum + getVariantStock(product, colorName, size), 0);
}

export function formatUSD(amount) {
  return `$${Number(amount).toFixed(2).replace(/\.00$/, '')}`;
}

export function formatBs(usdAmount) {
  const bs = usdAmount * EXCHANGE_RATE_BS;
  return `Bs. ${bs.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
