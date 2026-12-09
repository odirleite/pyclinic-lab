import { useRef, useState } from "react";
import type { PyStatus } from "../hooks/usePythonRunner";
import { rankForXp, RANKS } from "../hooks/useProgress";

export type View = "lab" | "flashcards" | "cmms";

interface Props {
  xp: number;
  view: View;
  onView: (v: View) => void;
  pyStatus: PyStatus;
  pyMsg: string;
  onReloadPy: () => void;
  onExport: () => void;
  onImportFile: (f: File) => void;
  onReset: () => void;
  onSearch?: (query: string) => void;
}

export default function Header({ xp, view, onView, pyStatus, pyMsg, onReloadPy, onExport, onImportFile, onReset, onSearch }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const { current, next } = rankForXp(xp);
  const pctToNext = next ? Math.min(100, Math.round(((xp - current.min) / (next.min - current.min)) * 100)) : 100;
  const dot = pyStatus === "ready" ? "bg-emerald-300" : pyStatus === "loading" ? "bg-[#FFD43B] pulse-dot" : pyStatus === "error" ? "bg-red-300" : "bg-slate-300";

  const tab = (v: View, label: string) => (
    <button
      onClick={() => onView(v)}
      className={`rounded-full px-3.5 py-1.5 text-[13px] font-bold transition ${view === v ? "bg-[#FFD43B] text-[#0B2E4F] shadow" : "text-white hover:bg-white/15"}`}
      aria-pressed={view === v}
    >
      {label}
    </button>
  );

  return (
    <header className="sticky top-0 z-30 border-b-4 border-[#FFD43B] shadow-lg shadow-[#0B2E4F]/20" style={{ background: "linear-gradient(118deg,#082743 0%,#14497A 48%,#3776AB 100%)" }}>
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-x-4 gap-y-3 px-4 pt-3 pb-2.5">
        {/* Logo — duas “cobras” azul/amarela como no python.org 🐍 */}
        <div className="flex items-center gap-3">
          <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-white text-[26px] shadow-inner" aria-hidden>
            <span className="float-snake">🐍</span>
            <span className="absolute right-1 bottom-1 h-2.5 w-2.5 rounded-full bg-[#FFD43B] ring-2 ring-white" />
          </span>
          <div>
            <h1 className="text-[21px] leading-none font-black text-white">
              PyClinic <span className="text-[#FFD43B]">Lab</span> <span className="align-middle text-sm">🐍</span>
            </h1>
            <p className="mt-1 text-[12px] leading-none font-semibold text-blue-100">Engenharia Clínica &amp; Lógica de Programação</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-1.5" aria-label="Ferramentas">
          {tab("lab", "🧪 Bancada")}
          {tab("flashcards", "🗂️ Flashcards")}
          {tab("cmms", "🏥 Simulador CMMS")}
        </nav>

        {/* Busca estilo python.org 🔍 */}
        <form
          className="order-3 flex w-full max-w-xs flex-1 items-center overflow-hidden rounded-full bg-white shadow-inner sm:order-none sm:w-auto"
          onSubmit={(e) => { e.preventDefault(); if (query.trim()) onSearch?.(query.trim()); }}
          role="search"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar exercício… (ex.: MTBF)"
            aria-label="Buscar exercício"
            className="w-full bg-transparent px-4 py-2 text-[13px] text-slate-800 placeholder:text-slate-400"
          />
          <button type="submit" className="shrink-0 bg-[#FFD43B] px-3.5 py-2 text-[13px] font-black text-[#0B2E4F]" aria-label="Buscar">🔍</button>
        </form>

        <div className="ml-auto min-w-[180px] flex-1 sm:max-w-[250px]">
          <div className="flex items-baseline justify-between text-[11px]">
            <span className="font-black text-[#FFD43B]">🏆 {current.label}</span>
            <span className="font-semibold text-blue-50">{xp} XP{next ? ` · faltam ${next.min - xp} p/ ${next.label}` : " · patente máxima 🎉"}</span>
          </div>
          <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-[#FFD43B] transition-all" style={{ width: `${pctToNext}%` }} />
          </div>
          <p className="mt-0.5 hidden text-[10px] text-blue-200/80 xl:block">{RANKS.map((r) => r.label).join(" → ")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="flex max-w-[280px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white" title={pyMsg}>
            <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
            <span aria-hidden>{pyStatus === "ready" ? "🐍" : "⏳"}</span>
            <span className="truncate">{pyStatus === "loading" ? "Carregando motor Python 3…" : pyMsg}</span>
          </span>
          {(pyStatus === "error" || pyStatus === "idle") && (
            <button onClick={onReloadPy} className="rounded-full bg-[#FFD43B] px-3 py-1.5 text-xs font-black text-[#0B2E4F]">↻ Recarregar motor</button>
          )}
          <button onClick={onExport} className="rounded-full border border-white/35 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20">⬇️ Exportar backup</button>
          <button onClick={() => fileRef.current?.click()} className="rounded-full border border-white/35 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20">⬆️ Importar backup</button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            aria-label="Importar backup JSON"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onImportFile(f);
              e.target.value = "";
            }}
          />
          <button
            onClick={() => { if (window.confirm("Apagar TODO o progresso local (XP, códigos, flashcards e CMMS)? Exporte um backup antes se quiser voltar.")) onReset(); }}
            className="rounded-full px-2 py-1.5 text-xs font-semibold text-blue-200 hover:text-white"
            title="Resetar progresso local"
          >
            🗑️ Resetar
          </button>
        </div>
      </div>

      {/* sub-nav estilo python.org */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-x-5 gap-y-1 px-4 py-1.5 text-[12px] font-semibold text-blue-100">
          <span>🐍 Python 3.12 no navegador</span>
          <span>🏥 Engenharia Clínica</span>
          <span>📊 MTBF · MTTR · Disponibilidade</span>
          <span>💾 100% local (offline-first)</span>
          <span className="ml-auto hidden text-[#FFD43B] md:inline">💙💛 feito com Pyodide</span>
        </div>
      </div>
    </header>
  );
}
