export const channels = {
  whatsapp: {
    name: "WhatsApp",
    handle: "+506 8943-1125",
    href: "https://wa.me/50689431125",
  },
  instagram: {
    name: "Instagram",
    handle: "@nuvolastudio.cr",
    href: "https://ig.me/m/nuvolastudio.cr",
  },
  facebook: {
    name: "Messenger",
    handle: "Nuvola Studio",
    href: "https://m.me/61597563686387",
  },
} as const;

export type ChannelId = keyof typeof channels;

export const studio = {
  instagram: "nuvolastudio.cr",
  email: "",
};

type Pricing = { amount: number; currency: "CRC" | "USD"; draft?: boolean } | null;

type Package = {
  id: string;
  title: string;
  description: string;
  includes: string[];
  details: { title: string; description: string }[];
  price: Pricing;
};

export const packages: Package[] = [
  {
    id: "landing",
    title: "Landing page",
    description: "Una sola página para presentar una idea y llevar a la gente a una acción concreta.",
    includes: ["Una página adaptada a celular", "Diseño y desarrollo", "Llamada a la acción"],
    details: [
      { title: "Una página con un objetivo claro", description: "Organizamos lo que ofrecés, para quién es y cuál es el siguiente paso en un solo recorrido." },
      { title: "Diseño para tu marca", description: "Definimos la jerarquía, la tipografía y el uso de tus colores antes de llevar la propuesta al navegador." },
      { title: "Celular y escritorio", description: "Adaptamos la composición y los controles a distintos tamaños de pantalla." },
      { title: "Una acción principal", description: "Conectamos la página con el canal de contacto o destino que acordemos para tu proyecto." },
    ],
    price: null,
  },
  {
    id: "sitio",
    title: "Sitio web",
    description: "Un espacio propio para contar qué hacés, mostrar tu trabajo y recibir consultas.",
    includes: ["Arquitectura de contenido", "Varias páginas a medida", "Metadatos para buscadores"],
    details: [
      { title: "Un mapa para el contenido", description: "Definimos qué información necesita su propia página y cómo se conectan las secciones." },
      { title: "Páginas con identidad propia", description: "Diseñamos las pantallas acordadas con un lenguaje visual consistente y contenido pensado para cada una." },
      { title: "Navegación en distintos dispositivos", description: "Cuidamos el menú, la lectura y los enlaces tanto en celular como en escritorio." },
      { title: "Presentación en buscadores", description: "Preparamos títulos y descripciones para las páginas incluidas en el alcance." },
    ],
    price: null,
  },
  {
    id: "medida",
    title: "Web a medida",
    description: "Un sitio con funciones específicas para facilitar algo que hoy hacés por aparte.",
    includes: ["Flujos personalizados", "Integraciones según alcance", "Pruebas del flujo principal"],
    details: [
      { title: "Una función que resuelva una tarea", description: "Partimos de lo que necesitás facilitar: una reserva, un catálogo, una consulta u otro recorrido." },
      { title: "El recorrido antes del código", description: "Definimos las pantallas, las acciones y los estados necesarios para completar esa tarea." },
      { title: "Integraciones acordadas", description: "Revisamos qué herramientas necesita conectar el sitio y delimitamos cada integración en la cotización." },
      { title: "Pruebas del flujo principal", description: "Verificamos el recorrido y sus respuestas en los escenarios definidos para el proyecto." },
    ],
    price: null,
  },
];

export function packagePrice(price: Pricing, en = false) {
  if (!price) return en ? "By quote" : "Por cotización";
  const amount = new Intl.NumberFormat(en ? "en-US" : "es-CR", { style: "currency", currency: price.currency }).format(price.amount);
  if (en) return price.draft ? `From ${amount} · estimate` : `From ${amount}`;
  return price.draft ? `Desde ${amount} · precio preliminar` : `Desde ${amount}`;
}

