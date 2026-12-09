import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Cpu, Lightbulb } from 'lucide-react';
import type { ModuleData } from '../types';

interface TheoryPaneProps {
  module: ModuleData;
}

export const TheoryPane: React.FC<TheoryPaneProps> = ({ module }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="rounded-xl border border-[#1E293B] bg-[#111827] overflow-hidden">
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 bg-[#0B1120]/60 border-b border-[#1E293B] text-left hover:bg-[#0B1120]/90 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#06B6D4]/20 text-[#06B6D4] border border-[#06B6D4]/40">
            {module.code}
          </span>
          <div>
            <h2 className="text-sm font-bold text-[#F1F5F9]">{module.title}</h2>
            <p className="text-[11px] text-slate-400">{module.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <BookOpen className="w-4 h-4 text-[#06B6D4]" />
          <span className="hidden sm:inline">{expanded ? 'Recolher Teoria' : 'Expandir Teoria'}</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {expanded && (
        <div className="p-4 space-y-4 max-h-[340px] overflow-y-auto">
          {module.theory.map((sec, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-[#1E293B] bg-[#0B1120]/70 p-3.5 space-y-2.5"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#06B6D4] flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                {sec.title}
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200 whitespace-pre-line">
                {sec.content}
              </p>

              {sec.benchAnalogy && (
                <div className="p-2.5 rounded-md border border-[#10B981]/30 bg-[#10B981]/10 text-xs text-emerald-200 flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#10B981]">Analogia de Bancada: </span>
                    {sec.benchAnalogy}
                  </div>
                </div>
              )}

              {sec.codeExample && (
                <pre className="p-2.5 rounded-md bg-[#0B1120] border border-[#1E293B] font-mono text-xs text-cyan-200 overflow-x-auto">
                  {sec.codeExample}
                </pre>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
