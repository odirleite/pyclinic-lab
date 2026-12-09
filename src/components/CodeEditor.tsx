import React, { useMemo, useRef } from 'react';
import { Play, RotateCcw, Square, CheckCircle2, Code2 } from 'lucide-react';
import type { PythonEngineStatus } from '../types';

interface CodeEditorProps {
  code: string;
  onChange: (newCode: string) => void;
  onRun: () => void;
  onValidate: () => void;
  onStop: () => void;
  onReset: () => void;
  pythonStatus: PythonEngineStatus;
  readOnly?: boolean;
  validateLabel?: string;
  showRunOnlyButton?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  onChange,
  onRun,
  onValidate,
  onStop,
  onReset,
  pythonStatus,
  readOnly = false,
  validateLabel = 'Validar na Bancada',
  showRunOnlyButton = true,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const lines = useMemo(() => {
    const count = Math.max(12, code.split('\n').length);
    return Array.from({ length: count }, (_, idx) => idx + 1);
  }, [code]);

  const handleScroll = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (readOnly) return;
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = code.substring(0, start) + '    ' + code.substring(end);
      onChange(updated);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 4;
          textareaRef.current.selectionEnd = start + 4;
        }
      });
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (pythonStatus === 'ready') {
        onValidate();
      }
    }
  };

  const isRunning = pythonStatus === 'running';
  const isDisabled = pythonStatus === 'loading' || pythonStatus === 'error';

  return (
    <div className="flex flex-col rounded-xl border border-[#1E293B] bg-[#111827] overflow-hidden shadow-lg">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-b border-[#1E293B] bg-[#0B1120]/70">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[#06B6D4]" />
          <span className="text-xs font-mono font-semibold text-[#F1F5F9]">bancada.py</span>
          {readOnly && (
            <span className="text-[11px] px-2 py-0.5 rounded bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30">
              Modo Leitura (Teste de Mesa)
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!readOnly && (
            <button
              onClick={onReset}
              disabled={isRunning}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#1E293B] bg-[#111827] hover:bg-slate-800 text-xs text-slate-300 transition-colors disabled:opacity-50"
              title="Restaurar código inicial do exercício"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar</span>
            </button>
          )}

          {isRunning ? (
            <button
              onClick={onStop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F59E0B] hover:bg-amber-400 text-[#0B1120] text-xs font-semibold transition-colors"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Parar Execução</span>
            </button>
          ) : (
            <>
              {showRunOnlyButton && !readOnly && (
                <button
                  onClick={onRun}
                  disabled={isDisabled}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#06B6D4]/50 bg-[#06B6D4]/10 hover:bg-[#06B6D4]/20 text-[#06B6D4] text-xs font-semibold transition-colors disabled:opacity-40"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Executar</span>
                </button>
              )}

              <button
                onClick={onValidate}
                disabled={isDisabled}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#10B981] hover:bg-emerald-400 text-[#0B1120] text-xs font-bold transition-colors disabled:opacity-40"
                title="Ctrl+Enter para validar"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{validateLabel}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Editor Body with Line Numbers */}
      <div className="relative flex h-[280px] sm:h-[310px] bg-[#0B1120]">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="select-none w-11 py-3 pr-2.5 text-right font-mono text-xs leading-6 text-slate-500 bg-[#0B1120] border-r border-[#1E293B] overflow-hidden"
        >
          {lines.map((ln) => (
            <div key={ln}>{ln}</div>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          readOnly={readOnly}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          className={`flex-1 w-full h-full p-3 bg-transparent font-mono text-[13px] leading-6 text-[#F1F5F9] resize-none focus:outline-none overflow-auto whitespace-pre ${
            readOnly ? 'opacity-90 cursor-default' : ''
          }`}
          placeholder="# Escreva seu código Python 3 aqui..."
        />
      </div>

      <div className="px-3.5 py-1.5 border-t border-[#1E293B] bg-[#0B1120]/60 flex items-center justify-between text-[11px] text-slate-400">
        <span>Tab = 4 espaços • Ctrl+Enter = Validar</span>
        <span>Pyodide WebAssembly (Python 3 real)</span>
      </div>
    </div>
  );
};
