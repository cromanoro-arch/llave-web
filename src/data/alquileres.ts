import type { Listing } from "./listings";

// Alquileres de departamentos en Sopocachi, Av. Arce, Plaza Avaroa, Av. 6 de Agosto y Av. 20 de Octubre,
// juntados el 05/12/2026 de InfoCasas y Facebook Marketplace. No están verificados por La Llave.
// Precio en Bs al mes: si el aviso lo da en Bs se usa ese; si lo da en USD, se pasa al TC oficial (6,96).
// Las fotos de InfoCasas se muestran desde su página (no se copian). Las de Marketplace no se pueden
// enlazar (caducan), así que esos avisos llevan el enlace para ver las fotos en Facebook.

type Fila = {
  s: "IC" | "FB"; // InfoCasas o Facebook Marketplace
  ref: string; // ruta del aviso en InfoCasas o número del aviso en Marketplace
  q: "I" | "D" | "?"; // publica: inmobiliaria, dueño directo o sin confirmar
  f: string; // fecha: actualización en InfoCasas, o día en que se vio activo en Marketplace
  donde: string; // calle o referencia
  zona?: "San Jorge" | "Sopocachi";
  d: number; // dormitorios (0 = monoambiente)
  b?: number;
  m2?: number;
  piso?: number;
  bs: number; // alquiler al mes, en Bs
  usd?: number; // si el aviso dio el precio en USD
  exp?: number; // expensas al mes en Bs (0 = incluidas)
  g?: number; // garaje
  amob?: boolean;
  asc?: boolean;
  n?: number; // cantidad de fotos del aviso
  img?: string; // primera foto (InfoCasas)
  nota?: string;
};

