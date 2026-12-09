import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  HelpCircle,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Exercise, ExerciseProgress } from '../types';

interface ExercisePanelProps {
  exercise: Exercise;
  moduleExercises: Exercise[];
  exercisesProgress: Record<string, ExerciseProgress>;
  selectedPrediction: string;
  onSelectPrediction: (value: string) => void;
  onSelectExercise: (exerciseId: string) => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

const TYPE_META: Record<
  Exercise['type'],
  { label: string; badgeClass: string; desc: string }
> = {
  A: {
    label: 'Tipo A • Previsão / Teste de Mesa',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
    desc: 'Preveja a saída antes de executar no Python.',
  },
  B: {
    label: 'Tipo B • Completar Lacunas',
    badgeClass: 'bg-[#06B6D4]/15 text-[#06B6D4] border-[#06B6D4]/40',
    desc: 'Preencha os trechos # TODO: no esqueleto.',
  },
  C: {
    label: 'Tipo C • Debug na Bancada',
    badgeClass: 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/40',
    desc: 'Encontre e corrija o bug real no código.',
  },
  D: {
    label: 'Tipo D • Desafio E-P-S do Zero',
    badgeClass: 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40',
    desc: 'Construa Entrada → Processamento → Saída.',
  },
};

export const ExercisePanel: React.FC<ExercisePanelProps> = ({
  exercise,
  moduleExercises,
  exercisesProgress,
  selectedPrediction,
  onSelectPrediction,
  onSelectExercise,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) => {
  const [showHint1, setShowHint1] = useState(false);
  const [showHint2, setShowHint2] = useState(false);
  const [showRef, setShowRef] = useState(false);

  useEffect(() => {
    setShowHint1(false);
    setShowHint2(false);
    setShowRef(false);
  }, [exercise.id]);

  const progress = exercisesProgress[exercise.id];
  const isCompleted = progress?.completed ?? false;
  const attempts = progress?.attempts ?? 0;
  const referenceUnlocked = attempts >= 2 || isCompleted;
  const remainingAttemptsForRef = Math.max(0, 2 - attempts);
  const typeMeta = TYPE_META[exercise.type];

  return (
    <div className="rounded-xl border border-[#1E293B] bg-[#111827] overflow-hidden flex flex-col">
      {/* Exercise switcher pills inside module */}
      <div className="px-4 py-2.5 border-b border-[#1E293B] bg-[#0B1120]/60 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {moduleExercises.map((ex) => {
            const done = exercisesProgress[ex.id]?.completed;
            const active = ex.id === exercise.id;
            return (
              <button
                key={ex.id}
                onClick={() => onSelectExercise(ex.id)}
                className={`px-2 py-1 rounded text-[11px] font-mono font-semibold border transition-colors flex items-center gap-1 ${
                  active
                    ? 'bg-[#06B6D4]/20 text-[#06B6D4] border-[#06B6D4]'
                    : done
                      ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40 hover:bg-[#10B981]/25'
                      : 'bg-[#111827] text-slate-400 border-[#1E293B] hover:text-[#F1F5F9]'
                }`}
                title={`${ex.title} (Tipo ${ex.type})`}
              >
                <span>
                  {ex.order}.{ex.type}
                </span>
                {done && <CheckCircle2 className="w-3 h-3" />}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className="p-1.5 rounded border border-[#1E293B] bg-[#111827] text-slate-300 hover:text-white disabled:opacity-35"
            title="Exercício anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onNext}
            disabled={!hasNext}
            className="p-1.5 rounded border border-[#1E293B] bg-[#111827] text-slate-300 hover:text-white disabled:opacity-35"
            title="Próximo exercício"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Exercise Detail Body */}
      <div className="p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${typeMeta.badgeClass}`}>
              {typeMeta.label}
            </span>
            <span className="px-2 py-0.5 rounded-md border border-[#1E293B] bg-[#0B1120] text-[11px] text-slate-300">
              {exercise.contextTag}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-[#06B6D4]">+{exercise.xp} XP</span>
            {isCompleted ? (
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981] text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Concluído via Pyodide
              </span>
            ) : (
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-800/80 border border-[#1E293B] text-slate-400 text-[11px]">
                <Lock className="w-3 h-3" />
                Passe nos testes para concluir
              </span>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-[#F1F5F9]">{exercise.title}</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">{exercise.prompt}</p>
        </div>

        {/* Type A Prediction Options */}
        {exercise.type === 'A' && exercise.predictionOptions && (
          <div className="p-3.5 rounded-lg border border-sky-500/30 bg-sky-500/5 space-y-2.5">
            <div className="text-xs font-semibold text-sky-300">
              Qual será a saída exata no terminal? (Selecione antes de validar no Python)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {exercise.predictionOptions.map((option) => {
                const selected = selectedPrediction === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onSelectPrediction(option)}
                    className={`text-left px-3 py-2 rounded-md border font-mono text-xs transition-colors ${
                      selected
                        ? 'bg-[#06B6D4]/20 border-[#06B6D4] text-[#F1F5F9]'
                        : 'bg-[#0B1120] border-[#1E293B] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Type D Structured E-P-S Box */}
        {exercise.eps && (
          <div className="grid grid-cols-1 gap-2 rounded-lg border border-[#1E293B] bg-[#0B1120] p-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#10B981]">
              Roteiro E-P-S (Entrada → Processamento → Saída)
            </div>
            <div className="text-xs text-slate-300">
              <span className="font-semibold text-[#06B6D4]">Entrada: </span>
              {exercise.eps.entrada}
            </div>
            <div className="text-xs text-slate-300">
              <span className="font-semibold text-[#F59E0B]">Processamento: </span>
              {exercise.eps.processamento}
            </div>
            <div className="text-xs text-slate-300">
              <span className="font-semibold text-[#10B981]">Saída: </span>
              {exercise.eps.saida}
            </div>
          </div>
        )}

        {/* Progressive Hints + Locked Reference Code */}
        <div className="pt-2 border-t border-[#1E293B] space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHint1((v) => !v)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#1E293B] bg-[#0B1120] hover:border-[#06B6D4]/50 text-xs text-slate-300 transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>{showHint1 ? 'Ocultar Dica 1' : 'Dica 1 (Lógica)'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHint2((v) => !v)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#1E293B] bg-[#0B1120] hover:border-[#F59E0B]/50 text-xs text-slate-300 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>{showHint2 ? 'Ocultar Dica 2' : 'Dica 2 (Estrutura Python)'}</span>
            </button>

            <button
              type="button"
              disabled={!referenceUnlocked}
              onClick={() => setShowRef((v) => !v)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs transition-colors ${
                referenceUnlocked
                  ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20'
                  : 'border-[#1E293B] bg-[#0B1120] text-slate-500 cursor-not-allowed'
              }`}
              title={
                referenceUnlocked
                  ? 'Exibir código de referência'
                  : `Disponível após 2 tentativas falhas (restam ${remainingAttemptsForRef})`
              }
            >
              {referenceUnlocked ? <Eye className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span>
                {referenceUnlocked
                  ? showRef
                    ? 'Ocultar Referência'
                    : 'Código de Referência'
                  : `Referência (bloqueada: ${remainingAttemptsForRef} tent. restante${remainingAttemptsForRef > 1 ? 's' : ''})`}
              </span>
            </button>
          </div>

          {showHint1 && (
            <div className="p-2.5 rounded-md border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-xs text-cyan-100">
              <strong className="text-[#06B6D4]">Dica 1 (Lógica): </strong>
              {exercise.hint1}
            </div>
          )}

          {showHint2 && (
            <div className="p-2.5 rounded-md border border-[#F59E0B]/30 bg-[#F59E0B]/10 text-xs text-amber-100">
              <strong className="text-[#F59E0B]">Dica 2 (Python): </strong>
              {exercise.hint2}
            </div>
          )}

          {showRef && referenceUnlocked && (
            <div className="rounded-md border border-[#10B981]/30 bg-[#0B1120] p-3">
              <div className="text-[11px] font-semibold text-[#10B981] mb-1.5">
                Código de Referência (estude a lógica e teste na bancada):
              </div>
              <pre className="font-mono text-xs text-emerald-200 overflow-x-auto whitespace-pre">
                {exercise.referenceSolution}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
