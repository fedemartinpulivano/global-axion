export const CONTACTO = {
  telArgentina: "011-5-228-1171",
  telArgentinaHref: "tel:+541152281171",
  telExterior: "054911-5-228-1171",
  telExteriorHref: "tel:+5491152281171",
  email: "info@globalaxion.com.ar",
  whatsapp: "5491152281171",
};

export function waLink(mensaje) {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const SERVICIOS = [
  {
    id: "conoce-a-tu-proveedor",
    numero: "01",
    titulo: "Conocé a tu proveedor",
    corta: "Informe detallado de la empresa proveedora antes de operar con ella.",
    resuelve:
      "Saber con quién vas a operar antes de comprometer una compra. Recibís un informe detallado de la actividad que realiza la empresa, su antigüedad, año de constitución, capital, representante legal, ubicación y objeto social.",
    necesita: [
      "Nombre completo de la empresa",
      "Ciudad",
      "Número de ID internacional",
    ],
    recibe: [
      "Actividad que realiza la empresa",
      "Antigüedad y año de constitución",
      "Capital de la empresa",
      "Representante legal",
      "Ubicación y objeto social",
      "Estructura accionaria y control",
      "Evaluación de confiabilidad",
      "Activos intangibles e I+D",
      "Confirmación de si es exportadora",
    ],
  },
  {
    id: "estadisticas-importacion",
    numero: "02",
    portada: "Estadísticas de importación",
    titulo: "Estadísticas de importación de Argentina",
    corta: "Analizá las importaciones del mercado argentino por producto.",
    resuelve:
      "Un servicio de información que te permite analizar las importaciones por producto y conocer información del mercado argentino vinculada a un producto específico.",
    necesita: ["Producto a analizar"],
    recibe: [
      "Información de importaciones del producto en el mercado argentino",
      "Base para analizar el mercado antes de decidir",
    ],
  },
  {
    id: "cuanto-cuesta-importar",
    numero: "03",
    portada: "Costos de importación",
    titulo: "¿Cuánto cuesta importar mi producto a Argentina?",
    corta: "Costo total de traer tu producto y costo unitario resultante.",
    resuelve:
      "Saber qué costo tiene traer un producto a Argentina y cuál sería el costo unitario por producto. El cálculo se realiza en base a la fecha de cotización solicitada.",
    necesita: [
      "Producto",
      "Posición arancelaria",
      "País de compra",
      "Precio FOB o precio del producto",
      "Condición de venta / Incoterm",
      "Volumen",
      "Peso de la mercadería",
      "Unidad de venta",
      "Lugar final de entrega / depósito final",
    ],
    recibe: [
      "Costo de traer el producto a Argentina",
      "Costo unitario por producto",
      "Cálculo en base a la fecha de cotización solicitada",
    ],
  },
  {
    id: "posicion-arancelaria",
    numero: "04",
    portada: "Posición arancelaria",
    titulo: "Conocé la posición arancelaria de la mercadería",
    corta: "Determinamos la posición arancelaria de tu mercadería.",
    resuelve:
      "Determinar la posición arancelaria de una mercadería, el punto de partida para conocer tributos y requisitos de una operación.",
    necesita: [
      "Descripción de la mercadería",
      "Uso",
      "Si se va a importar para uso personal, industrial o para comercialización",
      "Unidad de venta",
    ],
    recibe: ["Posición arancelaria de la mercadería"],
  },
  {
    id: "ferias-internacionales",
    numero: "05",
    portada: "Ferias internacionales",
    titulo: "¿Cuáles son las ferias internacionales para ir a buscar proveedores?",
    corta: "Guía clara y definida de ferias según tu producto o rubro.",
    resuelve:
      "Encontrar una guía clara y definida de ferias internacionales donde buscar proveedores. Global Axion te orienta sobre qué feria visitar según el producto o rubro.",
    necesita: ["Producto o rubro"],
    recibe: ["Guía de ferias internacionales orientada a tu producto o rubro"],
  },
  {
    id: "busqueda-proveedores",
    numero: "06",
    portada: "Búsqueda de proveedores",
    titulo: "Búsqueda de potenciales proveedores para mi producto",
    corta: "Listado de potenciales proveedores para un producto determinado.",
    resuelve:
      "Buscar un listado de potenciales proveedores para un producto determinado, para que empieces la negociación con opciones concretas.",
    necesita: [
      "Producto buscado",
      "Descripción",
      "Información relevante",
      "Canal de comercialización",
      "Cantidad estimada de compra",
    ],
    recibe: ["Listado de potenciales proveedores"],
  },
  {
    id: "agenda-entrevistas",
    numero: "07",
    titulo: "Agenda de entrevistas",
    corta: "Viajá con reuniones ya pactadas con proveedores.",
    resuelve:
      "Si estás planificando viajar a una feria o ciudad para conocer proveedores, preparamos una agenda de reuniones previa a tu viaje.",
    necesita: [
      "Producto",
      "Fechas del viaje",
      "Cantidad estimada de compra",
      "Dónde se alojará",
    ],
    recibe: ["Agenda de entrevistas"],
  },
];

export const OBJETIVOS = [
  "Buscar oportunidades en el exterior para ampliar su catálogo de productos y conocer costos de materias primas relacionadas con su fabricación.",
  "Ampliar su cartera de clientes en el exterior, determinar costos viables de exportación y potenciales clientes.",
  "Optimización de recursos, tanto en la gestión de aduana, bancos y servicios complementarios como agentes de carga, courrier, financiación de importaciones y exportaciones.",
  "Asesoramiento en relación a comercio exterior, entre otros, recupero de IVA, importación temporal de productos.",
  "Recupero de beneficios a la exportación.",
];