const HOY = "2026-12-05";
const FILAS: Fila[] = [
  // ───────────── InfoCasas ─────────────
  { s: "IC", ref: "/departamento-amoblado-y-equipado-en-alquiler-san-jorge/194689118", q: "I", f: "2026-12-01", donde: "Av. Arce esq. Belisario Salinas", zona: "San Jorge", d: 3, b: 4, m2: 130, piso: 9, bs: 7500, exp: 328, amob: true, asc: true, n: 17, img: "cdf1562701f48e70755c8a5997414de997d5f6a9.jpg", nota: "Precio ofertable · 1 dormitorio en suite · seguridad 24 h" },
  { s: "IC", ref: "/av-arce-departamento-en-alquiler/194644521", q: "I", f: "2026-11-25", donde: "Av. Arce", d: 2, b: 2, m2: 90, piso: 13, bs: 4872, usd: 700, exp: 348, g: 1, amob: true, asc: true, n: 7, img: "520263631d1d8467c12d8c5aacd32cc5bd0cfe69.jpg" },
  { s: "IC", ref: "/departamento-de-un-dormitorio-amoblado-y-equipado/194002702", q: "I", f: "2026-11-17", donde: "Av. Arce", d: 1, b: 1, m2: 50, bs: 2784, usd: 400, exp: 223, g: 1, amob: true, asc: true, n: 7, img: "14e6acbd2f5d227dcd1e0a8ea43794975c49fc0d.jpeg" },
  { s: "IC", ref: "/departamento-en-alquile-amoblado-y-equipado-en-san-jorge/194504840", q: "I", f: "2026-11-04", donde: "Av. 6 de Agosto", zona: "San Jorge", d: 1, b: 1, m2: 48, piso: 10, bs: 3800, exp: 244, amob: true, asc: true, n: 5, img: "0a9ddf687908b3240484bb120b0e7a646c76287c.jpeg" },
  { s: "IC", ref: "/departamento-amoblado-arce/194418937", q: "D", f: "2026-10-17", donde: "Edificio Cobija, Av. Arce", d: 3, b: 3, m2: 140, piso: 22, bs: 5500, exp: 0, amob: true, asc: true, n: 17, img: "99206b72fa177532eef678c72c179244abd0c52e.jpeg", nota: "2 dormitorios + estudio que sirve de 3er dormitorio · junto a la Plaza Isabel la Católica" },
  { s: "IC", ref: "/bonito-departamento-amoblado-y-equipado-en-alquiler/194333359", q: "I", f: "2026-09-29", donde: "Plaza Isabel la Católica", d: 2, b: 2, m2: 138, piso: 15, bs: 4037, usd: 580, exp: 418, g: 1, amob: true, asc: true, n: 10, img: "6ae79f82048eba3b336d867a6cac8426c4288d3d.jpg" },
  { s: "IC", ref: "/departamento-amoblado-en-alquiler-–-sopcachi-av-6-de-agosto/194232422", q: "I", f: "2026-09-09", donde: "Av. 6 de Agosto", d: 2, b: 2, m2: 100, piso: 9, bs: 4524, usd: 650, exp: 348, g: 1, amob: true, asc: true, n: 11, img: "23f955ecdada635f5b283b2568f9f6e764255fe5.jpg", nota: "Incluye parqueo y baulera" },
  { s: "IC", ref: "/exclusivo-departamento-en-alquiler/194180676", q: "I", f: "2026-08-29", donde: "Av. Arce", d: 3, b: 4, m2: 150, piso: 10, bs: 6612, usd: 950, exp: 278, g: 1, asc: true, n: 7, img: "d693cd53854202d6a1ff9190f73c9c2393176f2a.jpeg", nota: "Escritorio · solo 2 departamentos por piso" },
  { s: "IC", ref: "/departamento-amoblado-tres-dormitorios/193851164", q: "I", f: "2026-06-08", donde: "Av. Arce, cerca del Multicine", zona: "San Jorge", d: 3, b: 3, m2: 150, piso: 8, bs: 4176, usd: 600, exp: 278, g: 1, amob: true, asc: true, n: 6, img: "b3513f1159e0a6c3946374f13103ab9e1c132129.jpeg" },
  { s: "IC", ref: "/edificio-illimani/193705799", q: "D", f: "2026-05-06", donde: "Edificio Illimani, Av. Arce", zona: "San Jorge", d: 2, b: 2, m2: 100, piso: 9, bs: 3480, usd: 500, exp: 557, n: 19, img: "411f701c2fc87c71a535ebb316c7d5d8c4bee4c3.jpeg" },
  { s: "IC", ref: "/sopocachi-bello-departamento-en-alquiler/189645098", q: "I", f: "2026-05-03", donde: "Plaza Avaroa", d: 3, b: 3, m2: 160, piso: 8, bs: 8352, usd: 1200, exp: 557, g: 1, amob: true, asc: true, n: 10, img: "88e00c10344627ffbc6266e7f3810de56f15a3cf.jpeg", nota: "Los 3 dormitorios en suite" },
  { s: "IC", ref: "/departamento-de-4-dormitorios-en-alquiler-av-arce-edificio-torres-mall-/193348608", q: "I", f: "2026-02-02", donde: "Torres Mall, Av. Arce", d: 4, b: 3, m2: 147, bs: 7517, usd: 1080, g: 1, asc: true, n: 12, img: "057667600ad78dbf96a5794404fec070adc1ccac.jpeg" },
  { s: "IC", ref: "/departamento-en-alquiler-en-sopocachi-amoblado-y-equipado/193243954", q: "I", f: "2026-01-03", donde: "Sopocachi", d: 3, b: 5, m2: 197, piso: 20, bs: 9048, usd: 1300, exp: 418, g: 1, amob: true, asc: true, n: 15, img: "c269850e0b8001a17ce98ffbe2f0664429812a2a.jpeg", nota: "Los 3 dormitorios en suite · precio negociable" },
  { s: "IC", ref: "/departamento-alquiler-amoblado-y-equipado/193184660", q: "I", f: "2025-12-10", donde: "Edificio Priscila II, Av. Arce", zona: "San Jorge", d: 1, b: 1, m2: 49, piso: 14, bs: 3480, usd: 500, exp: 209, amob: true, n: 9, img: "3dc8fa44bc334ca28ce6b1022b43b0d45dc2d70f.jpg" },
  { s: "IC", ref: "/departamento-en-alquiler-de-4-dormitorios-y-un-escritorio-en-sopocachi/192607902", q: "I", f: "2025-07-07", donde: "Sopocachi", d: 4, b: 3, m2: 317, bs: 7552, usd: 1085, exp: 100, g: 1, n: 14, img: "ca8ef586adfbad44c8cdc7f37db2f2bbf4e8c289.jpg", nota: "4 dormitorios y escritorio" },
  { s: "IC", ref: "/departamento-en-alquiler-en-sopocachi-plaza-espana/192578785", q: "I", f: "2025-06-27", donde: "Plaza España", d: 2, b: 1, m2: 95, bs: 3200, exp: 0, g: 1, n: 15, img: "d73cd9303f3322c1b568512ef9d7a8af0fa3e437.jpg", nota: "Garaje y expensas incluidos" },
  { s: "IC", ref: "/hermoso-departamento-amoblado-y-equipado-en-las-torres-mall/192273949", q: "I", f: "2025-04-15", donde: "Torres Mall, Av. Arce", d: 2, b: 2, m2: 70, bs: 5000, g: 1, amob: true, asc: true, n: 16, img: "6dc4b5de3b53ff1e4ad3ca19782ee4bbe20d0725.jpg", nota: "No acepta mascotas" },
  { s: "IC", ref: "/departamento-alquiler/192021573", q: "I", f: "2025-02-14", donde: "Calle Macario Pinilla", d: 2, b: 1, m2: 52, piso: 10, bs: 4176, usd: 600, asc: true, n: 7, img: "baf2c4fa8cbd8e01941e8ccece898dd7ab3c1d6b.jpg" },
  { s: "IC", ref: "/departamento-en-alquiler-rosendo-gutierrez-casi-jaimes-freyle/191797834", q: "I", f: "2024-12-15", donde: "Rosendo Gutiérrez casi Jaimes Freyre", d: 4, b: 3, m2: 196, piso: 2, bs: 4500, exp: 0, g: 1, n: 13, img: "652fcfaec6d107753df946a0b6e05dd1d6e53645.jpg", nota: "Sin expensas · opción a compra" },
  { s: "IC", ref: "/departamento-en-alquiler-en-la-zona-de-sopocachi-sobre-la-20-de-octubre/191797847", q: "I", f: "2024-12-15", donde: "Av. 20 de Octubre", d: 2, b: 3, m2: 135, piso: 11, bs: 3500, exp: 280, g: 1, asc: true, n: 9, img: "2b127f261585fbab8f398076c2363003e481fd90.jpg", nota: "Precio negociable · garaje opcional" },
  { s: "IC", ref: "/departamento-en-alquiler-sobre-la-avenida-arce/191516119", q: "I", f: "2024-10-02", donde: "Av. Arce", d: 2, b: 2, m2: 138, piso: 20, bs: 6960, usd: 1000, exp: 360, g: 1, asc: true, n: 13, img: "6316ef8f3f68551acf109f1db0d4f75f152349b8.jpg", nota: "Solo recibe dólares" },
  { s: "IC", ref: "/departamento-en-alquiler-sobre-la-avenida-sanchez-lima-/191516059", q: "I", f: "2024-10-02", donde: "Av. Sánchez Lima", d: 3, b: 2, m2: 160, piso: 16, bs: 6264, usd: 900, exp: 345, g: 1, n: 10, img: "559732905be082a080ad1af0c726311fa6fe4b8e.jpg", nota: "Solo recibe dólares" },
  { s: "IC", ref: "/departamento-en-alquiler-en-las-torres-mall/191516019", q: "I", f: "2024-10-02", donde: "Torres Mall, Plaza Isabel la Católica", d: 3, b: 4, m2: 150, piso: 14, bs: 4524, usd: 650, g: 1, n: 10, img: "0931dcddff9054fcbcb1408905823f99c3bd9663.jpg" },
  { s: "IC", ref: "/departamento-en-alquiler-en-la-av-6-de-agosto-sopocachi/191192968", q: "I", f: "2024-08-03", donde: "Av. 6 de Agosto", d: 4, b: 3, m2: 160, piso: 8, bs: 4176, usd: 600, exp: 300, g: 1, n: 14, img: "1457aab39471a0b0540087b085fa25d9c4a426de.jpg", nota: "Precio negociable · seguridad 24 h" },
  { s: "IC", ref: "/departamento-en-alquiler-sopocachi/191084996", q: "I", f: "2024-07-03", donde: "Sopocachi, 1er piso", d: 3, b: 2, m2: 120, piso: 1, bs: 3000, exp: 125, n: 9, img: "6730b3ce13b7b011d8b8795e1e5cb1a5e350f3cb.jpg", nota: "Garaje opcional Bs 300 · sin ascensor ni gas domiciliario" },
  { s: "IC", ref: "/departamento-nuevo-en-alquiler-en-la-6-de-agosto/190127717", q: "I", f: "2023-01-19", donde: "Av. 6 de Agosto", d: 2, b: 2, m2: 75, piso: 3, bs: 3480, usd: 500, exp: 400, n: 8, img: "860b90b04ff67866fac52b01efdb636b54afa816.jpeg", nota: "Parqueo aparte Bs 400" },
  { s: "IC", ref: "/sopocachi-departamento-en-alquiler-plaza-adela-zamudio-sotomayor/185698700", q: "I", f: "2022-08-19", donde: "Plaza Adela Zamudio", d: 3, b: 3, m2: 190, bs: 3100, g: 1, asc: true, n: 10, img: "4d226fd761b4503d5644334dcb4b10808ab6e970.jpg" },
  { s: "IC", ref: "/sopocachi-departamento-en-alquiler/185698655", q: "I", f: "2022-08-19", donde: "Presbítero Medina, a una cuadra de la Plaza Avaroa", d: 3, b: 1, m2: 90, piso: 3, bs: 3000, g: 1, n: 5, img: "6ab44e894786344d732e5f499f5bfadb77770cd8.jpg" },
  { s: "IC", ref: "/sopocachi-departamento-en-alquiler-amoblado-y-totalmente-equipado/185698621", q: "I", f: "2022-08-19", donde: "Av. 20 de Octubre y Pinilla", d: 2, b: 2, m2: 150, bs: 4524, usd: 650, g: 1, amob: true, n: 15, img: "d984b7fb3c442159a2ff79ad9f8cfe621044ecd3.jpg" },
  { s: "IC", ref: "/departamento-en-alquiler/185854332", q: "I", f: "2022-08-19", donde: "Capitán Ravelo, Edificio Alicante", d: 1, b: 1, piso: 5, bs: 2436, usd: 350, n: 5, img: "c5646baf5ae99f16ee7fa09775706d2c98b3afbf.jpg" },
  { s: "IC", ref: "/sopocachi-garzonier-en-alquiler-calle-rosendo-gutierrez-duplex/185698633", q: "I", f: "2022-08-19", donde: "Calle Rosendo Gutiérrez", d: 1, b: 1, piso: 1, bs: 1500, g: 1, n: 8, img: "956a807094e76ed7170122afbb20a16443e11e49.jpg", nota: "Garzonier dúplex" },
  { s: "IC", ref: "/avenida-arce-departamento-alquiler-us-550/185607953", q: "I", f: "2022-08-19", donde: "Av. Arce, cerca del Multicine", zona: "San Jorge", d: 2, b: 2, m2: 83, piso: 12, bs: 3828, usd: 550, n: 5, img: "37f1c234a75f766f753e5648c4f38f5d04601638.jpg" },
  { s: "IC", ref: "/departamento-finamete-amoblado-en-av-arce/185471983", q: "D", f: "2021-05-19", donde: "Av. Arce esq. Pinilla", d: 2, b: 2, m2: 69, piso: 10, bs: 3967, usd: 570, exp: 244, amob: true, asc: true, n: 15, img: "42bf341e524550358deb03d0d975b75afea92477.jpg" },
  { s: "IC", ref: "/avenida-arce-departamento-alquiler/185984925", q: "D", f: "2021-05-19", donde: "Av. Arce, frente a la Embajada de EE. UU.", d: 2, b: 2, m2: 70, piso: 3, bs: 3480, usd: 500, exp: 278, asc: true, n: 5, img: "122da9341e11605b4f075a70062891f1657f761a.jpg" },
  { s: "IC", ref: "/plata-baja-departamento-amoblado/185683878", q: "D", f: "2021-05-19", donde: "Sopocachi, planta baja", d: 2, b: 2, m2: 80, bs: 3480, usd: 500, exp: 348, amob: true, n: 4, img: "e839c13ec8bb0ea2332e5f5db41493b59bb47309.jpg" },
  { s: "IC", ref: "/departamento/185843645", q: "D", f: "2021-05-19", donde: "Av. 20 de Octubre", d: 3, b: 2, m2: 95, piso: 2, bs: 3480, usd: 500, g: 1, n: 7, img: "bd4742de59748066aec72a9dd98cce127c8cdf22.jpg", nota: "1 dormitorio en suite" },

  // ───────────── Facebook Marketplace (vistos activos el 05/12/2026) ─────────────
  { s: "FB", ref: "1193719399837372", q: "?", f: HOY, donde: "Plaza Avaroa", d: 3, bs: 4500, exp: 0, amob: true, nota: "Listo para mudarse" },
  { s: "FB", ref: "1752580963252858", q: "?", f: HOY, donde: "A 2 cuadras del Mercado Sopocachi", d: 2, bs: 5500, exp: 150, amob: true },
  { s: "FB", ref: "1700179261690599", q: "?", f: HOY, donde: "A 2 cuadras del Mercado Sopocachi", d: 2, b: 2, m2: 110, bs: 4500, nota: "2 dormitorios + escritorio" },
  { s: "FB", ref: "1180342884456631", q: "?", f: HOY, donde: "Sopocachi", d: 2, b: 2, bs: 4000 },
  { s: "FB", ref: "1120689137438394", q: "?", f: HOY, donde: "Sopocachi, a estrenar", d: 1, bs: 3400, nota: "Edificio nuevo, varias unidades" },
  { s: "FB", ref: "1053213984306709", q: "?", f: HOY, donde: "Av. 20 de Octubre", d: 3, b: 3, bs: 3700, g: 1, nota: "1 dormitorio en suite · gas domiciliario · ofertable" },
  { s: "FB", ref: "1707076527786325", q: "?", f: HOY, donde: "Av. Arce, cerca del Multicine", zona: "San Jorge", d: 2, b: 1, m2: 60, bs: 3600, exp: 330, nota: "Ofertable" },
  { s: "FB", ref: "1763649608705362", q: "?", f: HOY, donde: "Cerca de la Plaza Avaroa", d: 1, bs: 2300 },
  { s: "FB", ref: "1472108181093214", q: "?", f: HOY, donde: "Av. Arce", d: 3, m2: 135, bs: 4500, exp: 360, g: 1 },
  { s: "FB", ref: "1210743151278570", q: "?", f: HOY, donde: "Av. 6 de Agosto, a pasos de la Embajada de EE. UU.", d: 4, b: 4, piso: 2, bs: 5200, g: 1 },
  { s: "FB", ref: "1180799100970133", q: "?", f: HOY, donde: "Av. Arce, Plaza Isabel la Católica", d: 3, m2: 115, piso: 2, bs: 4880, g: 1, nota: "Balcón con vista a la plaza · sol de mañana" },
  { s: "FB", ref: "1644077863825875", q: "?", f: HOY, donde: "Calle Ricardo Mujica, Plaza Adela Zamudio", d: 3, b: 2, bs: 4000, exp: 250 },
  { s: "FB", ref: "1386263353011127", q: "?", f: HOY, donde: "Alto Sopocachi, cerca del Subsidio", d: 3, b: 2, piso: 1, bs: 3200, nota: "Para vivienda u oficina" },
  { s: "FB", ref: "2159042688020469", q: "?", f: HOY, donde: "Av. Sánchez Lima, entre Ecuador y Aspiazu", d: 2, b: 2, bs: 2900, exp: 250, nota: "Roperos empotrados" },
  { s: "FB", ref: "1018289494655690", q: "?", f: HOY, donde: "Plaza Isabel la Católica", d: 2, b: 1, bs: 6500, amob: true, nota: "Amoblado y equipado" },
  { s: "FB", ref: "1455328419561445", q: "?", f: HOY, donde: "Calle Carlos Medina Celi", d: 2, b: 1, bs: 3000 },
  { s: "FB", ref: "2685246745262085", q: "?", f: HOY, donde: "Calle Carlos Medina Celi, 5º piso", d: 2, b: 1, piso: 5, bs: 2800 },
  { s: "FB", ref: "2196008397977436", q: "?", f: HOY, donde: "Sopocachi, piso 8", d: 1, m2: 46, piso: 8, bs: 3900, amob: true },
  { s: "FB", ref: "1675010190926100", q: "?", f: HOY, donde: "Av. 6 de Agosto, altura del cine", d: 2, b: 2, bs: 4000 },
  { s: "FB", ref: "1836164111100644", q: "?", f: HOY, donde: "Plaza Avaroa", d: 3, b: 2, m2: 78, bs: 4200, nota: "Un departamento por piso" },
  { s: "FB", ref: "1025232727329161", q: "?", f: HOY, donde: "Av. Ecuador, piso 8", d: 1, b: 2, m2: 63, piso: 8, bs: 3500, amob: true, nota: "Muy soleado" },
  { s: "FB", ref: "1041082695647672", q: "?", f: HOY, donde: "Av. 20 de Octubre casi J. J. Pérez", d: 2, b: 2, m2: 120, bs: 3500, exp: 350, g: 1, nota: "2 dormitorios + escritorio" },
  { s: "FB", ref: "1664858245051335", q: "?", f: HOY, donde: "Alto Sopocachi, cerca del Subsidio", d: 3, b: 2, bs: 2500, g: 1, nota: "Entrega inmediata · gas domiciliario" },
  { s: "FB", ref: "1601789014855840", q: "?", f: HOY, donde: "Av. 6 de Agosto", d: 3, bs: 6612, nota: "Moderno · 1 dormitorio en suite" },
  { s: "FB", ref: "1393963412793315", q: "?", f: HOY, donde: "Av. 6 de Agosto y Campos, Edificio Concordia", zona: "San Jorge", d: 1, b: 1, m2: 64, piso: 8, bs: 2500, exp: 355, g: 1 },
  { s: "FB", ref: "2148983452339956", q: "?", f: HOY, donde: "Av. 6 de Agosto", d: 2, b: 2, bs: 4000, nota: "2 dormitorios + escritorio · también para oficina" },
  { s: "FB", ref: "1715262176944860", q: "?", f: HOY, donde: "Entre calle Pinilla y Av. 6 de Agosto", d: 2, b: 2, bs: 3800 },
  { s: "FB", ref: "1645097679921691", q: "?", f: HOY, donde: "Av. 6 de Agosto", d: 0, m2: 41, bs: 2800, exp: 280, g: 1, nota: "Monoambiente moderno" },
  { s: "FB", ref: "2605331426582292", q: "?", f: HOY, donde: "Av. 6 de Agosto, San Jorge", zona: "San Jorge", d: 2, b: 2, bs: 4000, amob: true, nota: "Semi-amoblado · dos cocinas" },
  { s: "FB", ref: "1779365096390845", q: "?", f: HOY, donde: "Av. 6 de Agosto", d: 2, b: 2, bs: 4000, exp: 120 },
  { s: "FB", ref: "1289828826467645", q: "?", f: HOY, donde: "Av. 20 de Octubre, entre Castrillo y Landaeta", d: 3, m2: 98, bs: 3700, exp: 280, nota: "A estrenar · piso alto, sol todo el día" },
  { s: "FB", ref: "1393585388767134", q: "?", f: HOY, donde: "Av. 20 de Octubre, piso 17", d: 2, b: 3, piso: 17, bs: 3300, g: 1, nota: "Vista a la ciudad" },
  { s: "FB", ref: "1946116576063994", q: "?", f: HOY, donde: "Guachalla y 20 de Octubre, a 2 cuadras de la Plaza Avaroa", d: 4, m2: 152, bs: 6000, g: 1, amob: true },
  { s: "FB", ref: "1805190467469269", q: "?", f: HOY, donde: "Guachalla y 20 de Octubre, a 2 cuadras de la Plaza Avaroa", d: 3, b: 2, piso: 9, bs: 4500, amob: true },
  { s: "FB", ref: "1470300501210957", q: "?", f: HOY, donde: "Av. Arce, acceso independiente", d: 2, b: 1, bs: 3000, g: 1, amob: true },
  { s: "FB", ref: "1398671875810678", q: "?", f: HOY, donde: "Av. Arce, con terraza", d: 2, m2: 100, bs: 2300, nota: "Con terraza" },
  { s: "FB", ref: "1438197894939084", q: "?", f: HOY, donde: "Av. Arce, San Jorge", zona: "San Jorge", d: 1, bs: 4500, amob: true, nota: "Balcón privado" },
  { s: "FB", ref: "1585258099954716", q: "?", f: HOY, donde: "Av. Arce, San Jorge", zona: "San Jorge", d: 3, m2: 270, bs: 6800, exp: 0, g: 1, nota: "De lujo · incluye expensas de Bs 1.200" },
  { s: "FB", ref: "4664550520532251", q: "D", f: HOY, donde: "Sopocachi bajo, calle Presbítero Medina", d: 2, m2: 90, bs: 2500, nota: "El propietario dice: sin intermediarios" },
  { s: "FB", ref: "2355756341925354", q: "?", f: HOY, donde: "Av. Arce", d: 1, b: 2, bs: 4100, amob: true, nota: "Totalmente equipado" },
  { s: "FB", ref: "1507239762469706", q: "?", f: HOY, donde: "Av. Arce, cerca de la Plaza Isabel la Católica", d: 3, b: 1, m2: 82, bs: 3400, exp: 198 },
  { s: "FB", ref: "2475401139897026", q: "?", f: HOY, donde: "Edificio Illimani, Av. Arce, piso 12", zona: "San Jorge", d: 2, b: 2, m2: 105, piso: 12, bs: 6700, g: 1, amob: true, nota: "Frente a la Embajada de EE. UU." },
  { s: "FB", ref: "1776242230102304", q: "?", f: HOY, donde: "A pasos de la Plaza Lira", d: 3, b: 3, piso: 2, bs: 3000, nota: "1 dormitorio en suite" },
  { s: "FB", ref: "1801864107754552", q: "?", f: HOY, donde: "Av. Ecuador, a 2 cuadras de la Plaza Avaroa", d: 2, b: 2, m2: 83, bs: 3500, exp: 310 },
  { s: "FB", ref: "1226042509748090", q: "?", f: HOY, donde: "Sopocachi", d: 3, b: 3, m2: 129, bs: 3800, nota: "Luminoso" },
  { s: "FB", ref: "1139959685453187", q: "?", f: HOY, donde: "Cerca de la Plaza España y la Plaza Avaroa", d: 1, m2: 40, bs: 2300 },
];

