"use client";
import { useMemo, useState } from "react";
import { listings, type Listing } from "@/data/listings";
import { submitForm } from "@/lib/submit";
import { ambientesATexto } from "@/data/ambientes";
import AmbientesEditor, { aAmbientes, desdeAmbientes, type AmbEdit } from "./AmbientesEditor";
import AmbientesVS from "./AmbientesVS";

// Comparador "VS" de autos y de inmuebles (casas, departamentos, terrenos, oficinas).
// El comprador elige un aviso de La Llave o pega el enlace de cualquier aviso (Marketplace,
// grupos, otra página) y llena los datos que ve. Comparamos solo con esos datos: no inventamos
// consumos, precios de zona ni opiniones. El "informe VS" completo lo arma el equipo por WhatsApp.

const DOLAR = 6.96;
const ANIO = new Date().getFullYear();
// Cuota de referencia: 20 % de inicial, 6 % anual, 20 años (crédito de vivienda social típico).
const CREDITO = { inicial: 0.2, tasa: 0.06, anios: 20 };
const fmt = (n: number) => n.toLocaleString("es-BO", { maximumFractionDigits: 0 });
const num = (s: string) => {
  const n = Number(String(s).replace(/[^\d]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : undefined;
};
const usdDe = (precio: string, moneda: "USD" | "Bs") => {
  const p = num(precio);
  return p === undefined ? undefined : moneda === "USD" ? p : p / DOLAR;
};
const cls = "field py-2 text-sm placeholder:text-ink-mute";

type Modo = "auto" | "inmueble";

// ─────────────────────────── Autos ───────────────────────────

type Auto = {
  origen: string;
  enlace: string;
  nombre: string;
  anio: string;
  km: string;
  precio: string;
  moneda: "USD" | "Bs";
  combustible: string;
  transmision: string;
  traccion: string;
  papeles: string;
};
const autoVacio: Auto = { origen: "enlace", enlace: "", nombre: "", anio: "", km: "", precio: "", moneda: "USD", combustible: "", transmision: "", traccion: "", papeles: "" };
const autos = listings.filter((l) => l.type === "Auto");

function autoDesde(id: string): Auto {
  const l = autos.find((a) => String(a.id) === id);
  if (!l) return { ...autoVacio };
  return {
    origen: id, enlace: "", nombre: l.title,
    anio: l.anio ? String(l.anio) : "", km: l.km !== undefined ? String(l.km) : "",
    precio: l.precioUsd ? String(l.precioUsd) : "", moneda: "USD",
    combustible: l.combustible ?? "", transmision: l.transmision ?? "", traccion: l.traccion ?? "",
    papeles: l.verified ? `Sí: ${l.verified}` : "",
  };
}

// ───────────────────── Casas, deptos, terrenos ─────────────────────

const EXTRAS = ["Jardín", "Terraza", "Churrasquera", "Ascensor", "Amoblado", "Acepta mascotas"] as const;
type Inmueble = {
  origen: string;
  enlace: string;
  nombre: string;
  tipo: string;
  zona: string;
  precio: string;
  moneda: "USD" | "Bs";
  m2: string;
  terreno: string;
  dorm: string;
  banos: string;
  garaje: string;
  expensas: string; // Bs al mes
  extras: string[];
  papeles: string;
  op: "Venta" | "Alquiler"; // en Alquiler, el precio es por mes
  foto: string;
  ambientes: AmbEdit[]; // m² de cada ambiente (ficha por ambiente)
  niveles: string;
  gradas: string;
};
const inmVacio: Inmueble = { origen: "enlace", enlace: "", nombre: "", tipo: "", zona: "", precio: "", moneda: "USD", m2: "", terreno: "", dorm: "", banos: "", garaje: "", expensas: "", extras: [], papeles: "", op: "Venta", foto: "", ambientes: [], niveles: "", gradas: "" };
const inmuebles = listings.filter((l) => l.type !== "Auto");

function inmDesde(id: string): Inmueble {
  const l = inmuebles.find((a) => String(a.id) === id);
  if (!l) return { ...inmVacio };
  const extras: string[] = [];
  const marca: [keyof Listing, string][] = [["jardin", "Jardín"], ["terraza", "Terraza"], ["churrasquera", "Churrasquera"], ["ascensor", "Ascensor"], ["amoblado", "Amoblado"], ["mascotas", "Acepta mascotas"]];
  marca.forEach(([k, v]) => l[k] && extras.push(v));
  const s = (n?: number) => (n !== undefined ? String(n) : "");
  return {
    origen: id, enlace: "", nombre: l.title, tipo: l.type, zona: [l.zona, l.ciudad].filter(Boolean).join(", "),
    ...(l.operacion === "Alquiler" ? { precio: s(l.alquilerBs), moneda: "Bs" as const } : { precio: s(l.precioUsd), moneda: "USD" as const }), m2: s(l.m2), terreno: s(l.terrenoM2), dorm: s(l.dormitorios), banos: s(l.banos), garaje: s(l.garaje),
    expensas: l.expensasBs !== undefined ? String(l.expensasBs) : (l.specs.find((x) => /expensas/i.test(x)) ?? "").replace(/[^\d]/g, ""), extras,
    papeles: l.verified ? `Sí: ${l.verified}` : l.fuente ? `No: aviso de ${l.fuente.sitio}${l.fuente.publica !== "Sin confirmar" ? ` (${l.fuente.publica.toLowerCase()})` : ""}` : "",
    op: l.operacion ?? "Venta", foto: l.fotos?.[0] ?? "",
    ambientes: desdeAmbientes(l.ambientes), niveles: s(l.niveles), gradas: s(l.gradas),
  };
}

function cuotaMensualBs(usd?: number) {
  if (usd === undefined) return undefined;
  const prestamo = usd * (1 - CREDITO.inicial) * DOLAR;
  const i = CREDITO.tasa / 12;
  const n = CREDITO.anios * 12;
  return (prestamo * i) / (1 - Math.pow(1 + i, -n));
}

// ───────────────────────── Filas y barras ─────────────────────────

type Fila = {
  label: string;
  a: string;
  b: string;
  va?: number; // valores numéricos para dibujar barras
  vb?: number;
  mejor?: "menor" | "mayor"; // qué conviene
  nota?: string;
};

const gana = (f: Fila): "A" | "B" | undefined => {
  if (!f.mejor || f.va === undefined || f.vb === undefined || f.va === f.vb) return undefined;
  const aMenor = f.va < f.vb;
  return f.mejor === "menor" ? (aMenor ? "A" : "B") : aMenor ? "B" : "A";
};

function Barras({ f }: { f: Fila }) {
  const g = gana(f);
  const max = Math.max(f.va ?? 0, f.vb ?? 0) || 1;
  const fila = (letra: "A" | "B", v: number | undefined, txt: string) => (
    <div className="flex items-center gap-2">
      <span className={`grid h-6 w-6 shrink-0 place-items-center font-head text-base font-black ${letra === "A" ? "bg-red text-white" : "bg-ink text-yel"}`}>{letra}</span>
      <div className="relative h-7 flex-1 bg-paper-dark">
        {v !== undefined && (
          <div className={`h-full transition-[width] duration-500 ${letra === "A" ? "bg-red" : "bg-ink"} ${g && g !== letra ? "opacity-40" : ""}`} style={{ width: `${Math.max((v / max) * 100, 3)}%` }} />
        )}
      </div>
      <span className={`w-[42%] shrink-0 font-mono text-[12px] leading-tight sm:w-[38%] sm:text-[13px] ${g === letra ? "font-semibold" : ""}`}>
        {txt}{g === letra && " ✓"}
      </span>
    </div>
  );
  return (
    <div className="border-t border-ink px-3 py-3 sm:px-4">
      <p className="font-mono text-[12px] uppercase tracking-wider text-ink-mute">
        {f.label}
        {f.mejor && <span className="normal-case tracking-normal"> · conviene {f.mejor === "menor" ? "menos" : "más"}</span>}
      </p>
      <div className="mt-2 grid gap-1.5">
        {fila("A", f.va, f.a)}
        {fila("B", f.vb, f.b)}
      </div>
      {f.nota && <p className="mt-2 font-mono text-[11px] leading-snug text-ink-mute">{f.nota}</p>}
    </div>
  );
}

function Resultado({ filas, nombreA, nombreB }: { filas: Fila[]; nombreA: string; nombreB: string }) {
  const numericas = filas.filter((f) => f.mejor);
  const texto = filas.filter((f) => !f.mejor);
  const ganaA = numericas.filter((f) => gana(f) === "A").length;
  const ganaB = numericas.filter((f) => gana(f) === "B").length;
  const comparables = numericas.filter((f) => f.va !== undefined && f.vb !== undefined).length;
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[.8fr_1.2fr]">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="border-[3px] border-ink bg-paper-card p-5">
          <span className="kicker">Marcador</span>
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 text-center">
            <div>
              <p className="font-head text-7xl font-black leading-none text-red">{ganaA}</p>
              <p className="mt-1 truncate font-mono text-[12px] uppercase">A · {nombreA || "—"}</p>
            </div>
            <span className="-rotate-6 border-[3px] border-ink bg-yel px-2 font-head text-3xl font-black italic">VS</span>
            <div>
              <p className="font-head text-7xl font-black leading-none">{ganaB}</p>
              <p className="mt-1 truncate font-mono text-[12px] uppercase">B · {nombreB || "—"}</p>
            </div>
          </div>
          <p className="mt-4 border-t border-ink pt-3 font-mono text-[12px] leading-snug text-ink-mute">
            {comparables === 0
              ? "Llena los datos de los dos para ver quién gana en cada punto."
              : ganaA === ganaB
                ? `Empate en ${comparables} datos comparados. Decide lo que más te importa.`
                : `${ganaA > ganaB ? "A" : "B"} gana en ${Math.max(ganaA, ganaB)} de ${comparables} datos. Mira cuáles te importan más.`}
          </p>
        </div>
        <div className="border-2 border-ink bg-paper-card">
          {texto.map((f) => (
            <div key={f.label} className="border-t border-ink px-4 py-2.5 first:border-t-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-mute">{f.label}</p>
              <p className="mt-1 grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 font-mono text-[13px]">
                <span className="font-semibold text-red">A</span><span>{f.a}</span>
                <span className="font-semibold">B</span><span>{f.b}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="min-w-0 border-2 border-ink bg-paper-card [&>*:first-child]:border-t-0">
        {numericas.map((f) => <Barras key={f.label} f={f} />)}
      </div>
    </div>
  );
}

// ───────────────────────── Formularios de cada lado ─────────────────────────

function Campo({ t, children, className = "" }: { t: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`grid gap-0.5 ${className}`}>
      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-mute">{t}</span>
      {children}
    </label>
  );
}

function Letra({ l }: { l: "A" | "B" }) {
  return <span className={`grid h-10 w-10 shrink-0 place-items-center font-head text-3xl font-black ${l === "A" ? "bg-red text-white" : "bg-ink text-yel"}`}>{l}</span>;
}

function Moneda({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <select value={value} onChange={onChange} className={cls} aria-label="Moneda">
      <option>USD</option>
      <option>Bs</option>
    </select>
  );
}

function LadoAuto({ letra, a, set }: { letra: "A" | "B"; a: Auto; set: (a: Auto) => void }) {
  const up = (k: keyof Auto) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => set({ ...a, [k]: e.target.value });
  return (
    <div className="border-2 border-ink bg-paper-card p-5">
      <div className="flex items-center gap-3">
        <Letra l={letra} />
        <select value={a.origen} onChange={(e) => set(e.target.value === "enlace" ? { ...autoVacio } : autoDesde(e.target.value))} className={cls} aria-label={`Auto ${letra}`}>
          <option value="enlace">Pegar el enlace de otro aviso</option>
          {autos.map((l) => <option key={l.id} value={l.id}>La Llave: {l.title}</option>)}
        </select>
      </div>
      <div className="mt-4 grid gap-2">
        {a.origen === "enlace" && <input value={a.enlace} onChange={up("enlace")} type="url" placeholder="Enlace del aviso (Marketplace, grupo, otra página)" className={cls} />}
        <input value={a.nombre} onChange={up("nombre")} placeholder="Marca y modelo (ej.: Toyota Hilux)" className={cls} />
        <div className="grid grid-cols-2 gap-2">
          <Campo t="Año"><input value={a.anio} onChange={up("anio")} inputMode="numeric" placeholder="Año" className={cls} /></Campo>
          <Campo t="Kilómetros"><input value={a.km} onChange={up("km")} inputMode="numeric" placeholder="Kilómetros" className={cls} /></Campo>
        </div>
        <div className="grid grid-cols-[1fr_auto] items-end gap-2">
          <Campo t="Precio"><input value={a.precio} onChange={up("precio")} inputMode="numeric" placeholder="Precio" className={cls} /></Campo>
          <Moneda value={a.moneda} onChange={up("moneda")} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <select value={a.combustible} onChange={up("combustible")} className={cls} aria-label="Combustible">
            <option value="">Combustible</option>
            {["Gasolina", "Diésel", "GNV", "Híbrido", "Eléctrico"].map((o) => <option key={o}>{o}</option>)}
          </select>
          <select value={a.transmision} onChange={up("transmision")} className={cls} aria-label="Caja">
            <option value="">Caja</option>
            {["Automática", "Mecánica"].map((o) => <option key={o}>{o}</option>)}
          </select>
          <select value={a.traccion} onChange={up("traccion")} className={cls} aria-label="Tracción">
            <option value="">Tracción</option>
            {["4x2", "4x4"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}

function LadoInmueble({ letra, a, set }: { letra: "A" | "B"; a: Inmueble; set: (a: Inmueble) => void }) {
  const up = (k: keyof Inmueble) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => set({ ...a, [k]: e.target.value });
  const esTerreno = a.tipo === "Terreno";
  const toggle = (x: string) => set({ ...a, extras: a.extras.includes(x) ? a.extras.filter((y) => y !== x) : [...a.extras, x] });
  return (
    <div className="border-2 border-ink bg-paper-card p-5">
      <div className="flex items-center gap-3">
        <Letra l={letra} />
        <select value={a.origen} onChange={(e) => set(e.target.value === "enlace" ? { ...inmVacio, op: a.op, moneda: a.op === "Alquiler" ? "Bs" : "USD" } : inmDesde(e.target.value))} className={cls} aria-label={`Inmueble ${letra}`}>
          <option value="enlace">Pegar el enlace de otro aviso</option>
          <optgroup label="En venta">
            {inmuebles.filter((l) => l.operacion !== "Alquiler").map((l) => <option key={l.id} value={l.id}>{l.ambientes?.length ? "★ " : ""}{l.title}</option>)}
          </optgroup>
          <optgroup label="En alquiler">
            {inmuebles.filter((l) => l.operacion === "Alquiler").map((l) => <option key={l.id} value={l.id}>{l.ambientes?.length ? "★ " : ""}{l.title} · {l.price}</option>)}
          </optgroup>
        </select>
      </div>
      {a.foto && (
        <div className="relative mt-4 h-36 overflow-hidden border-2 border-ink bg-paper-dark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.foto} alt={a.nombre} loading="lazy" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.style.display = "none"; }} className="h-full w-full object-cover" />
          <span className="absolute bottom-2 left-2 bg-paper-card px-2 py-0.5 font-mono text-[11px]">{a.op === "Alquiler" ? "Alquiler" : "Venta"} · {a.zona}</span>
        </div>
      )}
      <div className="mt-4 grid gap-2">
        <div className="flex border-2 border-ink font-mono text-xs font-semibold uppercase" role="group" aria-label="Operación">
          {(["Venta", "Alquiler"] as const).map((o) => (
            <button key={o} type="button" aria-pressed={a.op === o} onClick={() => set({ ...a, op: o, ...(o === "Alquiler" && a.op !== o ? { moneda: "Bs" as const } : {}) })}
              className={`flex-1 py-1.5 ${a.op === o ? "bg-ink text-yel" : "bg-white hover:bg-paper-dark"}`}>{o === "Venta" ? "En venta" : "En alquiler"}</button>
          ))}
        </div>
        {a.origen === "enlace" && <input value={a.enlace} onChange={up("enlace")} type="url" placeholder="Enlace del aviso (Marketplace, grupo, otra página)" className={cls} />}
        <div className="grid grid-cols-[auto_1fr] items-end gap-2">
          <select value={a.tipo} onChange={up("tipo")} className={cls} aria-label="Tipo">
            <option value="">Tipo</option>
            {["Casa", "Departamento", "Terreno", "Oficina"].map((o) => <option key={o}>{o}</option>)}
          </select>
          <Campo t="Zona"><input value={a.zona} onChange={up("zona")} placeholder="Zona (ej.: Achumani, La Paz)" className={cls} /></Campo>
        </div>
        <div className="grid grid-cols-[1fr_auto] items-end gap-2">
          <Campo t={a.op === "Alquiler" ? "Alquiler al mes" : "Precio"}><input value={a.precio} onChange={up("precio")} inputMode="numeric" placeholder={a.op === "Alquiler" ? "Alquiler al mes" : "Precio"} className={cls} /></Campo>
          <Moneda value={a.moneda} onChange={up("moneda")} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {!esTerreno && <Campo t="m² construidos"><input value={a.m2} onChange={up("m2")} inputMode="numeric" placeholder="m² construidos" className={cls} /></Campo>}
          <Campo t="m² de terreno" className={esTerreno ? "col-span-2" : ""}><input value={a.terreno} onChange={up("terreno")} inputMode="numeric" placeholder="m² de terreno" className={cls} /></Campo>
        </div>
        {!esTerreno && (
          <>
            <div className="grid grid-cols-3 gap-2">
              <Campo t="Dormitorios"><input value={a.dorm} onChange={up("dorm")} inputMode="numeric" placeholder="Dormitorios" className={cls} /></Campo>
              <Campo t="Baños"><input value={a.banos} onChange={up("banos")} inputMode="numeric" placeholder="Baños" className={cls} /></Campo>
              <Campo t="Garaje (autos)"><input value={a.garaje} onChange={up("garaje")} inputMode="numeric" placeholder="Garaje (autos)" className={cls} /></Campo>
            </div>
            <Campo t="Expensas al mes (Bs)"><input value={a.expensas} onChange={up("expensas")} inputMode="numeric" placeholder="Expensas al mes en Bs (si tiene)" className={cls} /></Campo>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {EXTRAS.map((x) => (
                <button type="button" key={x} onClick={() => toggle(x)} aria-pressed={a.extras.includes(x)}
                  className={`border-2 border-ink px-2 py-1 font-mono text-[11px] uppercase ${a.extras.includes(x) ? "bg-ink text-yel" : "bg-white text-ink"}`}>
                  {a.extras.includes(x) ? "✓ " : "+ "}{x}
                </button>
              ))}
            </div>
            <details open={a.ambientes.length > 0 || undefined} className="mt-1 border-2 border-ink bg-white">
              <summary className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2 font-mono text-[11px] font-semibold uppercase">
                <span>▦ Ambiente por ambiente</span>
                <span className="font-normal normal-case text-ink-mute">{a.ambientes.length ? `${a.ambientes.length} ambientes` : "m² de cada cuarto, cocina, living…"}</span>
              </summary>
              <div className="grid gap-2 border-t-2 border-ink p-2.5">
                <AmbientesEditor value={a.ambientes} onChange={(v) => set({ ...a, ambientes: v })} notas={false} />
                <div className="grid grid-cols-2 gap-2 border-t border-ink pt-2">
                  <Campo t="Plantas / niveles"><input value={a.niveles} onChange={up("niveles")} inputMode="numeric" placeholder="Ej.: 2" className={cls} /></Campo>
                  <Campo t="Gradas (escalones)"><input value={a.gradas} onChange={up("gradas")} inputMode="numeric" placeholder="0 = todo a nivel" className={cls} /></Campo>
                </div>
              </div>
            </details>
          </>
        )}
      </div>
    </div>
  );
}

// "2 plantas · 16 gradas" / "1 planta · sin gradas"
const plantasTxt = (x: Inmueble) => {
  const n = num(x.niveles);
  const g = x.gradas.trim() === "" ? undefined : Number(x.gradas.replace(/[^\d]/g, "") || 0);
  return [n && `${n} planta${n > 1 ? "s" : ""}`, g === undefined ? "" : g === 0 ? "sin gradas" : `${g} gradas`].filter(Boolean).join(" · ");
};

// ───────────────────────── Filas de cada modo ─────────────────────────

function filasAuto(A: Auto, B: Auto): Fila[] {
  const c = (x: Auto) => {
    const usd = usdDe(x.precio, x.moneda);
    const anio = num(x.anio);
    const km = num(x.km);
    const edad = anio ? Math.max(ANIO - anio, 0) : undefined;
    return { usd, anio, km, kmAnio: km !== undefined && edad !== undefined ? km / Math.max(edad, 1) : undefined };
  };
  const a = c(A);
  const b = c(B);
  const p = (v?: number) => (v === undefined ? "—" : `USD ${fmt(v)} · Bs ${fmt(v * DOLAR)}`);
  const n = (v?: number, suf = "") => (v === undefined ? "—" : `${fmt(v)}${suf}`);
  const t = (s: string) => s || "—";
  const dif = a.usd !== undefined && b.usd !== undefined && a.usd !== b.usd ? `El ${a.usd < b.usd ? "A" : "B"} cuesta USD ${fmt(Math.abs(a.usd - b.usd))} menos.` : undefined;
  return [
    { label: "Precio", a: p(a.usd), b: p(b.usd), va: a.usd, vb: b.usd, mejor: "menor", nota: dif },
    { label: "Año", a: t(A.anio), b: t(B.anio), va: a.anio, vb: b.anio, mejor: "mayor" },
    { label: "Kilómetros", a: n(a.km, " km"), b: n(b.km, " km"), va: a.km, vb: b.km, mejor: "menor" },
    { label: "Km por año de uso", a: n(a.kmAnio), b: n(b.kmAnio), va: a.kmAnio, vb: b.kmAnio, mejor: "menor", nota: "Lo normal en ciudad es de 10.000 a 15.000 km por año. Mucho menos puede ser un auto cuidado o un tablero alterado: pide revisarlo." },
    { label: "Combustible", a: t(A.combustible), b: t(B.combustible) },
    { label: "Caja", a: t(A.transmision), b: t(B.transmision) },
    { label: "Tracción", a: t(A.traccion), b: t(B.traccion) },
    { label: "Papeles verificados por La Llave", a: A.papeles || "No (aviso externo)", b: B.papeles || "No (aviso externo)" },
  ];
}

function filasInmueble(A: Inmueble, B: Inmueble): Fila[] {
  const c = (x: Inmueble) => {
    const usd = usdDe(x.precio, x.moneda);
    const m2 = num(x.m2);
    const terreno = num(x.terreno);
    return {
      usd, m2, terreno,
      dorm: num(x.dorm), banos: num(x.banos), garaje: x.garaje === "0" ? 0 : num(x.garaje),
      expensas: num(x.expensas), cuota: cuotaMensualBs(usd),
    };
  };
  const a = c(A);
  const b = c(B);
  const p = (v?: number) => (v === undefined ? "—" : `USD ${fmt(v)} · Bs ${fmt(v * DOLAR)}`);
  const n = (v?: number, suf = "") => (v === undefined ? "—" : `${fmt(v)}${suf}`);
  if (A.op === "Alquiler" || B.op === "Alquiler") return filasAlquiler(A, B, c(A), c(B), n);
  const dif = a.usd !== undefined && b.usd !== undefined && a.usd !== b.usd ? `El ${a.usd < b.usd ? "A" : "B"} cuesta USD ${fmt(Math.abs(a.usd - b.usd))} menos.` : undefined;
  // El precio por m² se compara sobre la misma base en los dos: construido si ambos lo tienen
  // (y ninguno es terreno); si no, el terreno.
  const porConstruido = A.tipo !== "Terreno" && B.tipo !== "Terreno" && a.m2 !== undefined && b.m2 !== undefined;
  const base = (x: ReturnType<typeof c>) => (porConstruido ? x.m2 : x.terreno);
  const pm2 = (x: ReturnType<typeof c>) => (x.usd !== undefined && base(x) ? x.usd / (base(x) as number) : undefined);
  const soloTerrenos = A.tipo === "Terreno" && B.tipo === "Terreno";
  const filas: Fila[] = [
    { label: "Precio", a: p(a.usd), b: p(b.usd), va: a.usd, vb: b.usd, mejor: "menor", nota: dif },
    { label: porConstruido ? "Precio por m² construido" : "Precio por m² de terreno", a: n(pm2(a), " USD/m²"), b: n(pm2(b), " USD/m²"), va: pm2(a), vb: pm2(b), mejor: "menor", nota: porConstruido ? "La mejor forma de saber cuál está más caro de verdad." : "Se compara sobre el terreno porque a uno le falta el dato de m² construidos (o es un lote). Llena los dos para comparar lo construido." },
  ];
  if (!soloTerrenos) filas.push({ label: "m² construidos", a: n(a.m2, " m²"), b: n(b.m2, " m²"), va: a.m2, vb: b.m2, mejor: "mayor" });
  filas.push({ label: "m² de terreno", a: n(a.terreno, " m²"), b: n(b.terreno, " m²"), va: a.terreno, vb: b.terreno, mejor: "mayor" });
  if (!soloTerrenos) {
    filas.push(
      { label: "Dormitorios", a: n(a.dorm), b: n(b.dorm), va: a.dorm, vb: b.dorm, mejor: "mayor" },
      { label: "Baños", a: n(a.banos), b: n(b.banos), va: a.banos, vb: b.banos, mejor: "mayor" },
      { label: "Garaje", a: a.garaje === undefined ? "—" : a.garaje === 0 ? "Sin garaje" : `${a.garaje} auto(s)`, b: b.garaje === undefined ? "—" : b.garaje === 0 ? "Sin garaje" : `${b.garaje} auto(s)`, va: a.garaje, vb: b.garaje, mejor: "mayor" },
      { label: "Expensas al mes", a: n(a.expensas, " Bs"), b: n(b.expensas, " Bs"), va: a.expensas, vb: b.expensas, mejor: "menor" },
    );
  }
  filas.push(
    { label: "Cuota mensual aproximada con crédito", a: n(a.cuota, " Bs/mes"), b: n(b.cuota, " Bs/mes"), va: a.cuota, vb: b.cuota, mejor: "menor", nota: "Referencia: 20 % de cuota inicial, 6 % anual a 20 años, al dólar oficial. Tu banco te dará la cifra exacta; puedes simularla en la calculadora de crédito." },
    { label: "Tipo", a: A.tipo || "—", b: B.tipo || "—" },
    { label: "Zona", a: A.zona || "—", b: B.zona || "—" },
  );
  if (!soloTerrenos) filas.push({ label: "Lo que tiene", a: A.extras.join(", ") || "—", b: B.extras.join(", ") || "—" });
  filas.push({ label: "Papeles verificados por La Llave", a: A.papeles || "No (aviso externo)", b: B.papeles || "No (aviso externo)" });
  return filas;
}

// Alquileres: lo que importa es cuánto sale al mes, con expensas, y cuánto espacio da cada boliviano.
type Calc = { usd?: number; m2?: number; terreno?: number; dorm?: number; banos?: number; garaje?: number; expensas?: number };
function filasAlquiler(A: Inmueble, B: Inmueble, a: Calc, b: Calc, n: (v?: number, suf?: string) => string): Fila[] {
  const mixto = A.op !== B.op;
  const bsMes = (x: Calc) => (x.usd === undefined ? undefined : x.usd * DOLAR);
  const total = (x: Calc) => (bsMes(x) === undefined ? undefined : (bsMes(x) as number) + (x.expensas ?? 0));
  const porM2 = (x: Calc) => (total(x) !== undefined && x.m2 ? (total(x) as number) / x.m2 : undefined);
  const pr = (x: Calc, op: Inmueble["op"]) => (x.usd === undefined ? "—" : op === "Alquiler" ? `Bs ${fmt(x.usd * DOLAR)}/mes · USD ${fmt(x.usd)}` : `USD ${fmt(x.usd)} · Bs ${fmt(x.usd * DOLAR)} (venta)`);
  const ta = total(a), tb = total(b);
  const dif = !mixto && ta !== undefined && tb !== undefined && Math.round(ta) !== Math.round(tb) ? `El ${ta < tb ? "A" : "B"} te ahorra Bs ${fmt(Math.abs(ta - tb))} al mes, Bs ${fmt(Math.abs(ta - tb) * 12)} al año.` : undefined;
  const filas: Fila[] = mixto
    ? [{ label: "Precio", a: pr(a, A.op), b: pr(b, B.op), nota: "Uno es venta y el otro alquiler: pon los dos en alquiler (o en venta) para que el marcador compare lo mismo." }]
    : [
        // El alquiler solo y lo que cuesta entrar van como texto: el marcador ya cuenta el precio en "Total al mes".
        { label: "Alquiler al mes", a: pr(a, "Alquiler"), b: pr(b, "Alquiler") },
        { label: "Total al mes con expensas", a: n(ta, " Bs"), b: n(tb, " Bs"), va: ta, vb: tb, mejor: "menor", nota: dif ?? "Expensas en 0 = incluidas en el alquiler o sin expensas." },
        { label: "Bs por m² al mes", a: n(porM2(a), " Bs/m²"), b: n(porM2(b), " Bs/m²"), va: porM2(a), vb: porM2(b), mejor: "menor", nota: "Cuánto pagas por cada metro: la forma justa de comparar un depto chico con uno grande." },
        { label: "Para entrar (garantía + 1 mes)", a: n(bsMes(a) === undefined ? undefined : (bsMes(a) as number) * 2, " Bs"), b: n(bsMes(b) === undefined ? undefined : (bsMes(b) as number) * 2, " Bs"), nota: "Lo usual: 1 mes de garantía y el primer mes adelantado. Si es de inmobiliaria, súmale 1 mes de comisión." },
      ];
  filas.push(
    { label: "m² construidos", a: n(a.m2, " m²"), b: n(b.m2, " m²"), va: a.m2, vb: b.m2, mejor: "mayor" },
    { label: "Dormitorios", a: n(a.dorm), b: n(b.dorm), va: a.dorm, vb: b.dorm, mejor: "mayor" },
    { label: "Baños", a: n(a.banos), b: n(b.banos), va: a.banos, vb: b.banos, mejor: "mayor" },
    { label: "Garaje", a: a.garaje === undefined ? "—" : a.garaje === 0 ? "Sin garaje" : `${a.garaje} auto(s)`, b: b.garaje === undefined ? "—" : b.garaje === 0 ? "Sin garaje" : `${b.garaje} auto(s)`, va: a.garaje, vb: b.garaje, mejor: "mayor" },
    { label: "Tipo", a: A.tipo || "—", b: B.tipo || "—" },
    { label: "Zona", a: A.zona || "—", b: B.zona || "—" },
    { label: "Lo que tiene", a: A.extras.join(", ") || "—", b: B.extras.join(", ") || "—" },
    { label: "Verificado por La Llave", a: A.papeles || "No (aviso externo)", b: B.papeles || "No (aviso externo)" },
  );
  return filas;
}

// ───────────────────────── Sección ─────────────────────────

export default function Comparador() {
  const [modo, setModo] = useState<Modo>("inmueble"); // arranca en inmuebles: hoy el foco son los alquileres
  const primerAuto = autos.find((l) => l.precioUsd) ?? autos[0];
  // Arranca comparando dos alquileres reales si los hay; si no, el primer inmueble en venta de La Paz.
  const alquileres = inmuebles.filter((l) => l.operacion === "Alquiler" && l.alquilerBs);
  // Si hay avisos con ficha por ambiente, arranca con dos de ellos para lucir la comparación cuarto por cuarto.
  const conFicha = inmuebles.filter((l) => l.ambientes?.length && l.operacion !== "Alquiler");
  // Hoy la prioridad son los alquileres reales: si hay, arranca con dos de ellos.
  const primerInm = alquileres[0] ?? (conFicha.length > 1 ? conFicha[0] : undefined) ?? inmuebles.find((l) => l.precioUsd && l.ciudad === "La Paz") ?? inmuebles[0];
  const segundoInm = (alquileres.length > 1 ? alquileres[1] : undefined) ?? (conFicha.length > 1 ? conFicha.find((l) => l.id !== conFicha[0].id && l.type === conFicha[0].type) ?? conFicha[1] : undefined) ?? alquileres.find((l) => l.id !== primerInm?.id && l.dormitorios !== primerInm?.dormitorios) ?? alquileres[1];
  const [A, setA] = useState<Auto>(() => (primerAuto ? autoDesde(String(primerAuto.id)) : { ...autoVacio }));
  const [B, setB] = useState<Auto>({ ...autoVacio });
  const [IA, setIA] = useState<Inmueble>(() => (primerInm ? inmDesde(String(primerInm.id)) : { ...inmVacio }));
  const [IB, setIB] = useState<Inmueble>(() => (segundoInm ? inmDesde(String(segundoInm.id)) : { ...inmVacio }));
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error" | "off">("idle");

  const filas = useMemo(() => (modo === "auto" ? filasAuto(A, B) : filasInmueble(IA, IB)), [modo, A, B, IA, IB]);
  const nombreA = modo === "auto" ? A.nombre : IA.nombre || IA.tipo;
  const nombreB = modo === "auto" ? B.nombre : IB.nombre || IB.tipo;

  async function pedirInforme(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("empresa")) return;
    const origen = (o: string, enlace: string) => enlace || (o !== "enlace" ? `aviso La Llave #${o}` : "");
    const lAuto = (x: Auto) => [x.nombre, x.anio, x.km && `${x.km} km`, x.precio && `${x.moneda} ${x.precio}`, origen(x.origen, x.enlace)].filter(Boolean).join(" · ");
    const lInm = (x: Inmueble) => [x.op === "Alquiler" ? "ALQUILER" : "VENTA", x.tipo, x.nombre, x.zona, x.precio && `${x.moneda} ${x.precio}`, x.m2 && `${x.m2} m²`, x.terreno && `terreno ${x.terreno} m²`, x.dorm && `${x.dorm} dorm.`, x.ambientes.length && `ambientes: ${ambientesATexto(x.ambientes)}`, origen(x.origen, x.enlace)].filter(Boolean).join(" · ");
    setState("sending");
    const r = await submitForm({
      kind: "consulta",
      nombre: String(f.get("nombre")),
      celular: String(f.get("celular")),
      motivo: modo === "auto" ? "Comparador VS autos" : "Comparador VS inmuebles",
      mensaje: modo === "auto" ? `A: ${lAuto(A)}\nB: ${lAuto(B)}` : `A: ${lInm(IA)}\nB: ${lInm(IB)}`,
    });
    if (r === "ok") form.reset();
    setState(r === "ok" ? "ok" : r === "error" ? "error" : "off");
  }

  const informe = modo === "auto"
    ? ["Cuánto cuestan y dónde se consiguen los repuestos en La Paz.", "Cuánto pierde cada uno al revenderlo.", "Qué dicen dueños reales de cada modelo (con nombre, nada inventado).", "Si quieres, la revisión en taller del que te guste."]
    : ["Si el folio real, el alodial y los impuestos de cada uno están en orden.", "Cuánto se pide por m² en esa zona, con avisos reales de comparación.", "Qué hay cerca: colegios, teleférico, mercados y salida a la autopista.", "Si quieres, una visita a los dos el mismo día."];

  return (
    <section id="comparar" className="container-x py-14">
      <div className="rule-double pb-3">
        <span className="kicker">Comparador</span>
        <h2 className="h-cond mt-3 text-5xl sm:text-7xl">¿Este o ese? Ponlos frente a frente</h2>
      </div>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">
        Elige de La Llave o pega el enlace de cualquier aviso que estés mirando, aunque sea de Marketplace. Llena lo que dice el aviso y te mostramos en qué gana cada uno.
      </p>

      <div role="tablist" aria-label="Qué quieres comparar" className="mt-6 inline-flex border-[3px] border-ink">
        {([["auto", "Autos"], ["inmueble", "Casas, deptos y terrenos"]] as [Modo, string][]).map(([m, t]) => (
          <button key={m} role="tab" aria-selected={modo === m} onClick={() => { setModo(m); setState("idle"); }}
            className={`px-4 py-2 font-head text-xl font-black uppercase sm:px-6 sm:text-2xl ${modo === m ? "bg-red text-white" : "bg-paper-card text-ink hover:bg-yel-tape"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="relative mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {modo === "auto" ? (
          <>
            <LadoAuto letra="A" a={A} set={setA} />
            <LadoAuto letra="B" a={B} set={setB} />
          </>
        ) : (
          <>
            <LadoInmueble letra="A" a={IA} set={setIA} />
            <LadoInmueble letra="B" a={IB} set={setIB} />
          </>
        )}
        <span className="absolute left-1/2 top-2 z-10 hidden -translate-x-1/2 -rotate-6 border-[3px] border-ink bg-yel px-3 py-1 font-head text-4xl font-black italic lg:block">VS</span>
      </div>

      <Resultado filas={filas} nombreA={nombreA} nombreB={nombreB} />
      {modo === "inmueble" && IA.tipo !== "Terreno" && IB.tipo !== "Terreno" && (
        <AmbientesVS A={aAmbientes(IA.ambientes)} B={aAmbientes(IB.ambientes)} nombreA={nombreA} nombreB={nombreB} plantas={{ a: plantasTxt(IA), b: plantasTxt(IB) }} />
      )}
      <p className="mt-2 label-mono">Precios en Bs al dólar oficial de Bs 6,96. Comparamos solo los datos que pusiste; no inventamos nada.</p>

      <div className="mt-8 grid gap-6 border-[3px] border-ink bg-yel-tape p-6 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <span className="kicker">Informe VS completo · gratis</span>
          <h3 className="mt-3 font-head text-3xl font-black uppercase">¿Quieres saber más que lo que dice el aviso?</h3>
          <ul className="mt-3 font-mono text-[13px]">
            {informe.map((x) => <li key={x} className="border-t border-ink py-2">■ {x}</li>)}
          </ul>
        </div>
        <form onSubmit={pedirInforme} className="grid content-start gap-3">
          <input name="empresa" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <input required name="nombre" placeholder="Tu nombre" className="field placeholder:text-ink-mute" />
          <input required name="celular" type="tel" inputMode="tel" placeholder="Celular / WhatsApp" className="field placeholder:text-ink-mute" />
          <button disabled={state === "sending"} className="btn-red py-3 text-2xl disabled:opacity-60">
            {state === "sending" ? "Enviando..." : "Quiero el informe VS"}
          </button>
          {state === "ok" && <p className="font-mono text-sm text-green-800">¡Listo! Te mandamos el informe por WhatsApp.</p>}
          {state === "off" && <p className="font-mono text-sm text-ink">El formulario se activa muy pronto. Inténtalo más tarde.</p>}
          {state === "error" && <p className="font-mono text-sm text-red">No se pudo enviar. Inténtalo de nuevo.</p>}
        </form>
      </div>
    </section>
  );
}
