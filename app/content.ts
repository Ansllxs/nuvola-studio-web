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
    description: "Diseñamos un sitio que cuenta cómo Bioenergy lleva la energía solar a hogares y negocios de Costa Rica.",
    story: "Una verdulería en Nicoya y una casa en Atenas tienen algo en común. El equipo de Bioenergy instaló paneles solares en ambos techos. Esta empresa costarricense diseña e instala sistemas de energía solar en todo el país, incluso en comunidades de difícil acceso.",
    storyTitle: "La historia detrás de cada techo",
    detail: "Diseñamos el sitio alrededor de las instalaciones de Bioenergy. En la galería, cada foto va acompañada de la ubicación y los datos del sistema. Si estás pensando en instalar paneles, podés empezar por un proyecto parecido al tuyo.",
    galleryTitle: "El trabajo de Bioenergy",
    cover: "/media/Bioenergy-aprobado-Home.webp",
    preview: "/media/bioenergy-desktop.jpg",
    previewSize: { width: 1280, height: 720 },
    compact: "/media/bioenergy-mobile.jpg",
    compactLabel: "Portada de energía solar con acceso a la cotización desde el celular",
    gallery: [
      { file: "Bioenergy-aprobado-Home.webp", label: "Energía solar", note: "Desde la portada podés explorar los sistemas disponibles o pedir una evaluación para tu propiedad.", width: 420, height: 831 },
      { file: "Bioenergy-aprobado-About.webp", label: "El equipo", note: "La empresa cuenta su trayectoria en el país y cómo combina paneles y baterías para almacenar energía.", width: 420, height: 710 },
      { file: "Bioenergy-aprobado-Casos.webp", label: "Instalaciones", note: "Las fotos de cada propiedad muestran dónde se instalaron los paneles y cuánto espacio ocupan.", width: 420, height: 670 },
    ],
  },
  {
    slug: "coeli",
    name: "COELI Barber Club",
    description: "Desarrollamos la web de COELI para que podás conocer la barbería, elegir tu corte y reservar con tu barbero.",
    story: "En COELI, el corte, el perfilado de barba y el arreglo de cejas son parte de un mismo ritual. Cada cliente decide si pasa por un retoque o se queda para la experiencia completa.",
    storyTitle: "Antes de sentarte en la silla",
    detail: "Desarrollamos un sistema de reservas que te muestra cuánto cuesta cada opción y cuánto tiempo necesitás. Si ya sabés lo que querés, podés reservar desde la portada. Si es tu primera visita, podés ver el trabajo de la barbería y decidir con calma.",
    galleryTitle: "Una cita en COELI",
    cover: "/media/coeli-cover.webp",
    preview: "/media/coeli-cover.webp",
    previewSize: { width: 926, height: 550 },
    compact: "/media/coeli-mobile.webp",
    compactLabel: "Opciones de corte y barba con acceso a la reserva en celular",
    gallery: [
      { file: "coeli-cover.webp", label: "La barbería", note: "La portada combina el negro y el dorado de COELI con una foto del barbero trabajando en el local.", width: 926, height: 550 },
      { file: "02-COELI-Web.webp", label: "Tu corte", note: "Compará precios y duración, y revisá qué incluye cada combinación.", width: 1080, height: 1350, crop: { x: 577, y: 294, width: 424, height: 860 } },
      { file: "03-COELI-Web.webp", label: "Tu horario", note: "Elegí el día y buscá una hora que te sirva entre los espacios disponibles.", width: 1080, height: 1350, crop: { x: 577, y: 294, width: 424, height: 860 } },
      { file: "04-COELI-Web.webp", label: "Tu cita", note: "Antes de confirmar, revisá el barbero, la hora y el precio en una sola pantalla.", width: 1080, height: 1350, crop: { x: 567, y: 201, width: 425, height: 860 } },
    ],
  },
  {
    slug: "morpho",
    name: "Morpho Adventures",
    description: "Diseñamos la web de Morpho para que quienes visitan La Fortuna puedan elegir excursiones y planear su viaje.",
    story: "Hay quienes llegan a La Fortuna con ganas de remar en el lago Arenal. Otros prefieren caminar entre las copas de los árboles. Morpho Adventures reúne esas experiencias y ayuda a cada viajero a armar su itinerario, desde los tours hasta el hospedaje.",
    storyTitle: "La Fortuna a tu ritmo",
    detail: "Diseñamos el sitio pensando en cómo elegís qué hacer cuando todavía no conocés el lugar. La portada te muestra el paisaje y el catálogo te deja explorar por actividad. Cuando encontrás un tour que te gusta, podés hablar con Morpho por WhatsApp para reservar.",
    galleryTitle: "Un día de aventura",
    cover: "/media/morpho-home.webp",
    preview: "/media/morpho-desktop.webp",
    previewSize: { width: 1280, height: 720 },
    compact: "/media/morpho-mobile.webp",
    compactLabel: "Portada de La Fortuna y acceso a los tours desde el celular",
    gallery: [
      { file: "morpho-home.webp", label: "La Fortuna", note: "El volcán, la fauna y los ríos dan la bienvenida y te invitan a explorar la zona.", width: 1280, height: 1713, crop: { x: 0, y: 0, width: 1280, height: 1010 } },
      { file: "morpho-tours.webp", label: "Entre senderos y puentes", note: "En el catálogo podés comparar una caminata a Río Celeste con un paseo por los puentes colgantes.", width: 1280, height: 3451, crop: { x: 0, y: 0, width: 1280, height: 759 } },
      { file: "morpho-filtro.webp", label: "Por el río", note: "Al filtrar por aventuras acuáticas encontrás el paseo en balsa, su precio y qué llevar.", width: 1280, height: 1751, crop: { x: 48, y: 332, width: 598, height: 425 } },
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
