// Ficha por ambiente: los m² de cada cuarto, la cocina, el living, etc.
// La cargan los vendedores en el formulario "Publicar" y el comparador la usa para
// poner cuarto contra cuarto y cocina contra cocina.

export const AMBIENTES = [
  "Dormitorio principal",
  "Dormitorio",
  "Baño",
  "Cocina",
  "Living",
  "Comedor",
  "Living-comedor",
  "Sala de estar / TV",
  "Estudio",
  "Terraza",
  "Balcón",
  "Jardín",
  "Lavandería",
  "Dependencias de servicio",
  "Depósito",
  "Garaje",
] as const;
export type AmbienteTipo = (typeof AMBIENTES)[number];

export type Ambiente = {
  tipo: AmbienteTipo;
  m2: number;
  piso?: number; // en qué planta está (1 = planta baja)
  nota?: string; // "en suite", "con walk-in closet", "vista al Illimani"...
};

// Lo que el vendedor carga primero, en este orden (casas y departamentos).
export const AMBIENTES_SUGERIDOS: AmbienteTipo[] = ["Dormitorio principal", "Dormitorio", "Baño", "Baño", "Cocina", "Living", "Comedor"];

export type FilaAmbiente = {
  grupo: string; // "Dormitorios", "Cocina"...
  label: string; // "Dormitorio principal", "Dormitorio 2", "Baño 1"...
  a?: number; // m²
  b?: number;
  notaA?: string;
  notaB?: string;
};

// Grupos en el orden en que se muestran. "Social" junta living y comedor.
const GRUPOS: { grupo: string; tipos: AmbienteTipo[]; nombre: (i: number, total: number) => string }[] = [
  { grupo: "Dormitorios", tipos: ["Dormitorio principal", "Dormitorio"], nombre: (i) => (i === 0 ? "Dormitorio principal" : `Dormitorio ${i + 1}`) },
  { grupo: "Baños", tipos: ["Baño"], nombre: (i, t) => (t === 1 ? "Baño" : `Baño ${i + 1}`) },
  { grupo: "Cocina", tipos: ["Cocina"], nombre: (i, t) => (t === 1 ? "Cocina" : `Cocina ${i + 1}`) },
  { grupo: "Living y comedor", tipos: ["Living"], nombre: (i, t) => (t === 1 ? "Living" : `Living ${i + 1}`) },
  { grupo: "Living y comedor", tipos: ["Comedor"], nombre: (i, t) => (t === 1 ? "Comedor" : `Comedor ${i + 1}`) },
  { grupo: "Living y comedor", tipos: ["Living-comedor"], nombre: () => "Living-comedor" },
  { grupo: "Living y comedor", tipos: ["Sala de estar / TV"], nombre: (i, t) => (t === 1 ? "Sala de estar / TV" : `Sala de estar ${i + 1}`) },
  { grupo: "Otros ambientes", tipos: ["Estudio"], nombre: (i, t) => (t === 1 ? "Estudio" : `Estudio ${i + 1}`) },
  { grupo: "Otros ambientes", tipos: ["Lavandería"], nombre: () => "Lavandería" },
  { grupo: "Otros ambientes", tipos: ["Dependencias de servicio"], nombre: () => "Dependencias de servicio" },
  { grupo: "Otros ambientes", tipos: ["Depósito"], nombre: () => "Depósito" },
  { grupo: "Exteriores", tipos: ["Terraza"], nombre: (i, t) => (t === 1 ? "Terraza" : `Terraza ${i + 1}`) },
  { grupo: "Exteriores", tipos: ["Balcón"], nombre: (i, t) => (t === 1 ? "Balcón" : `Balcón ${i + 1}`) },
  { grupo: "Exteriores", tipos: ["Jardín"], nombre: () => "Jardín" },
  { grupo: "Exteriores", tipos: ["Garaje"], nombre: () => "Garaje" },
];

const suma = (xs: Ambiente[]) => xs.reduce((s, x) => s + x.m2, 0);

/**
 * Pone cada ambiente de A frente al mismo ambiente de B: el dormitorio más grande contra el
 * más grande, el segundo contra el segundo, cocina contra cocina. Si uno tiene living y comedor
 * separados y el otro un living-comedor, compara el área social sumada para que sea justo.
 */
export function compararAmbientes(A: Ambiente[], B: Ambiente[]): FilaAmbiente[] {
  const filas: FilaAmbiente[] = [];
  const de = (xs: Ambiente[], tipos: AmbienteTipo[]) =>
    xs.filter((x) => tipos.includes(x.tipo) && x.m2 > 0).sort((p, q) => (tipos.indexOf(p.tipo) - tipos.indexOf(q.tipo)) || q.m2 - p.m2);
  const social: AmbienteTipo[] = ["Living", "Comedor", "Living-comedor"];
  const mezcla = (xs: Ambiente[]) => xs.some((x) => x.tipo === "Living-comedor");
  const socialMixto = mezcla(A) !== mezcla(B) && de(A, social).length > 0 && de(B, social).length > 0;

  for (const g of GRUPOS) {
    if (socialMixto && g.tipos.some((t) => social.includes(t))) {
      if (g.tipos[0] === "Living") {
        filas.push({ grupo: g.grupo, label: "Living + comedor", a: suma(de(A, social)), b: suma(de(B, social)),
          notaA: mezcla(A) ? "Living-comedor en un solo ambiente" : "Separados", notaB: mezcla(B) ? "Living-comedor en un solo ambiente" : "Separados" });
      }
      continue;
    }
    const a = de(A, g.tipos);
    const b = de(B, g.tipos);
    const n = Math.max(a.length, b.length);
    for (let i = 0; i < n; i++) {
      filas.push({ grupo: g.grupo, label: g.nombre(i, n), a: a[i]?.m2, b: b[i]?.m2, notaA: a[i]?.nota, notaB: b[i]?.nota });
    }
  }
  return filas;
}

/** Totales por grupo, para el resumen de arriba ("Dormitorios: A 52 m² · B 47 m²"). */
export function totalesPorGrupo(A: Ambiente[], B: Ambiente[]) {
  const out: { grupo: string; a: number; b: number }[] = [];
  for (const g of ["Dormitorios", "Baños", "Cocina", "Living y comedor", "Exteriores"]) {
    const tipos = GRUPOS.filter((x) => x.grupo === g).flatMap((x) => x.tipos);
    const a = suma(A.filter((x) => tipos.includes(x.tipo)));
    const b = suma(B.filter((x) => tipos.includes(x.tipo)));
    if (a || b) out.push({ grupo: g, a, b });
  }
  return out;
}

/** Texto plano para la planilla: "Dormitorio principal 18 m² (en suite); Cocina 12 m²". */
export const ambientesATexto = (xs: { tipo: string; m2: string | number; nota?: string }[]) =>
  xs.filter((x) => Number(x.m2) > 0).map((x) => `${x.tipo} ${x.m2} m²${x.nota ? ` (${x.nota})` : ""}`).join("; ");