const IMG = "https://cdn1.infocasas.com.uy/repo/img/";
const fmt = (n: number) => n.toLocaleString("es-BO");
const tipo = (d: number) => (d === 0 ? "Monoambiente" : d === 1 ? "Depto de 1 dormitorio" : `Depto de ${d} dormitorios`);

export const alquileres: Listing[] = FILAS.map((x, i) => {
  const zona = x.zona ?? "Sopocachi";
  const specs = [
    [x.m2 && `${x.m2} m²`, x.piso && `piso ${x.piso}`].filter(Boolean).join(" · ") || "m²: consultar",
    x.d === 0 ? `Monoambiente${x.b ? ` · ${x.b} baño` : ""}` : `${x.d} dorm.${x.b ? ` · ${x.b} baño${x.b > 1 ? "s" : ""}` : ""}`,
    x.exp === 0 ? "Expensas incluidas" : x.exp ? `Expensas Bs ${fmt(x.exp)}` : "Expensas: consultar",
    [x.g ? "Garaje" : x.g === 0 ? "Sin garaje" : "", x.amob ? "Amoblado" : ""].filter(Boolean).join(" · ") || "Garaje: consultar",
  ];
  const extra = [x.nota, x.usd && `publicado en USD ${fmt(x.usd)} al mes`].filter(Boolean).join(" · ");
  return {
    id: 100 + i,
    gancho: `¿${tipo(x.d)}${x.amob ? " amoblado" : ""} en ${x.donde}?`,
    para: ["inquilino", ...(x.d >= 3 ? (["familia"] as const) : []), ...(x.bs >= 6000 ? (["lujo"] as const) : [])],
    cta: "Quiero verlo",
    type: "Departamento",
    title: `${tipo(x.d)}${x.amob ? " amoblado" : ""} · ${x.donde}`,
    city: `${zona}, La Paz`,
    price: `Bs ${fmt(x.bs)} /mes`,
    specs,
    tag: x.q === "D" ? "Dueño directo" : "Alquiler",
    hue: "",
    icon: "building",
    photos: x.n ?? 0,
    ...(extra ? { extra } : {}),
    operacion: "Alquiler",
    alquilerBs: x.bs,
    ...(x.exp !== undefined ? { expensasBs: x.exp } : {}),
    ...(x.img ? { fotos: [IMG + x.img] } : {}),
    fuente: {
      sitio: x.s === "IC" ? "InfoCasas" : "Facebook Marketplace",
      url: x.s === "IC" ? `https://www.infocasas.com.bo${x.ref}` : `https://www.facebook.com/marketplace/item/${x.ref}/`,
      publica: x.q === "D" ? "Dueño directo" : x.q === "I" ? "Inmobiliaria" : "Sin confirmar",
      actualizado: x.f,
    },
    ciudad: "La Paz",
    zona,
    dormitorios: x.d,
    ...(x.b ? { banos: x.b } : {}),
    ...(x.m2 ? { m2: x.m2 } : {}),
    ...(x.g !== undefined ? { garaje: x.g } : {}),
    ...(x.amob ? { amoblado: true } : {}),
    ...(x.asc ? { ascensor: true } : {}),
  } satisfies Listing;
});
