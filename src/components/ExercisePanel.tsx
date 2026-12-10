import type { Exercise } from "../types";
import { TYPE_META } from "../data/content";

interface Props {
  exercise: Exercise;
  completed: boolean;
  attempts: number;
  hintsRevealed: number;
  onRevealHint: (n: number) => void;
  onPickOption: (option: string) => void;
  onShowSolution: () => void;
  solutionVisible: boolean;
}

export default function ExercisePanel({ exercise: e, completed, attempts, hintsRevealed, onRevealHint, onPickOption, onShowSolution, solutionVisible }: Props) {
  const meta = TYPE_META[e.type];
  const failedAttempts = attempts; // validation attempts recorded in App (each failed validation counts)
  const canSeeSolution = failedAttempts >= 2 || completed;

  return (
    <section className="rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] p-5" aria-label={`Exercício ${e.title}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded px-2 py-0.5 font-mono text-[11px] font-bold" style={{ background: `${meta.color}26`, color: meta.color }}>
          {meta.label}
        </span>
        <span className="rounded-full bg-[#FFD43B] px-2.5 py-0.5 text-[11px] font-black text-[#0B2E4F]">⭐ +{e.xp} XP</span>
        {completed ? (
          <span className="text-[11px] font-semibold text-emerald-700">✅ Concluído pelo Pyodide (assert)</span>
        ) : (
          <span className="text-[11px] text-slate-500">{attempts} tentativa(s) de validação</span>
        )}
      </div>
      <h2 className="mt-2 text-lg font-black text-[#14497A]">🐍 {e.title}</h2>
      <p className="mt-1 text-[12px] text-slate-500">{meta.desc}</p>
      <div className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-700">{e.prompt}</div>

      {e.guide && (
        <div className="mt-4 space-y-1.5" aria-label="Guia do exercício: o que faz, para que serve, como usar">
          <h3 className="text-xs font-black tracking-wider text-[#14497A]">📖 GUIA DESTE EXERCÍCIO — o que faz · para que serve · como usar</h3>
          <p className="rounded-lg border-l-4 border-[#3776AB] bg-[#EEF4FA] px-3 py-2 text-[13px] leading-5 text-slate-700">
            <b className="text-[#14497A]">🔍 O que faz:</b> {e.guide.what}
          </p>
          <p className="rounded-lg border-l-4 border-[#FFD43B] bg-[#FFF8E1] px-3 py-2 text-[13px] leading-5 text-slate-700">
            <b className="text-amber-800">🎯 Para que serve:</b> {e.guide.why}
          </p>
          <p className="rounded-lg border-l-4 border-emerald-500 bg-emerald-50 px-3 py-2 text-[13px] leading-5 text-slate-700">
            <b className="text-emerald-800">🛠️ Como usar:</b> {e.guide.how}
          </p>
        </div>
      )}

      {e.type === "A" && e.options && (
        <div className="mt-4">
          <p className="text-xs font-bold tracking-wider text-[#3776AB]">SUA PREVISÃO (clique → entra em `resposta`)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {e.options.map((o) => (
              <button key={o} onClick={() => onPickOption(o)} className="rounded-lg border border-[#3776AB]/50 bg-[#3776AB]/10 px-3 py-1.5 font-mono text-xs text-[#14497A] hover:bg-[#3776AB]/20">
                {o}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => onRevealHint(1)}
          disabled={hintsRevealed >= 1}
          className="rounded-lg border border-[#D3E0EE] bg-[#F7FAFD] px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40"
        >
          💡 Dica 1 · lógica em português
        </button>
        <button
          onClick={() => onRevealHint(2)}
          disabled={hintsRevealed >= 2 || hintsRevealed < 1}
          className="rounded-lg border border-[#D3E0EE] bg-[#F7FAFD] px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40"
          title={hintsRevealed < 1 ? "Revele a Dica 1 primeiro (progressivo)" : undefined}
        >
          💡 Dica 2 · estrutura Python
        </button>
        <button
          onClick={onShowSolution}
          disabled={!canSeeSolution}
          className="rounded-lg border border-amber-500/50 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-800 disabled:cursor-not-allowed disabled:opacity-40"
          title={canSeeSolution ? "Mostra o código de referência no editor" : "Liberado após 2 tentativas de validação falhas"}
        >
          👁 {canSeeSolution ? "Ver código de referência" : `Referência bloqueada (faltam ${Math.max(0, 2 - failedAttempts)} falhas)`}
        </button>
      </div>

      {hintsRevealed >= 1 && (
        <p className="mt-3 rounded-lg border border-cyan-500/25 bg-cyan-500/5 p-3 text-[13px] leading-5 text-[#14497A]">
          <b>Dica 1:</b> {e.hints[0]}
        </p>
      )}
      {hintsRevealed >= 2 && (
        <p className="mt-2 rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-3 font-mono text-[12.5px] leading-5 text-emerald-800">
          <b className="font-sans">Dica 2:</b> {e.hints[1]}
        </p>
      )}
      {solutionVisible && (
        <p className="mt-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-[12.5px] leading-5 text-amber-800">
          <b>Referência carregada no editor.</b> Leia linha a linha, feche e reescreva sem colar — a validação continua exigindo o seu código com os nomes do enunciado.
        </p>
      )}
      {completed && (
        <p className="mt-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-[13px] leading-5 text-emerald-800">
          <b>Por que passou:</b> {e.explanation}
        </p>
      )}
    </section>
  );
}
