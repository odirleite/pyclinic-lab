import type { RunResult } from "../hooks/usePythonRunner";

interface Props {
  result: RunResult | null;
  mode: "run" | "validate" | null;
  busy: boolean;
  passedNow: boolean;
  alreadyCompleted: boolean;
}

export default function TerminalPanel({ result, mode, busy, passedNow, alreadyCompleted }: Props) {
  return (
    <section className="overflow-hidden rounded-xl border-2 border-[#3776AB] bg-[#0E2A47] shadow-[0_2px_10px_rgba(11,46,79,0.18)]" aria-label="Terminal Python">
      <header className="flex items-center justify-between border-b border-[#1D4E79] bg-[#0B2E4F] px-4 py-2.5">
        <span className="font-mono text-xs font-bold tracking-wider text-[#FFD43B]">🐍 TERMINAL · Python 3 (Pyodide)</span>
        <span className="flex items-center gap-2 text-xs">
          {busy && <span className="text-amber-400">executando…</span>}
          {result && !busy && (
            <>
              <span className={result.ok ? "text-emerald-400" : "text-red-400"}>
                {mode === "validate" ? (result.ok ? "✓ testes passaram" : "✗ testes falharam") : result.ok ? "✓ executou" : "✗ erro"}
              </span>
              <span className="text-slate-500">{result.durationMs} ms</span>
            </>
          )}
        </span>
      </header>
      <div className="max-h-64 min-h-[110px] overflow-auto p-4 font-mono text-[12.5px] leading-6">
        {!result && !busy && (
          <p className="text-slate-500">
            Saída do programa aparece aqui. Rode com <b className="text-slate-300">▶ Executar</b> ou valide com{" "}
            <b className="text-emerald-300">✅ Validar</b> (Ctrl+Enter). Erros vêm traduzidos em português didático.
          </p>
        )}
        {busy && <p className="text-amber-300">Rodando no Pyodide… loops infinitos são interrompidos em 5 s.</p>}
        {result?.stdout && <pre className="whitespace-pre-wrap text-slate-100">{result.stdout}</pre>}
        {result && !result.ok && result.friendlyError && (
          <div className="mt-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-amber-200">
            <p className="mb-1 font-semibold">💡 Leitura do erro (bancada)</p>
            <p className="whitespace-pre-wrap">{result.friendlyError}</p>
          </div>
        )}
        {result && !result.ok && result.stderr && (
          <details className="mt-2 text-slate-400">
            <summary className="cursor-pointer text-xs">stderr bruto do Python</summary>
            <pre className="mt-1 whitespace-pre-wrap text-red-300/90">{result.stderr}</pre>
          </details>
        )}
        {result?.ok && mode === "validate" && (
          <div className="mt-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-emerald-200">
            {alreadyCompleted
              ? "Código revalidado: exercício já estava concluído (sem XP duplicado)."
              : passedNow
                ? "🎉 Todos os testes ocultos (assert) passaram! Exercício concluído e XP creditado."
                : "Testes passaram."}
          </div>
        )}
      </div>
    </section>
  );
}
