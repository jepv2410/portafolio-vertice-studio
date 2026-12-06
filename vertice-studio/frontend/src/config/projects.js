/**
 * Configuración centralizada de Vértice Studio (Cuartel General · Mejora tu local).
 * Para conectar cada demo desplegada, reemplaza únicamente el campo `demoUrl`
 * por el enlace público (https://...) correspondiente.
 */

export const BRAND_CONFIG = {
  initiativeName: "Mejora tu local",
  studioName: "Vértice Studio",
  studioHandle: "@vertice_studiox",
  statusLabel: "Disponible para nuevos locales",
  subtitle:
    "Soluciones digitales completas para comercios que quieren vender más, responder menos mensajes repetidos y tener su inventario en orden.",
  pillars: ["Contratos justos", "Acompañamiento cercano", "Estética a tu medida"],
  contact: {
    ctaLabel: "Escríbenos al WhatsApp para revisar tu local",
    primaryUrl:
      "https://wa.me/584146484965?text=Hola%2C%20vi%20el%20portafolio%20de%20V%C3%A9rtice%20Studio%20(Mejora%20tu%20local)%20y%20quiero%20revisar%20mi%20negocio",
    qrUrl: "https://wa.me/qr/CXHJZDJY4WRYL1",
    whatsappNumber: "+58 414-6484965",
    secondaryHandle: "+58 414-6484965",
    channelNote: "WhatsApp directo (+58 414-6484965) · Respuesta sin compromiso",
  },
  onboardingSteps: [
    {
      step: "01",
      title: "Nos escribes al privado",
      description: "Cuéntanos a qué se dedica tu local y cuál es el cuello de botella actual.",
    },
    {
      step: "02",
      title: "Revisamos qué necesita tu local sin compromiso",
      description: "Analizamos tu flujo de atención, catálogo, reservas o inventario en vivo.",
    },
    {
      step: "03",
      title: "Armamos tu propuesta a la medida",
      description: "Definimos alcance claro, estética propia de tu marca y contrato justo.",
    },
  ],
};

export const PORTFOLIO_FILTERS = [
  { id: "todos", label: "Todos" },
  { id: "menus", label: "Menús Interactivos" },
  { id: "ecommerce", label: "E-commerce & Stock" },
  { id: "pagos", label: "Pagos Rápidos" },
  { id: "servicios", label: "Servicios & Reservas" },
];

export const PORTFOLIO_PROJECTS = [
  {
    number: "01",
    id: "tuabasto",
    name: "TuAbasto",
    sector: "Producto Propio · PWA Multi-Bodega",
    categories: ["ecommerce", "pagos"],
    headline: "Plataforma PWA para bodegas y abastos de Venezuela con Pago Móvil a tasa BCV.",
    problem:
      "Conecta vecinos con su bodega cercana por QR: catálogo de 600 productos oficiales, precios en USD/Bs. exactos, Pago Móvil o efectivo, comandera en vivo y retiro sin cola.",
    tags: ["PWA en producción", "600 productos VE", "Tasa BCV", "Pago Móvil + QR"],
    accent: "#15803D",
    demoUrl: "https://tuabasto.verticestudio-ca.workers.dev/",
    ctaLabel: "Abrir TuAbasto",
    folderName: "tuabasto",
  },
  {
    number: "02",
    id: "brasa-y-miga",
    name: "Brasa & Miga",
    sector: "Restaurante & Parrilla",
    categories: ["menus", "pagos"],
    headline: "Menú interactivo QR + pedidos rápidos sin mensajes repetidos.",
    problem:
      "Elimina preguntas repetidas de ingredientes y precios con modificadores de plato y orden lista para WhatsApp o caja.",
    tags: ["Menú QR", "Modificadores", "Pedido WhatsApp", "Mobile-First"],
    accent: "#E85D2A",
    demoUrl: import.meta.env.VITE_DEMO_URL_01 || "https://brasa-y-miga-demo.verticestudio-ca.workers.dev",
    folderName: "01-brasa-y-miga",
  },
  {
    number: "03",
    id: "nomada-urbano",
    name: "Nómada Urbano",
    sector: "Moda & Calzado",
    categories: ["ecommerce", "pagos"],
    headline: "E-commerce conectado a inventario real por talla y color.",
    problem:
      "Evita vender tallas agotadas: descuenta stock al instante en cada compra y ofrece panel de control para el dueño.",
    tags: ["Stock en vivo", "Variantes", "Checkout 3 pasos", "Vista Dueño"],
    accent: "#D97706",
    demoUrl: import.meta.env.VITE_DEMO_URL_02 || "https://nomada-urbano-demo.verticestudio-ca.workers.dev",
    folderName: "02-nomada-urbano",
  },
  {
    number: "04",
    id: "bodegon-central",
    name: "Bodegón Central",
    sector: "Minimarket Local",
    categories: ["pagos", "ecommerce"],
    headline: "Catálogo exprés de alta rotación + flujo de pagos ordenado.",
    problem:
      "Acelera compras cotidianas con controles (- 1 +) en grilla, barra de delivery gratis, cálculo de vuelto y recompra en 1 clic.",
    tags: ["Autocompletado", "Grilla exprés", "Cálculo de vuelto", "Recompra 1 clic"],
    accent: "#10B981",
    demoUrl: import.meta.env.VITE_DEMO_URL_03 || "https://bodegon-central-demo.verticestudio-ca.workers.dev",
    folderName: "03-bodegon-central",
  },
  {
    number: "05",
    id: "atelier-corte",
    name: "Atelier Corte & Barba",
    sector: "Barbería & Servicios",
    categories: ["servicios"],
    headline: "Web clara con precios transparentes y reservas sin ida y vuelta.",
    problem:
      "Muestra tarifas y duración real, bloquea horarios ocupados, emite Pase de Cita y sincroniza la agenda del dueño.",
    tags: ["Precios claros", "Bloques horarios", "Pase de Cita", "Agenda Dueño"],
    accent: "#C59B5F",
    demoUrl: import.meta.env.VITE_DEMO_URL_04 || "https://atelier-corte-y-barba-demo.verticestudio-ca.workers.dev",
    folderName: "04-atelier-corte-y-barba",
  },
  {
    number: "06",
    id: "dulce-horno",
    name: "Dulce Horno",
    sector: "Pastelería Artesanal",
    categories: ["servicios", "pagos"],
    headline: "Configurador de pedidos a la medida + seguimiento de órdenes.",
    problem:
      "Convierte 20 mensajes en un cotizador visual paso a paso con reserva del 50%, código de orden y tracker en vivo.",
    tags: ["Configurador", "Precio en vivo", "Abono 50%", "Tracking de orden"],
    accent: "#C96A5B",
    demoUrl: import.meta.env.VITE_DEMO_URL_05 || "https://dulce-horno-demo.verticestudio-ca.workers.dev",
    folderName: "05-dulce-horno",
  },
];
