import { useCallback, useEffect, useMemo, useState } from 'react';
import { CodeEditor } from './components/CodeEditor';
import { CmmsSimulator } from './components/CmmsSimulator';
import { ExercisePanel } from './components/ExercisePanel';
import { FlashcardsView } from './components/FlashcardsView';
import { HeaderBar, type ActiveTab } from './components/HeaderBar';
import { ModuleTrail } from './components/ModuleTrail';
import { TerminalOutput } from './components/TerminalOutput';
import { TheoryPane } from './components/TheoryPane';
import { FLASHCARDS } from './data/flashcards';
import { MODULES, TOTAL_EXERCISES } from './data/modules';
import { useLabStore } from './hooks/useLabStore';
import { usePythonRunner } from './hooks/usePythonRunner';
import type { PythonRunResult } from './types';

export function App() {
  const {
    state,
    setActiveExercise,
    updateExerciseCode,
    updateExercisePrediction,
    recordValidationResult,
    recordFlashcardReview,
    addCmmsAsset,
    updateCmmsAssetStatus,
    addCmmsOrder,
    closeCmmsOrder,
    exportBackupJson,
    importBackupJson,
  } = useLabStore();

  const { status: pythonStatus, statusLabel, runPython, stopExecution, reloadEngine } =
    usePythonRunner();

  const [activeTab, setActiveTab] = useState<ActiveTab>('workspace');
  const [terminalResult, setTerminalResult] = useState<PythonRunResult | null>(null);
  const [isValidationRun, setIsValidationRun] = useState(false);
  const [toast, setToast] = useState<{ kind: 'success' | 'warn'; message: string } | null>(null);

  const showToast = useCallback((kind: 'success' | 'warn', message: string) => {
    setToast({ kind, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const flatExercises = useMemo(
    () => MODULES.flatMap((m) => m.exercises),
    []
  );

  const activeModule = useMemo(
    () => MODULES.find((m) => m.id === state.activeModuleId) ?? MODULES[0],
    [state.activeModuleId]
  );

  const activeExercise = useMemo(() => {
    return (
      activeModule.exercises.find((e) => e.id === state.activeExerciseId) ??
      activeModule.exercises[0]
    );
  }, [activeModule, state.activeExerciseId]);

  const currentFlatIndex = flatExercises.findIndex((e) => e.id === activeExercise.id);

  const currentCode =
    state.exercises[activeExercise.id]?.code ?? activeExercise.starterCode;
  const currentPrediction =
    state.exercises[activeExercise.id]?.predictionInput ?? '';

  const completedCount = useMemo(
    () =>
      flatExercises.filter((ex) => state.exercises[ex.id]?.completed).length,
    [flatExercises, state.exercises]
  );

  const handleSelectExercise = (moduleId: string, exerciseId: string) => {
    setActiveExercise(moduleId, exerciseId);
    setTerminalResult(null);
    setIsValidationRun(false);
    setActiveTab('workspace');
  };

  const handleNavigateOffset = (offset: number) => {
    const target = flatExercises[currentFlatIndex + offset];
    if (!target) return;
    setActiveExercise(target.moduleId, target.id);
    setTerminalResult(null);
    setIsValidationRun(false);
  };

  const handleRunOnly = async () => {
    setIsValidationRun(false);
    const res = await runPython(currentCode);
    setTerminalResult(res);
  };

  const handleValidate = async () => {
    if (activeExercise.type === 'A' && !currentPrediction) {
      showToast('warn', 'Selecione uma previsão de saída antes de validar no Python!');
      return;
    }

    const wasAlreadyCompleted = state.exercises[activeExercise.id]?.completed ?? false;
    setIsValidationRun(true);

    const res = await runPython(currentCode, {
      testCode: activeExercise.testCode,
      predictedOutput: activeExercise.type === 'A' ? currentPrediction : undefined,
    });

    setTerminalResult(res);
    recordValidationResult(
      activeExercise.id,
      currentCode,
      res.ok,
      activeExercise.xp,
      activeExercise.type === 'A' ? currentPrediction : undefined
    );

    if (res.ok && !wasAlreadyCompleted) {
      showToast(
        'success',
        `Parabéns! Desafio validado no Pyodide (+${activeExercise.xp} XP).`
      );
    }
  };

  const handleResetCode = () => {
    updateExerciseCode(activeExercise.id, activeExercise.starterCode);
    setTerminalResult(null);
    setIsValidationRun(false);
  };

  const handleImportBackup = (rawJson: string) => {
    const res = importBackupJson(rawJson);
    showToast(res.ok ? 'success' : 'warn', res.message);
    setTerminalResult(null);
  };

  const handleExportBackup = () => {
    exportBackupJson();
    showToast('success', 'Backup .json exportado com sucesso!');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-[#F1F5F9]">
      <HeaderBar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        xp={state.xp}
        completedCount={completedCount}
        totalExercises={TOTAL_EXERCISES}
        pythonStatus={pythonStatus}
        pythonStatusLabel={statusLabel}
        onReloadEngine={reloadEngine}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
      />

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm">
          <div
            className={`px-4 py-3 rounded-lg border shadow-2xl text-xs font-semibold ${
              toast.kind === 'success'
                ? 'bg-[#111827] border-[#10B981] text-[#10B981]'
                : 'bg-[#111827] border-[#F59E0B] text-[#F59E0B]'
            }`}
          >
            {toast.message}
          </div>
        </div>
      )}

      <main className="flex-1">
        {activeTab === 'workspace' && (
          <div className="max-w-[1600px] mx-auto px-4 py-4 space-y-4">
            {/* Compact Module Switcher Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {MODULES.map((mod) => {
                const isSelected = mod.id === activeModule.id;
                const doneInMod = mod.exercises.filter(
                  (e) => state.exercises[e.id]?.completed
                ).length;
                return (
                  <button
                    key={mod.id}
                    onClick={() => handleSelectExercise(mod.id, mod.exercises[0].id)}
                    className={`shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-colors ${
                      isSelected
                        ? 'bg-[#06B6D4]/15 border-[#06B6D4] text-[#F1F5F9]'
                        : 'bg-[#111827] border-[#1E293B] text-slate-400 hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span className="font-mono font-bold text-[#06B6D4]">{mod.code}</span>
                    <span className="hidden xl:inline truncate max-w-[140px]">{mod.title}</span>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#0B1120] text-[#10B981]">
                      {doneInMod}/{mod.exercises.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Split Workbench: Left (Theory + Methodology) / Right (Editor + Terminal) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-6 space-y-4">
                <TheoryPane module={activeModule} />
                <ExercisePanel
                  exercise={activeExercise}
                  moduleExercises={activeModule.exercises}
                  exercisesProgress={state.exercises}
                  selectedPrediction={currentPrediction}
                  onSelectPrediction={(val) =>
                    updateExercisePrediction(activeExercise.id, val)
                  }
                  onSelectExercise={(exId) =>
                    handleSelectExercise(activeModule.id, exId)
                  }
                  onPrev={() => handleNavigateOffset(-1)}
                  onNext={() => handleNavigateOffset(1)}
                  hasPrev={currentFlatIndex > 0}
                  hasNext={currentFlatIndex < flatExercises.length - 1}
                />
              </div>

              <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-[76px]">
                <CodeEditor
                  code={currentCode}
                  onChange={(newCode) =>
                    updateExerciseCode(activeExercise.id, newCode)
                  }
                  onRun={handleRunOnly}
                  onValidate={handleValidate}
                  onStop={stopExecution}
                  onReset={handleResetCode}
                  pythonStatus={pythonStatus}
                  readOnly={activeExercise.type === 'A'}
                  validateLabel={
                    activeExercise.type === 'A'
                      ? 'Validar Previsão no Python'
                      : 'Validar na Bancada'
                  }
                  showRunOnlyButton={activeExercise.type !== 'A'}
                />
                <TerminalOutput
                  result={terminalResult}
                  isValidationRun={isValidationRun}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'trail' && (
          <ModuleTrail
            modules={MODULES}
            exercisesProgress={state.exercises}
            activeExerciseId={activeExercise.id}
            onOpenExercise={handleSelectExercise}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            cards={FLASHCARDS}
            reviewStates={state.flashcards}
            onReviewCard={recordFlashcardReview}
          />
        )}

        {activeTab === 'cmms' && (
          <CmmsSimulator
            assets={state.cmmsAssets}
            orders={state.cmmsOrders}
            onAddAsset={addCmmsAsset}
            onUpdateAssetStatus={updateCmmsAssetStatus}
            onAddOrder={addCmmsOrder}
            onCloseOrder={closeCmmsOrder}
          />
        )}
      </main>
    </div>
  );
}

export default App;
