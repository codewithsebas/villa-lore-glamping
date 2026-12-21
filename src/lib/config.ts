// Configuración única del negocio. Edita aquí y se actualiza todo el sitio.
// Los valores entre {LLAVES} son placeholders: reemplázalos por los reales.

// Las cabañas viven en la tabla cabin_types (se crean y editan desde el panel); estos son solo los valores de respaldo.
export type CabinTypeId = string;

// Cabaña tal como la muestra el sitio público.
export type Cabin = {
  id: CabinTypeId;
  name: string; // corto: "Estándar"
  full: string; // completo: "Cabaña Estándar"
  couple: number;
  extra: number;
  max: number;
  tiers?: Record<string, number>; // precio por noche según las personas (si existe, reemplaza a couple + extra)
  fromGuests?: number; // para cuántas personas es `couple`; sin definir, 2
  badge: string;
  description: string;
  features: string[];
  photos: string[]; // URLs públicas
};

export type Policy = { q: string; a: string };

export const config = {
  name: "Villa Lore Glamping",
  // Dirección oficial para buscadores (canonical, sitemap y datos estructurados). Pendiente: el dominio del cliente.
  siteUrl: "https://villaloreglamping.com",
  tagline: "Finca agroturística frente al Nevado del Ruiz",
  // Pendientes: los da el cliente (Booking solo los muestra después de reservar).
  whatsapp: "573112375454",
  phones: ["311 237 5454"],
  // Finca a unos 20 minutos de Murillo (coordenadas del mapa de Booking).
  address: "Vereda {VEREDA}, Murillo, Tolima, Colombia",
  street: "Vereda {VEREDA}",
  city: "Murillo",
  region: "Tolima",
  country: "CO",
  lat: 4.8976479,
  lng: -75.1697053,

  // Backend: las rutas /api de este mismo Next.js (Supabase). NEXT_PUBLIC_USE_MOCK_API=1 usa el adaptador simulado.
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "/api",
  hcaptchaSiteKey: process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY ?? "",
  correoReservas: "{CORREO_RESERVAS}",
  // Solo para el modo simulado: con Supabase, tarifas, capacidad y número de cabañas viven en la tabla cabin_types.
  unidades: { triple: 3, bungalow: 2, chalet: 2 } as Record<CabinTypeId, number>,
  // Para pagar por transferencia o en recepción (se edita en el panel: Contenido → Pagos).
  datosPagoAbono: "{DATOS_DE_PAGO}",
  // Llave Bre-B y URL del QR para pagar (Condiciones de pago, en el panel). Vacíos: no se muestran.
  llavePago: "",
  qrPago: "",
  // Titular legal del negocio (derechos de autor, política de privacidad). Pendientes: los da el cliente.
  razonSocial: "{RAZON_SOCIAL}",
  nit: "{NIT}",
  rnt: "89618", // número de licencia publicado en Booking
  timeZone: "America/Bogota",

  // Los tres tipos de alojamiento de Booking, con sus precios con desayuno (temporada de diciembre, antes de impuestos).
  cabins: {
    triple: {
      id: "triple",
      name: "Habitación Triple",
      full: "Habitación Triple",
      couple: 226000,
      extra: 0,
      max: 2,
      tiers: { "1": 112000, "2": 226000 },
      badge: "",
      description: "Habitación con una cama doble y una individual, baño privado y desayuno americano incluido.",
      features: ["1 cama doble y 1 individual", "Baño privado", "Desayuno americano incluido"],
      photos: ["/fotos/habitacion-triple.jpg"],
    },
    bungalow: {
      id: "bungalow",
      name: "Bungalow",
      full: "Bungalow",
      couple: 249000,
      extra: 0,
      max: 2,
      badge: "",
      description: "Bungalow entero de dos dormitorios con baño en la habitación, vista al jardín y desayuno americano incluido.",
      features: ["Dormitorio 1: 1 cama doble", "Dormitorio 2: 1 cama doble y 1 individual", "Baño en la habitación", "Desayuno americano incluido"],
      photos: ["/fotos/bungalow-exterior.jpg", "/fotos/bungalow-interior.jpg"],
    },
    chalet: {
      id: "chalet",
      name: "Chalet de montaña",
      full: "Chalet de montaña",
      couple: 468000,
      extra: 0,
      max: 3,
      tiers: { "2": 468000, "3": 450000 },
      badge: "Vista al nevado",
      description: "Chalet de montaña entero con vista al Nevado del Ruiz, terraza, TV de pantalla plana y desayuno americano incluido.",
      features: ["1 cama individual y 2 camas dobles", "Vista a la montaña y al jardín", "Terraza", "TV de pantalla plana", "Baño en la habitación"],
      photos: ["/fotos/domo-interior-vista.jpg", "/fotos/domo-exterior.jpg", "/fotos/domo-interior-sillas.jpg", "/fotos/domos-verde-y-cafe.jpg"],
    },
  } as Record<CabinTypeId, Cabin>,
  checkIn: "3:00 p. m. a 6:00 p. m.",
  checkOut: "1:00 p. m.",
  checkInStart: "15:00",
  checkInEnd: "18:00",
  checkOutTime: "13:00",
  depositPct: 30,
  // Villa Lore no admite mascotas: el sitio no ofrece la opción al reservar.
  petsAllowed: false,

  policies: [
    { q: "Confirmación de la reserva", a: "Para confirmar tu reserva se requiere un abono del 30 % del valor total. Este abono no es reembolsable." },
    { q: "Horarios", a: "Llegada de 3:00 p. m. a 6:00 p. m. Salida de 8:00 a. m. a 1:00 p. m." },
    { q: "Documento de identidad", a: "Todo huésped debe presentar su documento de identidad físico al llegar." },
    { q: "Niños", a: "Se admiten niños de cualquier edad. No hay cunas ni camas supletorias." },
    { q: "Mascotas", a: "No se admiten mascotas." },
    { q: "No fumadores", a: "No se puede fumar en los alojamientos." },
    { q: "Pagos en la finca", a: "En la finca solo se reciben pagos en efectivo." },
    { q: "Responsabilidad", a: "No nos hacemos responsables por condiciones climáticas, objetos personales ni vehículos." },
  ] as Policy[],
};

export const fallbackCabins = Object.values(config.cabins);

// "Cabaña Bungalow" → "Bungalow"
export const shortCabinName = (full: string) => full.replace(/^Alojamiento\s+/i, "");

export const isMockApi = process.env.NEXT_PUBLIC_USE_MOCK_API === "1";
