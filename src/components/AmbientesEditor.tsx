"use client";
import { AMBIENTES, AMBIENTES_SUGERIDOS, type Ambiente, type AmbienteTipo } from "@/data/ambientes";

// Lista editable de ambientes con sus m². La usan el comparador (cada lado) y el formulario "Publicar".

export type AmbEdit = { tipo: AmbienteTipo; m2: string; nota: string };

export const m2Num = (s: string) => {
  const n = Number(String(s).replace(",", ".").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : undefined;
};
export const aAmbientes = (xs: AmbEdit[]): Ambiente[] =>
  xs.flatMap((x) => {
    const m2 = m2Num(x.m2);
    return m2 ? [{ tipo: x.tipo, m2, ...(x.nota.trim() ? { nota: x.nota.trim() } : {}) }] : [];
  });
export const desdeAmbientes = (xs?: Ambiente[]): AmbEdit[] => (xs ?? []).map((x) => ({ tipo: x.tipo, m2: String(x.m2).replace(".", ","), nota: x.nota ?? "" }));
export const sugeridos = (): AmbEdit[] => AMBIENTES_SUGERIDOS.map((tipo) => ({ tipo, m2: "", nota: "" }));

const cls = "field py-1.5 text-sm placeholder:text-ink-mute";

export default function AmbientesEditor({ value, onChange, notas = true }: { value: AmbEdit[]; onChange: (v: AmbEdit[]) => void; notas?: boolean }) {
  const set = (i: number, k: keyof AmbEdit, v: string) => onChange(value.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const total = aAmbientes(value).reduce((s, x) => s + x.m2, 0);
  return (
    <div className="grid gap-1.5">
      {value.length === 0 && (
        <button type="button" onClick={() => onChange(sugeridos())} className="border-2 border-dashed border-ink px-3 py-2 text-left font-mono text-[12px] hover:bg-yel-tape">
          + Cargar dormitorios, baños, cocina, living y comedor
        </button>
      )}
      {value.map((x, i) => (
        <div key={i} className={`grid items-center gap-1.5 grid-cols-[minmax(0,1fr)_4.5rem_auto] ${notas ? "sm:grid-cols-[minmax(0,1.3fr)_4.5rem_minmax(0,1fr)_auto]" : ""}`}>
          <select value={x.tipo} onChange={(e) => set(i, "tipo", e.target.value)} className={cls} aria-label={`Ambiente ${i + 1}`}>
            {AMBIENTES.map((t) => <option key={t}>{t}</option>)}
          </select>
          <input value={x.m2} onChange={(e) => set(i, "m2", e.target.value)} inputMode="decimal" placeholder="m²" aria-label={`m² de ${x.tipo}`} className={`${cls} text-right`} />
          {notas && <input value={x.nota} onChange={(e) => set(i, "nota", e.target.value)} maxLength={40} placeholder="Detalle (en suite, vista…)" aria-label={`Detalle de ${x.tipo}`} className={`${cls} order-last col-span-3 sm:order-none sm:col-span-1`} />}
          <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label={`Quitar ${x.tipo}`} className="h-8 w-8 border-2 border-ink font-mono text-sm hover:bg-red hover:text-white">✕</button>
        </div>
      ))}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <button type="button" onClick={() => onChange([...value, { tipo: "Dormitorio", m2: "", nota: "" }])} className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase hover:bg-yel">
          + Agregar ambiente
        </button>
        {total > 0 && <span className="font-mono text-[11px] text-ink-mute">Suma: {total.toLocaleString("es-BO", { maximumFractionDigits: 1 })} m²</span>}
      </div>
    </div>
  );
}
