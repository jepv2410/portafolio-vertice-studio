export const SHOP_INFO = {
  name: 'Atelier Corte & Barba',
  tagline: 'Estudio de Barbería Clásica & Cuidado Masculino',
  address: 'Calle Thames 1842, Palermo Soho',
  city: 'Buenos Aires',
  phone: '+54 9 11 5482-3910',
  instagram: '@ateliercorteybarba',
  hours: [
    { days: 'Martes a Viernes', time: '10:00 — 20:00' },
    { days: 'Sábados', time: '09:30 — 19:00' },
    { days: 'Domingos y Lunes', time: '10:00 — 16:00 (Turnos con reserva)' },
  ],
};

export const SERVICE_CATEGORIES = ['Todos', 'Corte', 'Barba', 'Rituales', 'Combos'];

export const SERVICES = [
  {
    id: 'corte-tijera',
    category: 'Corte',
    name: 'Corte Clásico a Tijera',
    description:
      'Diagnóstico capilar, corte esculpido íntegramente a tijera, lavado botánico y terminación con cera mate.',
    duration: 45,
    price: 18000,
    featured: true,
  },
  {
    id: 'fade-arquitectonico',
    category: 'Corte',
    name: 'Fade Arquitectónico',
    description:
      'Degradé milimétrico con transición limpia a navaja, contornos definidos y styling de precisión.',
    duration: 45,
    price: 20000,
  },
  {
    id: 'corte-ejecutivo',
    category: 'Corte',
    name: 'Corte Ejecutivo & Styling',
    description:
      'Mantenimiento prolijo de líneas y nuca, peinado clásico con cepillo térmico y fijación ligera.',
    duration: 30,
    price: 16000,
  },
  {
    id: 'perfilado-barba',
    category: 'Barba',
    name: 'Perfilado de Barba a Navaja',
    description:
      'Simetría de pómulos y cuello a navaja libre, rebaje uniforme y aceite seco de cedro y bergamota.',
    duration: 30,
    price: 12000,
  },
  {
    id: 'esculpido-vapor',
    category: 'Barba',
    name: 'Esculpido de Barba + Vapor',
    description:
      'Diseño estructural para barbas medias o largas, vaporización aromática con eucalipto y bálsamo nutritivo.',
    duration: 45,
    price: 15500,
    featured: true,
  },
  {
    id: 'afeitado-tradicional',
    category: 'Rituales',
    name: 'Afeitado Tradicional Toalla Caliente',
    description:
      'Tres toallas calientes con aceites esenciales, espuma batida en cuenco, doble pasada a navaja y compresa fría.',
    duration: 45,
    price: 16500,
  },
  {
    id: 'ritual-detox',
    category: 'Rituales',
    name: 'Ritual Capilar Detox & Masaje',
    description:
      'Exfoliación suave de cuero cabelludo con carbón activado, masaje craneal descontracturante y tónico de romero.',
    duration: 30,
    price: 13000,
  },
  {
    id: 'combo-atelier',
    category: 'Combos',
    name: 'Combo Atelier (Corte + Barba)',
    description:
      'Nuestra firma: corte a medida más perfilado y nutrición de barba con toalla caliente y café de especialidad.',
    duration: 60,
    price: 27500,
    featured: true,
  },
  {
    id: 'combo-clasico',
    category: 'Combos',
    name: 'Combo Clásico (Corte + Afeitado)',
    description:
      'Corte clásico a tijera acompañado de afeitado tradicional completo a navaja con cierre de piedra de alumbre.',
    duration: 60,
    price: 29000,
  },
  {
    id: 'experiencia-maestro',
    category: 'Combos',
    name: 'Experiencia Completa del Maestro',
    description:
      'Corte de autor, esculpido de barba con vapor, limpieza facial exprés con toalla caliente y masaje de hombros.',
    duration: 60,
    price: 34000,
  },
];

