import type { ModuleInfo } from "../types";
import { MODULE_EMOJI } from "../data/content";

export default function TheoryPanel({ module }: { module: ModuleInfo }) {
  return (
    <section className="rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] p-5" aria-label={`Teoria ${module.code}`}>
      <div className="flex items-center gap-2">
        <span className="rounded-full px-2.5 py-1 font-mono text-[11px] font-black" style={{ background: `${module.accent}1F`, color: module.accent }}>
          {MODULE_EMOJI[module.id] ?? "🐍"} {module.code}
        </span>
        <h2 className="text-lg font-black text-[#14497A]">{module.title}</h2>
      </div>
      <p className="mt-1 text-sm font-medium text-[#3776AB]">{module.subtitle}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{module.objective}</p>

      <h3 className="mt-4 text-xs font-black tracking-wider text-amber-700">🔧 ANALOGIA DE BANCADA</h3>
      <p className="mt-1 rounded-lg border border-amber-500/25 bg-amber-500/5 p-3 text-[13px] leading-5 text-amber-800/90">{module.analogy}</p>

      <h3 className="mt-4 text-xs font-black tracking-wider text-[#3776AB]">🧠 CONCEITOS-CHAVE</h3>
      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13px] leading-5 text-slate-600">
        {module.concepts.map((c) => <li key={c}>{c}</li>)}
      </ul>

      <h3 className="mt-4 text-xs font-black tracking-wider text-[#14497A]">🐍 EXEMPLO DE BANCADA (leia, depois rode no editor)</h3>
      <pre className="mt-1.5 overflow-auto rounded-lg border-2 border-[#3776AB]/50 bg-[#0E2A47] p-3 font-mono text-[12px] leading-5 text-[#FFF6D6]">{module.exampleCode}</pre>

      <div className="mt-2 space-y-1.5 text-[12.5px] leading-5 text-slate-600" aria-label="Guia do exemplo">
        <p className="rounded-lg border-l-4 border-[#3776AB] bg-[#EEF4FA] px-3 py-2"><b className="text-[#14497A]">🔍 O que faz:</b> {module.exampleGuide.what}</p>
        <p className="rounded-lg border-l-4 border-[#FFD43B] bg-[#FFF8E1] px-3 py-2"><b className="text-amber-800">🎯 Para que serve:</b> {module.exampleGuide.why}</p>
        <p className="rounded-lg border-l-4 border-emerald-500 bg-emerald-50 px-3 py-2"><b className="text-emerald-800">🛠️ Como usar:</b> {module.exampleGuide.how}</p>
      </div>

      <h3 className="mt-4 text-xs font-black tracking-wider text-red-600">⚠️ ERROS COMUNS DESTE MÓDULO</h3>
      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13px] leading-5 text-slate-400">
        {module.commonErrors.map((c) => <li key={c}>{c}</li>)}
      </ul>

      <h3 className="mt-4 text-xs font-black tracking-wider text-emerald-700">🎓 METODOLOGIA ANTI-TRAVA · 4 DEGRAUS</h3>
      <div className="mt-1.5 grid grid-cols-2 gap-2 text-[11.5px] leading-4 text-slate-600">
        <p className="rounded-lg border border-[#D3E0EE] bg-[#F7FAFD] p-2.5"><b className="text-[#3776AB]">🔮 A · Preveja</b><br />Teste de mesa antes de rodar.</p>
        <p className="rounded-lg border border-[#D3E0EE] bg-[#F7FAFD] p-2.5"><b className="text-emerald-700">🧩 B · Complete</b><br />Só a lógica central (# TODO).</p>
        <p className="rounded-lg border border-[#D3E0EE] bg-[#FFF8E1] p-2.5"><b className="text-amber-700">🔧 C · Depure</b><br />Ache o bug real na bancada.</p>
        <p className="rounded-lg border border-[#D3E0EE] bg-[#FDF2F8] p-2.5"><b className="text-pink-600">🚀 D · Crie do zero</b><br />E-P-S + dicas; referência só após 2 falhas.</p>
      </div>
    </section>
  );
}
