import type { ArquetipoId } from "./arquetipos";
import type { Ambiente } from "./ambientes";
import { alquileres } from "./alquileres";

export type Listing = {
  id: number;
  type: "Casa" | "Departamento" | "Terreno" | "Oficina" | "Auto";
  title: string;
  city: string;
  price: string;
  specs: string[];
  tag?: string;
  photos: number;
  verified?: string;
  extra?: string;
  hue: string;
  // ── Mensaje del aviso: a quién le habla y qué lo mueve a actuar (ver src/data/arquetipos.ts) ──
  gancho: string; // pregunta que abre el aviso, en vez de "Casa a tantos"
  para: ArquetipoId[]; // el primero es el arquetipo principal
  cta: string; // texto del botón rojo

  icon: "house" | "building" | "land" | "car";
  // ── Alquileres ── (sin operacion = venta)
  operacion?: "Venta" | "Alquiler";
  alquilerBs?: number; // alquiler al mes, en Bs (si se publicó en dólares, al TC oficial)
  expensasBs?: number; // expensas al mes, en Bs, aparte del alquiler (0 = incluidas o sin expensas)
  fotos?: string[]; // enlaces a fotos; las de avisos externos se muestran desde la página original
  // De dónde sale el aviso cuando no lo publicó el dueño en La Llave.
  fuente?: { sitio: string; url: string; publica: "Inmobiliaria" | "Dueño directo" | "Sin confirmar"; actualizado: string };
  // ── Datos para el buscador (filtros). Si un dato no se sabe, se deja sin poner. ──
  ciudad: string; // como en src/data/zonas.ts: "La Paz", "El Alto", "Santa Cruz"...
  zona?: string; // barrio, como en src/data/zonas.ts: "Sopocachi", "Calacoto"...
  precioUsd?: number; // sin poner = "Precio a consultar"
  // Casas, departamentos, terrenos y oficinas
  dormitorios?: number;
  banos?: number;
  m2?: number; // superficie construida
  terrenoM2?: number; // superficie del terreno
  garaje?: number; // cuántos autos entran (0 = sin garaje)
  terraza?: boolean;
  jardin?: boolean;
  amoblado?: boolean;
  churrasquera?: boolean;
  ascensor?: boolean;
  mascotas?: boolean; // acepta mascotas
  // Ficha por ambiente (la carga el vendedor en "Publicar"; ver src/data/ambientes.ts)
  ambientes?: Ambiente[];
  niveles?: number; // plantas de la casa o del depto (dúplex = 2)
  gradas?: number; // escalones que hay que subir dentro de la vivienda o para llegar (0 = todo a nivel o con ascensor)
  // Autos
  marca?: string;
  anio?: number;
  km?: number;
  transmision?: "Automática" | "Mecánica";
  combustible?: "Gasolina" | "Diésel" | "GNV" | "Híbrido" | "Eléctrico";
  traccion?: "4x2" | "4x4";
  carroceria?: "SUV" | "Sedán" | "Camioneta" | "Hatchback" | "Vagoneta" | "Minibús" | "Coupé";
  /** Borrador: se ve en las vistas previas, pero no en el sitio publicado hasta que el dueño apruebe la ficha. */
  draft?: boolean;
};

