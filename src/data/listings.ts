import type { ArquetipoId } from "./arquetipos";
import type { Ambiente } from "./ambientes";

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
  fuente?: { sitio: string; url: string; publica: "Inmobiliaria" | "Dueño directo"; actualizado: string };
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
  // ── Alquileres de 3 dormitorios en Sopocachi, Av. Arce y Plaza Avaroa, tomados de InfoCasas el 05/12/2026. ──
  // No verificados por La Llave. Si el aviso dio el precio en Bs se usa ese; si lo dio en USD, se pasa al TC oficial.
  { id: 13, gancho: "¿Mudarte con todo listo, sobre la Av. Arce?", para: ["familia", "lujo"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto amoblado de 3 dorm. en Av. Arce y Belisario Salinas", city: "Sopocachi, La Paz", price: "Bs 7.500 /mes", specs: ["130 m² · piso 9", "3 dorm. · 4 baños", "Expensas Bs 328", "Sin garaje · amoblado"], tag: "Alquiler", hue: "", icon: "building", photos: 17,
    extra: "Precio ofertable · 1 dormitorio en suite · 2 ascensores · seguridad 24 h",
    operacion: "Alquiler", alquilerBs: 7500, expensasBs: 328,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/cdf1562701f48e70755c8a5997414de997d5f6a9.jpg", "https://cdn1.infocasas.com.uy/repo/img/dec25076db2d4e8d378c2957485b86bb2755453c.jpg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/departamento-amoblado-y-equipado-en-alquiler-san-jorge/194689118", publica: "Inmobiliaria", actualizado: "2026-12-01" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 4, m2: 130, garaje: 0, amoblado: true, ascensor: true },
  { id: 14, gancho: "¿Piso 22 con vista a toda la ciudad, y tratando con el dueño?", para: ["familia", "lujo"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto amoblado en el Edificio Cobija, Av. Arce", city: "Sopocachi, La Paz", price: "Bs 5.500 /mes", specs: ["140 m² · piso 22", "3 dorm. · 3 baños", "Expensas incluidas", "Sin garaje · amoblado"], tag: "Dueño directo", hue: "", icon: "building", photos: 17,
    extra: "2 dormitorios + estudio que sirve de 3er dormitorio · condominio incluido · junto a la Plaza Isabel la Católica",
    operacion: "Alquiler", alquilerBs: 5500, expensasBs: 0,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/99206b72fa177532eef678c72c179244abd0c52e.jpeg", "https://cdn1.infocasas.com.uy/repo/img/5a48d02643e741b3fef47f6a6307df52da1fe28a.jpeg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/departamento-amoblado-arce/194418937", publica: "Dueño directo", actualizado: "2026-10-17" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 3, m2: 140, garaje: 0, amoblado: true, ascensor: true },
  { id: 15, gancho: "¿Sol de mañana y tarde, y solo 2 departamentos por piso?", para: ["familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto de 3 dorm. con escritorio en Av. Arce", city: "Sopocachi, La Paz", price: "Bs 6.612 /mes", specs: ["150 m² · piso 10", "3 dorm. · 4 baños", "Expensas Bs 278", "Garaje"], tag: "Alquiler", hue: "", icon: "building", photos: 7,
    extra: "Escritorio · dependencias de servicio · calefacción · seguridad 24/7 · publicado en USD 950 al mes",
    operacion: "Alquiler", alquilerBs: 6612, expensasBs: 278,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/d693cd53854202d6a1ff9190f73c9c2393176f2a.jpeg", "https://cdn1.infocasas.com.uy/repo/img/275144e7dc2fa8193c7b60f82368b5abc3ed823e.jpeg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/exclusivo-departamento-en-alquiler/194180676", publica: "Inmobiliaria", actualizado: "2026-08-29" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 4, m2: 150, garaje: 1, ascensor: true },
  { id: 16, gancho: "¿Amoblado, piso alto y a pasos del Multicine?", para: ["familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto amoblado de 3 dorm. en Av. Arce", city: "Sopocachi, La Paz", price: "Bs 4.176 /mes", specs: ["150 m² · piso 8", "3 dorm. · 3 baños", "Expensas Bs 278", "Garaje · amoblado"], tag: "Alquiler", hue: "", icon: "building", photos: 6,
    extra: "Dormitorio principal en suite · cocina cerrada · lavandería · publicado en USD 600 al mes",
    operacion: "Alquiler", alquilerBs: 4176, expensasBs: 278,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/b3513f1159e0a6c3946374f13103ab9e1c132129.jpeg", "https://cdn1.infocasas.com.uy/repo/img/26e7bf03ff85773c43cf630e776d9a2f306cb20c.jpeg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/departamento-en-alquiler-sopocachi-amoblado/193851164", publica: "Inmobiliaria", actualizado: "2026-06-08" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 3, m2: 150, garaje: 1, amoblado: true, ascensor: true },
  { id: 17, gancho: "¿Tres suites y 197 m² amoblados en Sopocachi?", para: ["lujo", "familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto amoblado de 3 suites en Sopocachi", city: "Sopocachi, La Paz", price: "Bs 9.048 /mes", specs: ["197 m² · piso 18", "3 dorm. · 5 baños", "Expensas Bs 418", "Garaje · amoblado"], tag: "Alquiler", hue: "", icon: "building", photos: 15,
    extra: "Precio negociable · estar familiar · jacuzzi · walk-in closet · publicado en USD 1.300 al mes",
    operacion: "Alquiler", alquilerBs: 9048, expensasBs: 418,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/4973057bcea5ea59bcb41866340ed01cb70c2fbc.jpeg", "https://cdn1.infocasas.com.uy/repo/img/ab9f60687438c62a886bcbb40ade63ef73e5284d.jpeg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/departamento-en-alquiler-en-sopocachi-amoblado-y-equipado/193243960", publica: "Inmobiliaria", actualizado: "2026-10-01" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 5, m2: 197, garaje: 1, amoblado: true, ascensor: true },
  { id: 18, gancho: "¿Vivir en la Plaza Avaroa, con cada dormitorio en suite?", para: ["lujo", "familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto amoblado de 3 suites en Plaza Avaroa", city: "Sopocachi, La Paz", price: "Bs 8.352 /mes", specs: ["160 m² · piso 8", "3 dorm. · 3 baños", "Expensas Bs 557", "Garaje · amoblado"], tag: "Alquiler", hue: "", icon: "building", photos: 10,
    extra: "Amoblado y equipado · gas domiciliario · cocina con comedor de diario · publicado en USD 1.200 al mes",
    operacion: "Alquiler", alquilerBs: 8352, expensasBs: 557,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/88e00c10344627ffbc6266e7f3810de56f15a3cf.jpeg", "https://cdn1.infocasas.com.uy/repo/img/40d72ad405d392f493b0d58f7a8d8509ff96a490.jpeg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/sopocachi-bello-departamento-en-alquiler/189645098", publica: "Inmobiliaria", actualizado: "2026-05-03" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 3, m2: 160, garaje: 1, amoblado: true, ascensor: true },
  { id: 19, gancho: "¿Piso 14 en las Torres Mall, frente a la Plaza Isabel la Católica?", para: ["familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto de 3 dorm. en las Torres Mall", city: "Sopocachi, La Paz", price: "Bs 4.524 /mes", specs: ["150 m² · piso 14", "3 dorm. · 4 baños", "Expensas: consultar", "Garaje"], tag: "Alquiler", hue: "", icon: "building", photos: 10,
    extra: "Dormitorio en suite · cuarto de servicio · lavandería amplia · garantía y comisión de 1 mes · publicado en USD 650 al mes",
    operacion: "Alquiler", alquilerBs: 4524,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/0931dcddff9054fcbcb1408905823f99c3bd9663.jpg", "https://cdn1.infocasas.com.uy/repo/img/45962d191ff58c6fd02ff65a36c1aea971443056.jpg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/departamento-en-alquiler-en-las-torres-mall/191516019", publica: "Inmobiliaria", actualizado: "2024-10-02" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 4, m2: 150, garaje: 1 },
  { id: 20, gancho: "¿160 m² en piso 16 sobre la Sánchez Lima?", para: ["familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto de 3 dorm. en la Av. Sánchez Lima", city: "Sopocachi, La Paz", price: "Bs 6.264 /mes", specs: ["160 m² · piso 16", "3 dorm. · 2 baños", "Expensas Bs 345", "Garaje"], tag: "Alquiler", hue: "", icon: "building", photos: 10,
    extra: "Solo recibe dólares · dormitorio en suite · gas domiciliario · publicado en USD 900 al mes",
    operacion: "Alquiler", alquilerBs: 6264, expensasBs: 345,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/559732905be082a080ad1af0c726311fa6fe4b8e.jpg", "https://cdn1.infocasas.com.uy/repo/img/2a435a3b238a96121f389b7210056d087cf24090.jpg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/departamento-en-alquiler-sobre-la-avenida-sanchez-lima/191516059", publica: "Inmobiliaria", actualizado: "2024-10-02" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 2, m2: 160, garaje: 1 },
  { id: 21, gancho: "¿Tres dormitorios en Sopocachi por Bs 3.000?", para: ["familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto de 3 dorm. en Sopocachi, 1er piso", city: "Sopocachi, La Paz", price: "Bs 3.000 /mes", specs: ["120 m² · piso 1", "3 dorm. · 2 baños", "Expensas Bs 125", "Sin garaje"], tag: "Alquiler", hue: "", icon: "building", photos: 9,
    extra: "Garaje opcional Bs 300 · sin gas domiciliario · sin ascensor",
    operacion: "Alquiler", alquilerBs: 3000, expensasBs: 125,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/6730b3ce13b7b011d8b8795e1e5cb1a5e350f3cb.jpg", "https://cdn1.infocasas.com.uy/repo/img/a5321e0cee954169e44985f2a3b4ac9920f7c59f.jpg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/departamento-en-alquiler-sopocachi/191084996", publica: "Inmobiliaria", actualizado: "2024-07-03" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 2, m2: 120, garaje: 0 },
  { id: 22, gancho: "¿A una cuadra de la Plaza Avaroa, muy soleado?", para: ["familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto de 3 dorm. en Presbítero Medina", city: "Sopocachi, La Paz", price: "Bs 3.000 /mes", specs: ["90 m² · piso 3", "3 dorm. · 1 baños", "Expensas: consultar", "Garaje"], tag: "Alquiler", hue: "", icon: "building", photos: 5,
    extra: "Cocina con despensa · muy soleado",
    operacion: "Alquiler", alquilerBs: 3000,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/6ab44e894786344d732e5f499f5bfadb77770cd8.jpg", "https://cdn1.infocasas.com.uy/repo/img/cfe23b40f6fda6e482219e752a9662388b3c4785.jpg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/sopocachi-departamento-en-alquiler/185698655", publica: "Inmobiliaria", actualizado: "2022-08-19" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 1, m2: 90, garaje: 1 },
  { id: 23, gancho: "¿190 m² frente a la Plaza Adela Zamudio?", para: ["familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto de 3 dorm. en la Plaza Adela Zamudio", city: "Sopocachi, La Paz", price: "Bs 3.100 /mes", specs: ["190 m²", "3 dorm. · 3 baños", "Expensas: consultar", "Garaje"], tag: "Alquiler", hue: "", icon: "building", photos: 10,
    extra: "Roperos empotrados · dependencia de servicio · cocina con comedor de diario",
    operacion: "Alquiler", alquilerBs: 3100,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/4d226fd761b4503d5644334dcb4b10808ab6e970.jpg", "https://cdn1.infocasas.com.uy/repo/img/04eec4d99dc20580c38f0344e0ebfc33104ad0bd.jpg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/sopocachi-departamento-en-alquiler-plaza-adela-zamudio-sotom/185698700", publica: "Inmobiliaria", actualizado: "2022-08-19" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 3, m2: 190, garaje: 1, ascensor: true },
  { id: 24, gancho: "¿Tratar directo con el dueño, sobre la 20 de Octubre?", para: ["familia"], cta: "Quiero verlo",
    type: "Departamento", title: "Depto de 3 dorm. en la Av. 20 de Octubre", city: "Sopocachi, La Paz", price: "Bs 3.480 /mes", specs: ["95 m² · piso 2", "3 dorm. · 2 baños", "Expensas: consultar", "Garaje"], tag: "Dueño directo", hue: "", icon: "building", photos: 7,
    extra: "Todos los dormitorios con closet · 1 en suite · el aviso indica gastos aparte de USD 195 · publicado en USD 500 al mes",
    operacion: "Alquiler", alquilerBs: 3480,
    fotos: ["https://cdn1.infocasas.com.uy/repo/img/bd4742de59748066aec72a9dd98cce127c8cdf22.jpg", "https://cdn1.infocasas.com.uy/repo/img/6e5c686c47d151a1cbf71d72c82cb50d5dbe2ea8.jpg"],
    fuente: { sitio: "InfoCasas", url: "https://www.infocasas.com.bo/departamento/185843645", publica: "Dueño directo", actualizado: "2021-05-19" },
    ciudad: "La Paz", zona: "Sopocachi", dormitorios: 3, banos: 2, m2: 95, garaje: 1 },
];

// Los borradores solo se ven en las vistas previas de Vercel, no en el sitio publicado
// (LLAVE_ENV se fija al compilar en next.config.ts, así funciona también en componentes de cliente).
export const listings: Listing[] = process.env.NEXT_PUBLIC_LLAVE_ENV === "production" ? todos.filter((l) => !l.draft) : todos;
