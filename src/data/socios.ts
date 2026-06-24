export interface Socio {
  id: number;
  nombre: string;
  tipo: "supermercado" | "mayorista" | "distribuidor" | "proveedor";
  localidad: string;
  provincia: string;
  descripcion: string;
}

export const socios: Socio[] = [
  {
    id: 1,
    nombre: "Supermercado El Ahorro",
    tipo: "supermercado",
    localidad: "Tortuguitas",
    provincia: "Buenos Aires",
    descripcion: "Cadena regional con 3 sucursales en la zona norte del GBA.",
  },
  {
    id: 2,
    nombre: "Mayorista del Norte",
    tipo: "mayorista",
    localidad: "Zárate",
    provincia: "Buenos Aires",
    descripcion: "Distribuidor mayorista con cobertura en toda la región norte bonaerense.",
  },
  {
    id: 3,
    nombre: "Distribuidora Patagónica",
    tipo: "distribuidor",
    localidad: "Bariloche",
    provincia: "Río Negro",
    descripcion: "Especializada en distribución de alimentos y bebidas en la Patagonia.",
  },
  {
    id: 4,
    nombre: "Super Chacabuco",
    tipo: "supermercado",
    localidad: "Chacabuco",
    provincia: "Buenos Aires",
    descripcion: "Supermercado líder en la localidad con más de 20 años de trayectoria.",
  },
];

export const estadisticas = [
  { valor: 35, sufijo: "+", label: "Años de Trayectoria" },
  { valor: 200, sufijo: "+", label: "Empresas Vinculadas" },
  { valor: 30, sufijo: "+", label: "Sucursales Activas" },
  { valor: 500, sufijo: "K+", label: "Consumidores Alcanzados" },
];