const todos: Listing[] = [
  { id: 12, gancho: "¿Un coupé automático, cuidado y con pocos kilómetros?", para: ["primerauto"], cta: "Quiero manejarlo",
    type: "Auto", title: "Honda Civic Coupé 2018 automático", city: "La Paz", price: "Bs 150.000", specs: ["34.000 km", "Motor 2.0 i-VTEC", "Automático CVT", "Blanco, aros de aleación"], tag: "Papeles al día", hue: "from-slate-200 to-sky-100", icon: "car", photos: 5, extra: "Cámara de retroceso, climatizador y Bluetooth",
    ciudad: "La Paz", precioUsd: 21552, marca: "Honda", anio: 2018, km: 34000, transmision: "Automática", combustible: "Gasolina", traccion: "4x2", carroceria: "Coupé",
    fotos: [1, 2, 3, 4, 5].map((n) => `/avisos/honda-civic-2018/${n}.jpg`), draft: true },
  { id: 7, gancho: "¿Primer auto para la familia y no quieres sorpresas?", para: ["primerauto", "familia"], cta: "Quiero manejarla",
    type: "Auto", title: "Renault Duster 2020", city: "La Paz", price: "Precio a consultar", specs: ["40.000 km", "Modelo 2020", "Gasolina", "SUV"], tag: "Papeles al día", hue: "from-amber-200 to-rose-100", icon: "car", photos: 0, verified: "RUAT e impuestos al día",
    ciudad: "La Paz", marca: "Renault", anio: 2020, km: 40000, combustible: "Gasolina", carroceria: "SUV" },
  { id: 1, gancho: "¿Quieres que tus hijos jueguen en su propio jardín?", para: ["familia", "futbolista", "exterior"], cta: "Quiero conocerla",
    type: "Casa", title: "Casa de 3 dormitorios con jardín", city: "Equipetrol Norte, Santa Cruz", price: "USD 95.000", specs: ["220 m² terreno", "3 dorm.", "2 baños", "Garaje 2 autos"], tag: "Folio real al día", hue: "from-emerald-200 to-teal-100", icon: "house", photos: 18, verified: "Folio real y alodial al 28/10/2026", extra: "Entrega inmediata",
    ciudad: "Santa Cruz", zona: "Equipetrol Norte", precioUsd: 95000, dormitorios: 3, banos: 2, terrenoM2: 220, garaje: 2, jardin: true,
    niveles: 2, gradas: 16, ambientes: [
      { tipo: "Dormitorio principal", m2: 16, piso: 2, nota: "en suite" }, { tipo: "Dormitorio", m2: 12, piso: 2 }, { tipo: "Dormitorio", m2: 10.5, piso: 2 },
      { tipo: "Baño", m2: 6, nota: "en suite" }, { tipo: "Baño", m2: 4.5 }, { tipo: "Cocina", m2: 11 }, { tipo: "Living-comedor", m2: 34 },
      { tipo: "Lavandería", m2: 5 }, { tipo: "Jardín", m2: 60 }, { tipo: "Garaje", m2: 30 },
    ] },
  { id: 3, gancho: "¿Tienes dólares parados? Ponlos en tierra con papeles.", para: ["inversion", "exterior"], cta: "Quiero ver el lote",
    type: "Terreno", title: "Lote urbano con plano aprobado", city: "Tiquipaya, Cochabamba", price: "USD 48.000", specs: ["360 m²", "Agua y luz", "Uso residencial", "Calle asfaltada"], tag: "Plano visado", hue: "from-amber-200 to-orange-100", icon: "land", photos: 12, verified: "Plano aprobado y folio al 25/10/2026", extra: "Agua, luz y alcantarillado",
    ciudad: "Cochabamba", zona: "Tiquipaya", precioUsd: 48000, terrenoM2: 360 },
  { id: 4, gancho: "¿La ciudad de lunes a viernes y el paseo el domingo?", para: ["primerauto", "futbolista"], cta: "Quiero probarla",
    type: "Auto", title: "Suzuki Vitara 2021 automática", city: "La Paz", price: "USD 21.500", specs: ["48.000 km", "Gasolina", "4x2", "RUAT al día"], tag: "Sin gravámenes", hue: "from-rose-200 to-orange-100", icon: "car", photos: 26, verified: "RUAT sin deudas ni prenda al 01/11/2026", extra: "≈ Bs 78 de gasolina cada 100 km",
    ciudad: "La Paz", precioUsd: 21500, marca: "Suzuki", anio: 2021, km: 48000, transmision: "Automática", combustible: "Gasolina", traccion: "4x2", carroceria: "SUV" },
  { id: 5, gancho: "¿Tus hijos necesitan su cuarto y un colegio a 5 minutos?", para: ["familia", "exterior"], cta: "Quiero conocerla",
    type: "Casa", title: "Casa familiar cerca de colegios", city: "Queru Queru, Cochabamba", price: "USD 165.000", specs: ["300 m² terreno", "4 dorm.", "3 baños", "Churrasquera"], hue: "from-lime-200 to-emerald-100", icon: "house", photos: 20, verified: "Folio real e IPBI 5 gestiones al día", extra: "Cerca de 3 colegios",
    ciudad: "Cochabamba", zona: "Queru Queru", precioUsd: 165000, dormitorios: 4, banos: 3, terrenoM2: 300, garaje: 1, jardin: true, churrasquera: true,
    niveles: 2, gradas: 18, ambientes: [
      { tipo: "Dormitorio principal", m2: 20, piso: 2, nota: "con walk-in closet" }, { tipo: "Dormitorio", m2: 13, piso: 2 }, { tipo: "Dormitorio", m2: 12, piso: 2 }, { tipo: "Dormitorio", m2: 9, piso: 1 },
      { tipo: "Baño", m2: 7, nota: "en suite" }, { tipo: "Baño", m2: 5 }, { tipo: "Baño", m2: 4 }, { tipo: "Cocina", m2: 14 },
      { tipo: "Living", m2: 26 }, { tipo: "Comedor", m2: 16 }, { tipo: "Estudio", m2: 9 }, { tipo: "Dependencias de servicio", m2: 10 },
      { tipo: "Jardín", m2: 85 }, { tipo: "Garaje", m2: 15 },
    ] },
  { id: 6, gancho: "¿Tu trabajo empieza donde se acaba el asfalto?", para: ["trabajo"], cta: "Quiero probarla",
    type: "Auto", title: "Toyota Hilux 2019 diésel", city: "Santa Cruz", price: "USD 33.900", specs: ["92.000 km", "Diésel", "4x4", "Revisión mecánica"], tag: "Historial verificado", hue: "from-slate-200 to-sky-100", icon: "car", photos: 30, verified: "RUAT y chasis verificados al 31/10/2026", extra: "Inspección mecánica de 120 puntos",
    ciudad: "Santa Cruz", precioUsd: 33900, marca: "Toyota", anio: 2019, km: 92000, combustible: "Diésel", traccion: "4x4", carroceria: "Camioneta" },
];

// Los borradores solo se ven en las vistas previas de Vercel, no en el sitio publicado
// (LLAVE_ENV se fija al compilar en next.config.ts, así funciona también en componentes de cliente).
const conAlquileres: Listing[] = [...todos, ...alquileres];
export const listings: Listing[] = process.env.NEXT_PUBLIC_LLAVE_ENV === "production" ? conAlquileres.filter((l) => !l.draft) : conAlquileres;
