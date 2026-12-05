import { compararAmbientes, totalesPorGrupo, type Ambiente, type FilaAmbiente } from "@/data/ambientes";

// "Ambiente por ambiente": cuarto contra cuarto, cocina contra cocina, con los m² que cargó
// el vendedor (o que el comprador puso a mano). Resalta en amarillo el más grande de cada fila.

const m = (n: number) => n.toLocaleString("es-BO", { maximumFractionDigits: 1 });

type Props = {
  A: Ambiente[];
  B: Ambiente[];
  nombreA: string;
  nombreB: string;
  plantas: { a: string; b: string };
};

function Celda({ v, otro, max, letra, nota }: { v?: number; otro?: number; max: number; letra: "A" | "B"; nota?: string }) {
  const gana = v !== undefined && (otro === undefined || v > otro);
  const dif = gana && otro !== undefined ? v - otro : undefined;
  if (v === undefined)
    return <div className="px-2 py-2.5 font-mono text-[12px] text-ink-mute sm:px-3">No tiene</div>;
  return (
    <div className={`relative px-2 py-2.5 sm:px-3 ${gana ? "bg-yel" : ""}`}>
      <div className="flex items-baseline justify-between gap-1">
        <span className={`font-head text-2xl leading-none sm:text-3xl ${gana ? "font-black" : "font-bold text-ink-soft"}`}>{m(v)}<span className="ml-0.5 font-mono text-[11px] font-normal">m²</span></span>
        {gana && (
          <span className="shrink-0 bg-ink px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-yel">
            {dif !== undefined ? `+${m(dif)} m²` : `Solo ${letra}`}
          </span>
        )}
      </div>
      <div className="mt-1.5 h-1.5 bg-paper-dark">
        <div className={`h-full ${letra === "A" ? "bg-red" : "bg-ink"} ${!gana && otro !== undefined && otro !== v ? "opacity-40" : ""}`} style={{ width: `${Math.max((v / max) * 100, 4)}%` }} />
      </div>
      {nota && <p className="mt-1 truncate font-mono text-[10.5px] text-ink-mute" title={nota}>{nota}</p>}
    </div>
  );
}

export default function AmbientesVS({ A, B, nombreA, nombreB, plantas }: Props) {
  const filas = compararAmbientes(A, B);
  const totales = totalesPorGrupo(A, B);
  const comparables = filas.filter((f) => f.a !== undefined || f.b !== undefined);
  const ganaA = comparables.filter((f) => f.a !== undefined && (f.b === undefined || f.a > f.b)).length;
  const ganaB = comparables.filter((f) => f.b !== undefined && (f.a === undefined || f.b > f.a)).length;
  const sumA = A.reduce((s, x) => s + x.m2, 0);
  const sumB = B.reduce((s, x) => s + x.m2, 0);
  const grupos = filas.reduce<Record<string, FilaAmbiente[]>>((acc, f) => ((acc[f.grupo] ??= []).push(f), acc), {});

  return (
    <div className="mt-10 border-[3px] border-ink bg-paper-card">
      <div className="flex flex-wrap items-end justify-between gap-3 bg-ink px-4 py-4 text-paper sm:px-6">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-yel">Ficha por ambiente</span>
          <h3 className="h-cond mt-1 text-4xl text-paper sm:text-5xl">Cuarto con cuarto, cocina con cocina</h3>
        </div>
        <p className="max-w-sm font-mono text-[11px] leading-snug text-paper/70">
          m² de cada ambiente según el vendedor. El más amplio va en amarillo. El dormitorio más grande se mide contra el más grande, el segundo contra el segundo.
        </p>
      </div>

      {A.length === 0 && B.length === 0 ? (
        <div className="m-4 border-2 border-dashed border-ink p-5 font-mono text-[13px] leading-relaxed sm:m-6">
          Estos avisos todavía no tienen sus m² por ambiente. Elige uno marcado con <b>★</b> o abre <b>“Ambiente por ambiente”</b> en cada lado y pon los m² que dice el aviso o el plano.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 border-b-2 border-ink sm:flex">
            <div className="col-span-2 border-b border-ink p-4 sm:flex-[1.5] sm:border-b-0 sm:border-r">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-mute">Más amplio en</p>
              <p className="mt-1 font-head text-3xl font-black leading-none">
                <span className="text-red">A {ganaA}</span> <span className="text-ink-mute">·</span> B {ganaB}
                <span className="ml-1 font-mono text-[11px] font-normal text-ink-mute">de {comparables.length} ambientes</span>
              </p>
              <p className="mt-2 font-mono text-[11px] text-ink-mute">Medido: A {m(sumA)} m² · B {m(sumB)} m²</p>
            </div>
            {totales.map((t) => (
              <div key={t.grupo} className="border-b border-r border-ink p-3 last:border-r-0 sm:flex-1 sm:border-b-0">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-mute">{t.grupo}</p>
                <p className="mt-1 grid grid-cols-[auto_1fr] gap-x-2 font-mono text-[13px]">
                  <span className="font-semibold text-red">A</span><span className={t.a > t.b ? "bg-yel font-semibold" : ""}>{t.a ? `${m(t.a)} m²` : "—"}</span>
                  <span className="font-semibold">B</span><span className={t.b > t.a ? "bg-yel font-semibold" : ""}>{t.b ? `${m(t.b)} m²` : "—"}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[minmax(0,.9fr)_minmax(0,1fr)_minmax(0,1fr)] border-b-2 border-ink bg-paper-dark font-mono text-[11px] font-semibold uppercase">
            <span className="px-2 py-2 sm:px-3">Ambiente</span>
            <span className="truncate border-l-2 border-ink px-2 py-2 text-red sm:px-3">A · {nombreA || "—"}</span>
            <span className="truncate border-l-2 border-ink px-2 py-2 sm:px-3">B · {nombreB || "—"}</span>
          </div>
          {Object.entries(grupos).map(([g, fs]) => {
            return (
              <div key={g}>
                <p className="border-b border-ink bg-paper px-2 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-red sm:px-3">■ {g}</p>
                {fs.map((f) => {
                  const max = Math.max(f.a ?? 0, f.b ?? 0) || 1;
                  return (
                    <div key={f.label} className="grid grid-cols-[minmax(0,.9fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-ink">
                      <span className="self-center px-2 py-2 font-serif text-[15px] font-semibold leading-tight sm:px-3 sm:text-base">{f.label}</span>
                      <div className="border-l-2 border-ink"><Celda v={f.a} otro={f.b} max={max} letra="A" nota={f.notaA} /></div>
                      <div className="border-l-2 border-ink"><Celda v={f.b} otro={f.a} max={max} letra="B" nota={f.notaB} /></div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </>
      )}

      <div className="grid grid-cols-[minmax(0,.9fr)_minmax(0,1fr)_minmax(0,1fr)] bg-yel-tape">
        <span className="px-2 py-3 font-serif text-[15px] font-semibold leading-tight sm:px-3">Plantas y gradas</span>
        <span className="border-l-2 border-ink px-2 py-3 font-mono text-[12.5px] sm:px-3">{plantas.a || "—"}</span>
        <span className="border-l-2 border-ink px-2 py-3 font-mono text-[12.5px] sm:px-3">{plantas.b || "—"}</span>
      </div>
      <p className="border-t border-ink px-3 py-2 font-mono text-[11px] leading-snug text-ink-mute">
        Más gradas no es peor ni mejor: suma privacidad entre plantas, pero pesa con niños chicos, adultos mayores y en la mudanza. Antes de firmar, pide el plano y mide en la visita.
      </p>
    </div>
  );
}