export const projects = [
  {
    slug: "bioenergy",
    name: "Bioenergy Solutions",
    category: "Diseño web",
    service: "Diseño",
    status: "Mockups aprobados",
    kind: "Diseño web · Mockups aprobados",
    practice: "Qué se diseñó",
    walkTitle: "De la portada a los casos",
    description: "Una propuesta web para presentar soluciones energéticas y darle espacio a los casos de la empresa.",
    detail: "El diseño organiza la oferta por tipo de solución y conecta la portada con páginas de empresa y casos. La galería muestra las composiciones aprobadas.",
    cover: "/media/Bioenergy-aprobado-Home.webp",
    preview: "/media/bioenergy-desktop.jpg",
    previewSize: { width: 1280, height: 720 },
    compact: "/media/bioenergy-mobile.jpg",
    compactLabel: "Portada del sitio en celular",
    gallery: [
      { file: "Bioenergy-aprobado-Home.webp", label: "Portada", note: "La portada organiza la oferta por tipo de solución.", width: 420, height: 831 },
      { file: "Bioenergy-aprobado-About.webp", label: "Nosotros", note: "Desde la portada se sigue hacia la página de la empresa.", width: 420, height: 710 },
      { file: "Bioenergy-aprobado-Casos.webp", label: "Casos", note: "El recorrido llega a los casos. Estas son las composiciones aprobadas.", width: 420, height: 670 },
    ],
  },
  {
    slug: "coeli",
    name: "COELI Barber Club",
    category: "Desarrollo web",
    service: "Desarrollo",
    status: "Reservas en línea",
    kind: "Desarrollo web · Reservas en línea",
    practice: "Qué se desarrolló",
    walkTitle: "De la portada a la cita",
    description: "Un sitio para conocer la barbería y reservar una cita desde la portada.",
    detail: "El flujo de reserva guía a la persona desde la selección del servicio hasta la elección de fecha y hora y la confirmación de datos.",
    cover: "/media/coeli-cover.webp",
    preview: "/media/coeli-cover.webp",
    previewSize: { width: 926, height: 550 },
    compact: "/media/coeli-mobile.webp",
    compactLabel: "Captura del flujo de reserva en celular",
    gallery: [
      { file: "coeli-cover.webp", label: "Portada del sitio", note: "La portada presenta la barbería. La reserva arranca desde ahí.", width: 950, height: 546 },
      { file: "02-COELI-Web.webp", label: "Selección de servicio", note: "El primer paso del flujo es elegir el servicio.", width: 424, height: 860, crop: "577 294 424 860" },
      { file: "03-COELI-Web.webp", label: "Selección de fecha y hora", note: "Después se elige la fecha y la hora.", width: 424, height: 860, crop: "577 294 424 860" },
      { file: "04-COELI-Web.webp", label: "Datos y confirmación", note: "El recorrido cierra con la confirmación de los datos.", width: 425, height: 860, crop: "567 201 425 860" },
    ],
  },
  {
    slug: "morpho",
    name: "Morpho Adventures",
    category: "Diseño web",
    service: "Diseño",
    status: "Prototipo",
    kind: "Diseño web · Prototipo",
    practice: "Qué se diseñó",
    walkTitle: "De la portada al tour",
    description: "Un prototipo web para descubrir tours y filtrar experiencias por tipo de actividad.",
    detail: "El prototipo conecta una portada visual con el catálogo de tours. El filtro permite acotar las opciones según la actividad que la persona quiere hacer.",
    cover: "/media/morpho-home.webp",
    preview: "/media/morpho-desktop.webp",
    previewSize: { width: 1280, height: 720 },
    compact: "/media/morpho-mobile.webp",
    compactLabel: "Portada del sitio en celular",
    gallery: [
      { file: "morpho-home.webp", label: "Portada del prototipo", note: "La portada introduce el destino y permite seguir al catálogo.", width: 1280, height: 1713 },
      { file: "morpho-tours.webp", label: "Catálogo de tours", note: "El catálogo presenta las experiencias disponibles en el prototipo.", width: 1280, height: 3451 },
      { file: "morpho-filtro.webp", label: "Filtro por actividad", note: "El filtro acota el catálogo según lo que la persona quiere hacer.", width: 1280, height: 1751 },
    ],
  },
];


export const services = [
  { id: "diseno", title: "Diseño web", description: "Estructura, dirección visual y prototipos para que la gente sepa qué hacer desde la primera pantalla.", points: ["Arquitectura de contenido", "Diseño para distintos tamaños", "Prototipos navegables"] },
  { id: "desarrollo", title: "Desarrollo web", description: "Del diseño al navegador, cuidando la navegación, la legibilidad y los tiempos de carga.", points: ["Landings y sitios web", "Navegación con teclado", "Pruebas en pantallas distintas"] },
  { id: "medida", title: "Flujos a medida", description: "Funciones web que conectan las necesidades del negocio con las acciones de sus visitantes.", points: ["Reservas y catálogos", "Formularios", "Integraciones según alcance"] },
  { id: "rediseno", title: "Rediseño web", description: "Revisamos dónde se pierde la gente y qué partes del sitio todavía cumplen su propósito.", points: ["Revisión de la web actual", "Jerarquía y navegación", "Mejoras por etapas"] },
];

export const toolkit = [
  ["Figma", "Diseño y prototipos"],
  ["Cursor", "Desarrollo"],
  ["Notion", "Planeación y documentación"],
  ["Adobe", "Edición y piezas visuales"],
];
