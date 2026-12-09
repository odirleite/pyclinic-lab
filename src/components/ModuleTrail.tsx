import React from 'react';
import { CheckCircle2, Clock, Lock, PlayCircle } from 'lucide-react';
import type { ExerciseProgress, ModuleData } from '../types';

interface ModuleTrailProps {
  modules: ModuleData[];
  exercisesProgress: Record<string, ExerciseProgress>;
  activeExerciseId: string;
  onOpenExercise: (moduleId: string, exerciseId: string) => void;
}

export const ModuleTrail: React.FC<ModuleTrailProps> = ({
  modules,
  exercisesProgress,
  activeExerciseId,
  onOpenExercise,
}) => {
  const totalEx = modules.reduce((acc, m) => acc + m.exercises.length, 0);
  const doneEx = modules.reduce(
    (acc, m) => acc + m.exercises.filter((e) => exercisesProgress[e.id]?.completed).length,
    0
  );
  const overallPct = totalEx > 0 ? Math.round((doneEx / totalEx) * 100) : 0;

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-6 space-y-6">
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#F1F5F9]">
            Trilha Progressiva — Engenharia Clínica & Lógica Python
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            8 módulos e {totalEx} desafios reais validados no Pyodide. Nenhum exercício pode ser marcado manualmente: conclua passando nos testes automatizados.
          </p>
        </div>

        <div className="min-w-[220px]">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-300 font-medium">Progresso Geral</span>
            <span className="font-mono font-bold text-[#10B981]">
              {doneEx}/{totalEx} ({overallPct}%)
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#0B1120] border border-[#1E293B] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#06B6D4] to-[#10B981] transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((mod) => {
          const completedInMod = mod.exercises.filter(
            (e) => exercisesProgress[e.id]?.completed
          ).length;
          const modPct = Math.round((completedInMod / mod.exercises.length) * 100);
          const allDone = completedInMod === mod.exercises.length;

          return (
            <div
              key={mod.id}
              className={`rounded-xl border p-4 bg-[#111827] flex flex-col justify-between gap-4 transition-colors ${
                allDone ? 'border-[#10B981]/50' : 'border-[#1E293B]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-[#06B6D4]/15 text-[#06B6D4] border border-[#06B6D4]/40">
                      {mod.code}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#F1F5F9]">{mod.title}</h3>
                      <p className="text-[11px] text-slate-400">{mod.domainFocus}</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-[11px] text-slate-400 shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    {mod.estimatedMinutes} min
                  </span>
                </div>

                <p className="text-xs text-slate-300">{mod.subtitle}</p>

                <div className="pt-1">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-slate-400">
                      {completedInMod} de {mod.exercises.length} desafios concluídos
                    </span>
                    <span className="font-mono text-[#10B981] font-semibold">{modPct}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#0B1120] overflow-hidden">
                    <div
                      className="h-full bg-[#10B981] transition-all"
                      style={{ width: `${modPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Exercise list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {mod.exercises.map((ex) => {
                  const done = exercisesProgress[ex.id]?.completed ?? false;
                  const active = ex.id === activeExerciseId;
                  return (
                    <button
                      key={ex.id}
                      onClick={() => onOpenExercise(mod.id, ex.id)}
                      className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border text-left text-xs transition-colors ${
                        active
                          ? 'bg-[#06B6D4]/15 border-[#06B6D4] text-[#F1F5F9]'
                          : done
                            ? 'bg-[#10B981]/10 border-[#10B981]/35 text-emerald-100 hover:bg-[#10B981]/20'
                            : 'bg-[#0B1120] border-[#1E293B] text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-[#06B6D4]">
                            {ex.type}
                          </span>
                          <span className="truncate font-medium">{ex.title}</span>
                        </div>
                      </div>
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                      ) : active ? (
                        <PlayCircle className="w-4 h-4 text-[#06B6D4] shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