export const BARBERS = [
  {
    id: 'any',
    name: 'Cualquiera disponible',
    role: 'Asignación automática',
    specialty: 'Prioriza el primer sillón libre en el horario elegido.',
    experience: 'Equipo certificado',
    initials: 'AB',
    isAny: true,
  },
  {
    id: 'mateo',
    name: 'Mateo Soria',
    role: 'Maestro Barbero · Fundador',
    specialty: 'Corte clásico a tijera, textura natural y proporciones.',
    experience: '11 años de oficio',
    initials: 'MS',
  },
  {
    id: 'julian',
    name: 'Julián Verón',
    role: 'Especialista en Geometría',
    specialty: 'Skin fade limpio, crop texturizado y contornos nítidos.',
    experience: '8 años de oficio',
    initials: 'JV',
  },
  {
    id: 'tomas',
    name: 'Tomás Alarcón',
    role: 'Barba & Rituales de Navaja',
    specialty: 'Esculpido de barbas densas, vapor aromático y afeitado clásico.',
    experience: '9 años de oficio',
    initials: 'TA',
  },
];

export const REAL_BARBERS = BARBERS.filter((b) => !b.isAny);

export const TIME_SLOTS = [
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
];

export const GALLERY_ITEMS = [
  {
    id: 'work-1',
    title: 'Tijera Clásica & Raya Lateral',
    category: 'Corte',
    duration: '45 min',
    barber: 'Mateo Soria',
    note: 'Volumen natural con caída controlada y nuca cónica sin máquina.',
    variant: 'scissor',
  },
  {
    id: 'work-2',
    title: 'Barba Esculpida al Vapor',
    category: 'Barba',
    duration: '45 min',
    barber: 'Tomás Alarcón',
    note: 'Líneas firmes en mandíbula, degradado en patillas y aceite de cedro.',
    variant: 'beard',
  },
  {
    id: 'work-3',
    title: 'Mid Fade Arquitectónico',
    category: 'Corte',
    duration: '45 min',
    barber: 'Julián Verón',
    note: 'Transición suave a cero con coronilla texturizada y acabado mate.',
    variant: 'fade',
  },
  {
    id: 'work-4',
    title: 'Ritual de Navaja & Toalla Caliente',
    category: 'Ritual',
    duration: '45 min',
    barber: 'Tomás Alarcón',
    note: 'Espuma densa de sándalo, compresas herbales y cierre tonificante.',
    variant: 'razor',
  },
  {
    id: 'work-5',
    title: 'Combo Atelier Integral',
    category: 'Combo',
    duration: '60 min',
    barber: 'Mateo Soria',
    note: 'Armonía completa entre silueta de corte y geometría de barba.',
    variant: 'combo',
  },
  {
    id: 'work-6',
    title: 'Terminación Botánica & Cepillado',
    category: 'Ritual',
    duration: '30 min',
    barber: 'Julián Verón',
    note: 'Lavado detox, tónico de romero y fijación flexible sin brillo excesivo.',
    variant: 'botanical',
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    client: 'Santiago R.',
    service: 'Combo Atelier (Corte + Barba)',
    barber: 'Mateo Soria',
    rating: 5,
    date: 'Hace 4 días',
    quote:
      'Puntualidad absoluta. Me escucharon antes de tocar una tijera y el corte creció impecable durante semanas.',
  },
  {
    id: 'rev-2',
    client: 'Federico M.',
    service: 'Afeitado Tradicional Toalla Caliente',
    barber: 'Tomás Alarcón',
    rating: 5,
    date: 'Hace 1 semana',
    quote:
      'Un verdadero respiro en medio de la semana. Las toallas calientes con eucalipto y el pulso a navaja son otro nivel.',
  },
  {
    id: 'rev-3',
    client: 'Nicolás P.',
    service: 'Fade Arquitectónico',
    barber: 'Julián Verón',
    rating: 5,
    date: 'Hace 2 semanas',
    quote:
      'Reservar online me llevó menos de un minuto, llegué y mi sillón estaba listo con un espresso. Impecable.',
  },
];

