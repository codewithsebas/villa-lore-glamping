// Contenido de la página de inicio. Las fotos de cada experiencia se suben desde el panel (hueco exp-<id>).
import type { ServiceIcon } from "@/lib/service-icons";

export const EXPERIENCES = [
  {
    id: "vista",
    label: "Vista al Nevado del Ruiz",
    text: "Cada mañana el nevado aparece frente a la finca: madruga, que a eso de las 8 se esconde entre las nubes.",
  },
  { id: "glamping", label: "Glamping frente al nevado", text: "Domos, cabañas y kioskos con el páramo y el nevado a la vista." },
  { id: "animales", label: "Animales de granja", text: "Ponis, vacas y la vida de una finca agroturística." },
  { id: "sendero", label: "Sendero con sets de fotografía", text: "Corazones, mariposas, alas y molinetes para fotos originales." },
  { id: "restaurante", label: "Restaurante Los Leños", text: "Desayuno, almuerzo y cena en un ambiente familiar." },
];

// Servicios por defecto: los mismos que siembra la migración «servicios_del_sitio». Desde el panel se crean, editan,
// ocultan, ordenan y eliminan (tabla site_services); estos solo se usan si la base de datos no responde.
export const DEFAULT_SERVICES: { title: string; icon: ServiceIcon; description?: string; note?: string }[] = [
  { title: "Vista al Nevado del Ruiz", icon: "montana" },
  { title: "Desayuno americano incluido", icon: "desayuno" },
  { title: "Restaurante Los Leños", icon: "restaurante" },
  { title: "Parqueadero gratis", icon: "parqueadero" },
  { title: "Senderismo", icon: "sendero" },
  { title: "Jardín y zonas verdes", icon: "flores" },
  { title: "Terraza", icon: "sol" },
  { title: "Salón de uso común", icon: "cabana" },
  { title: "Parque infantil", icon: "parque" },
  { title: "Servicio de limpieza diario", icon: "estrella" },
  { title: "Información turística", icon: "check" },
  { title: "Alojamientos libres de humo", icon: "bosque" },
];
