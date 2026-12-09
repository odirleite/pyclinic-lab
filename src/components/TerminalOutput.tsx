import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, Terminal, XCircle } from 'lucide-react';
import type { PythonRunResult } from '../types';

interface TerminalOutputProps {
  result: PythonRunResult | null;
  isValidationRun: boolean;
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({ result, isValidationRun }) => {
  return (
    <div className="flex flex-col rounded-xl border border-[#1E293B] bg-[#111827] overflow-hidden shadow-lg">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#1E293B] bg-[#0B1120]/70">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#06B6D4]" />
          <span className="text-xs font-mono font-semibold text-[#F1F5F9]">Terminal & Validação</span>
        </div>

        {result && (
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
              <Clock className="w-3 h-3" />
              {result.durationMs} ms
            </span>
            {result.ok ? (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/40">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isValidationRun ? 'APROVADO NOS TESTES' : 'EXECUÇÃO OK'}
              </span>
            ) : (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/40">
                {result.phase === 'timeout' ? (
                  <AlertTriangle className="w-3.5 h-3.5" />
                ) : (
                  <XCircle className="w-3.5 h-3.5" />
                )}
                {result.phase === 'timeout'
                  ? 'LOOP INTERROMPIDO'
                  : result.phase === 'validation'
                    ? 'FALHA NA VALIDAÇÃO'
                    : result.errorType || 'ERRO PYTHON'}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Terminal Body */}
      <div className="p-3.5 min-h-[175px] max-h-[260px] overflow-y-auto bg-[#0B1120] font-mono text-xs space-y-3">
        {!result && (
          <p className="text-slate-500">
            &gt; Aguardando execução. Clique em &quot;Executar&quot; para testar a saída ou em &quot;Validar na Bancada&quot; para rodar os testes automatizados.
          </p>
        )}

        {result && (
          <>
            {/* Didactic Error Box */}
            {!result.ok && result.didacticExplanation && (
              <div className="p-3 rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/10 text-amber-200 font-sans text-xs leading-relaxed">
                <div className="flex items-center gap-1.5 font-semibold text-[#F59E0B] mb-1">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Diagnóstico da Bancada ({result.errorType || 'Erro'})</span>
                </div>
                <p>{result.didacticExplanation}</p>
              </div>
            )}

            {/* Success Banner on Validation */}
            {result.ok && isValidationRun && (
              <div className="p-2.5 rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 text-emerald-200 font-sans text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>Todos os testes automatizados (`assert`) passaram com sucesso! Exercício concluído.</span>
              </div>
            )}

            {/* Captured stdout */}
            {result.stdout && (
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">
                  sys.stdout
                </div>
                <pre className="whitespace-pre-wrap text-[#F1F5F9] bg-[#111827] border border-[#1E293B] rounded-md p-2.5">
                  {result.stdout}
                </pre>
              </div>
            )}

            {/* Captured stderr or traceback */}
            {(result.stderr || (!result.ok && result.traceback)) && (
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#F59E0B] mb-1">
                  sys.stderr / traceback
                </div>
                <pre className="whitespace-pre-wrap text-amber-300/90 bg-[#111827] border border-[#F59E0B]/25 rounded-md p-2.5">
                  {result.stderr || result.traceback}
                </pre>
              </div>
            )}

            {result.ok && !result.stdout && !isValidationRun && (
              <p className="text-slate-400">
                &gt; Execução finalizada sem saída no stdout. Use print(...) para inspecionar valores.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};