export function formatCurrency(amount) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getLocalDateISO(offsetDays = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getNextSevenDays() {
  const days = [];
  const weekdayFmt = new Intl.DateTimeFormat('es-AR', { weekday: 'short' });
  const dayMonthFmt = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short' });
  const fullFmt = new Intl.DateTimeFormat('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  for (let i = 0; i < 7; i += 1) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + i);
    const iso = getLocalDateISO(i);
    const rawWeekday = weekdayFmt.format(date).replace('.', '');
    const shortWeekday = rawWeekday.charAt(0).toUpperCase() + rawWeekday.slice(1);
    const shortDate = dayMonthFmt.format(date).replace('.', '');
    const fullLabel = fullFmt.format(date);

    days.push({
      iso,
      offset: i,
      badge: i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : shortWeekday,
      shortDate,
      fullLabel: fullLabel.charAt(0).toUpperCase() + fullLabel.slice(1),
    });
  }

  return days;
}

export function formatDateLong(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d, 12, 0, 0);
  const formatted = new Intl.DateTimeFormat('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function timeToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export function buildSeedAppointments() {
  const today = getLocalDateISO(0);
  const tomorrow = getLocalDateISO(1);

  return [
    {
      id: 'seed-1',
      code: 'ACB-198',
      date: today,
      time: '10:00',
      barberId: 'mateo',
      barberName: 'Mateo Soria',
      serviceIds: ['combo-atelier'],
      servicesSummary: ['Combo Atelier (Corte + Barba)'],
      totalDuration: 60,
      totalPrice: 27500,
      paymentMethod: 'deposit',
      depositAmount: 8250,
      clientName: 'Martín Echeverría',
      clientPhone: '+54 9 11 4920-8114',
      clientEmail: 'martin.echeverria@correo.com',
      notes: 'Corte con tijera arriba, barba perfilada natural.',
      status: 'Completada',
      createdAt: `${today}T08:15:00`,
    },
    {
      id: 'seed-2',
      code: 'ACB-199',
      date: today,
      time: '11:00',
      barberId: 'julian',
      barberName: 'Julián Verón',
      serviceIds: ['fade-arquitectonico'],
      servicesSummary: ['Fade Arquitectónico'],
      totalDuration: 45,
      totalPrice: 20000,
      paymentMethod: 'shop',
      depositAmount: 0,
      clientName: 'Lucas Benítez',
      clientPhone: '+54 9 11 6312-9040',
      clientEmail: '',
      notes: 'Mid fade sin marcar demasiado los laterales.',
      status: 'En silla',
      createdAt: `${today}T09:05:00`,
    },
    {
      id: 'seed-3',
      code: 'ACB-200',
      date: today,
      time: '11:00',
      barberId: 'mateo',
      barberName: 'Mateo Soria',
      serviceIds: ['corte-tijera'],
      servicesSummary: ['Corte Clásico a Tijera'],
      totalDuration: 45,
      totalPrice: 18000,
      paymentMethod: 'deposit',
      depositAmount: 5400,
      clientName: 'Esteban Quiroga',
      clientPhone: '+54 9 11 5044-2219',
      clientEmail: '',
      notes: '',
      status: 'Confirmada',
      createdAt: `${today}T09:20:00`,
    },
    {
      id: 'seed-4',
      code: 'ACB-201',
      date: today,
      time: '11:00',
      barberId: 'tomas',
      barberName: 'Tomás Alarcón',
      serviceIds: ['afeitado-tradicional'],
      servicesSummary: ['Afeitado Tradicional Toalla Caliente'],
      totalDuration: 45,
      totalPrice: 16500,
      paymentMethod: 'shop',
      depositAmount: 0,
      clientName: 'Diego Luján',
      clientPhone: '+54 9 11 3398-7712',
      clientEmail: '',
      notes: 'Piel sensible en el cuello.',
      status: 'Confirmada',
      createdAt: `${today}T09:40:00`,
    },
    {
      id: 'seed-5',
      code: 'ACB-202',
      date: today,
      time: '15:00',
      barberId: 'tomas',
      barberName: 'Tomás Alarcón',
      serviceIds: ['esculpido-vapor', 'ritual-detox'],
      servicesSummary: ['Esculpido de Barba + Vapor', 'Ritual Capilar Detox & Masaje'],
      totalDuration: 75,
      totalPrice: 28500,
      paymentMethod: 'deposit',
      depositAmount: 8550,
      clientName: 'Andrés Salgado',
      clientPhone: '+54 9 11 6701-5523',
      clientEmail: '',
      notes: 'Quiere mantener largo frontal de la barba.',
      status: 'Confirmada',
      createdAt: `${today}T10:10:00`,
    },
    {
      id: 'seed-6',
      code: 'ACB-203',
      date: tomorrow,
      time: '12:00',
      barberId: 'mateo',
      barberName: 'Mateo Soria',
      serviceIds: ['combo-clasico'],
      servicesSummary: ['Combo Clásico (Corte + Afeitado)'],
      totalDuration: 60,
      totalPrice: 29000,
      paymentMethod: 'deposit',
      depositAmount: 8700,
      clientName: 'Gonzalo Pereyra',
      clientPhone: '+54 9 11 5811-4402',
      clientEmail: '',
      notes: '',
      status: 'Confirmada',
      createdAt: `${today}T10:30:00`,
    },
  ];
}

export function buildIcsContent(appointment) {
  const [year, month, day] = appointment.date.split('-').map(Number);
  const [hour, minute] = appointment.time.split(':').map(Number);
  const start = new Date(year, month - 1, day, hour, minute, 0);
  const end = new Date(start.getTime() + appointment.totalDuration * 60000);

  const pad = (n) => String(n).padStart(2, '0');
  const formatIcsDate = (d) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(
      d.getMinutes()
    )}00`;

  const description = [
    `Código de reserva: ${appointment.code}`,
    `Barbero: ${appointment.barberName}`,
    `Servicios: ${appointment.servicesSummary.join(', ')}`,
    `Total: ${formatCurrency(appointment.totalPrice)}`,
    appointment.paymentMethod === 'deposit'
      ? `Modalidad: Seña 30% (${formatCurrency(appointment.depositAmount)})`
      : 'Modalidad: Pago en el local',
  ].join('\\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Atelier Corte y Barba//Pase de Cita//ES',
    'BEGIN:VEVENT',
    `UID:${appointment.code}@ateliercorteybarba.local`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:Atelier Corte & Barba — Turno ${appointment.code}`,
    `LOCATION:${SHOP_INFO.address}, ${SHOP_INFO.city}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function buildWhatsAppMessage(appointment) {
  const paymentText =
    appointment.paymentMethod === 'deposit'
      ? `Reserva con seña 30% (${formatCurrency(appointment.depositAmount)}) · Saldo en el local: ${formatCurrency(
          appointment.totalPrice - appointment.depositAmount
        )}`
      : `Pago en el local (${formatCurrency(appointment.totalPrice)})`;

  return [
    `*Atelier Corte & Barba — Pase de Cita*`,
    `Código: *${appointment.code}*`,
    `Cliente: ${appointment.clientName}`,
    `Fecha: ${formatDateLong(appointment.date)} · ${appointment.time} hs`,
    `Barbero: ${appointment.barberName}`,
    `Servicios: ${appointment.servicesSummary.join(' + ')} (${appointment.totalDuration} min)`,
    `Modalidad: ${paymentText}`,
    `Dirección: ${SHOP_INFO.address}`,
  ].join('\n');
}
