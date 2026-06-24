export interface Noticia {
  id: number;
  titulo: string;
  resumen: string;
  fecha: string;
  categoria: string;
  imagen: string;
  slug: string;
}

export const noticias: Noticia[] = [
  {
    id: 1,
    titulo: "Grupo 2000 cierra acuerdos estratégicos con los principales proveedores del sector",
    resumen:
      "La agrupación negoció condiciones preferenciales de precio y logística con más de 50 proveedores líderes, beneficiando directamente a todos sus socios con ahorros significativos en sus operaciones.",
    fecha: "2026-06-10",
    categoria: "Acuerdos Comerciales",
    imagen: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
    slug: "acuerdos-estrategicos-proveedores-2026",
  },
  {
    id: 2,
    titulo: "Expansión de la red: nuevas incorporaciones en el interior del país",
    resumen:
      "Durante el primer semestre del año, Grupo 2000 sumó 12 nuevos socios en Bariloche, Chacabuco y Zárate, consolidando su presencia en el interior bonaerense y la Patagonia.",
    fecha: "2026-05-22",
    categoria: "Expansión",
    imagen: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    slug: "expansion-nuevas-incorporaciones-2026",
  },
  {
    id: 3,
    titulo: "Jornada de capacitación en gestión retail para socios de la agrupación",
    resumen:
      "Más de 120 directivos y gerentes de empresas socias participaron de una intensa jornada de capacitación sobre tendencias del retail moderno, gestión por categorías y transformación digital.",
    fecha: "2026-04-15",
    categoria: "Capacitación",
    imagen: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    slug: "jornada-capacitacion-retail-2026",
  },
  {
    id: 4,
    titulo: "Lanzamiento del programa de fidelización Super 2000 con beneficios exclusivos",
    resumen:
      "La marca Super 2000 presenta su nuevo programa de fidelización para consumidores finales, una herramienta diseñada para fortalecer la relación entre los supermercados socios y sus clientes.",
    fecha: "2026-03-08",
    categoria: "Marketing",
    imagen: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=400&fit=crop",
    slug: "programa-fidelizacion-super2000-2026",
  },
  {
    id: 5,
    titulo: "Grupo 2000 celebra 39 años de trayectoria con una cena de gala institucional",
    resumen:
      "La agrupación celebró su 39° aniversario reuniendo a socios, proveedores y autoridades del sector en una gala institucional que destacó el crecimiento y los logros alcanzados durante el año.",
    fecha: "2026-02-18",
    categoria: "Institucional",
    imagen: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=400&fit=crop",
    slug: "aniversario-39-cena-gala-2026",
  },
  {
    id: 6,
    titulo: "Implementación de sistema logístico centralizado para distribución eficiente",
    resumen:
      "La agrupación puso en marcha una plataforma logística unificada que optimiza la distribución de mercadería entre socios, reduciendo tiempos de entrega y costos operativos en un 23%.",
    fecha: "2026-01-30",
    categoria: "Logística",
    imagen: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    slug: "sistema-logistico-centralizado-2026",
  },
];
