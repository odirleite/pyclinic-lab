import { useCallback, useEffect, useState } from 'react';
import type {
  AppState,
  CmmsAsset,
  CmmsWorkOrder,
  ExerciseProgress,
  FlashcardReviewState,
} from '../types';
import { INITIAL_CMMS_ASSETS, INITIAL_CMMS_ORDERS } from '../data/cmmsDefaults';

const STORAGE_KEY = 'pyclinic_lab_state_v1';
const CURRENT_VERSION = 1;

export function createDefaultState(): AppState {
  return {
    version: CURRENT_VERSION,
    xp: 0,
    activeModuleId: 'm0',
    activeExerciseId: 'm0-e1',
    exercises: {},
    flashcards: {},
    cmmsAssets: INITIAL_CMMS_ASSETS,
    cmmsOrders: INITIAL_CMMS_ORDERS,
    updatedAt: Date.now(),
  };
}

function loadInitialState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (!parsed || typeof parsed !== 'object') return createDefaultState();

    const base = createDefaultState();
    return {
      version: CURRENT_VERSION,
      xp: typeof parsed.xp === 'number' && parsed.xp >= 0 ? parsed.xp : 0,
      activeModuleId: typeof parsed.activeModuleId === 'string' ? parsed.activeModuleId : base.activeModuleId,
      activeExerciseId: typeof parsed.activeExerciseId === 'string' ? parsed.activeExerciseId : base.activeExerciseId,
      exercises: parsed.exercises && typeof parsed.exercises === 'object' ? parsed.exercises : {},
      flashcards: parsed.flashcards && typeof parsed.flashcards === 'object' ? parsed.flashcards : {},
      cmmsAssets: Array.isArray(parsed.cmmsAssets) ? parsed.cmmsAssets : base.cmmsAssets,
      cmmsOrders: Array.isArray(parsed.cmmsOrders) ? parsed.cmmsOrders : base.cmmsOrders,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return createDefaultState();
  }
}

export function useLabStore() {
  const [state, setState] = useState<AppState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state]);

  const setActiveExercise = useCallback((moduleId: string, exerciseId: string) => {
    setState((prev) => ({
      ...prev,
      activeModuleId: moduleId,
      activeExerciseId: exerciseId,
      updatedAt: Date.now(),
    }));
  }, []);

  const updateExerciseCode = useCallback((exerciseId: string, code: string) => {
    setState((prev) => {
      const existing: ExerciseProgress = prev.exercises[exerciseId] ?? {
        completed: false,
        attempts: 0,
        code,
      };
      return {
        ...prev,
        exercises: {
          ...prev.exercises,
          [exerciseId]: {
            ...existing,
            code,
          },
        },
        updatedAt: Date.now(),
      };
    });
  }, []);

  const updateExercisePrediction = useCallback((exerciseId: string, predictionInput: string) => {
    setState((prev) => {
      const existing: ExerciseProgress = prev.exercises[exerciseId] ?? {
        completed: false,
        attempts: 0,
        code: '',
      };
      return {
        ...prev,
        exercises: {
          ...prev.exercises,
          [exerciseId]: {
            ...existing,
            predictionInput,
          },
        },
        updatedAt: Date.now(),
      };
    });
  }, []);

  /**
   * Anti-trava enforcement: an exercise can ONLY be marked completed when
   * `passed === true` from real Pyodide validation.
   */
  const recordValidationResult = useCallback(
    (exerciseId: string, code: string, passed: boolean, xpReward: number, predictionInput?: string) => {
      setState((prev) => {
        const existing: ExerciseProgress = prev.exercises[exerciseId] ?? {
          completed: false,
          attempts: 0,
          code,
        };
        const alreadyCompleted = existing.completed;
        const awardedXp = passed && !alreadyCompleted ? xpReward : 0;

        return {
          ...prev,
          xp: prev.xp + awardedXp,
          exercises: {
            ...prev.exercises,
            [exerciseId]: {
              ...existing,
              code,
              predictionInput: predictionInput ?? existing.predictionInput,
              attempts: passed ? existing.attempts : existing.attempts + 1,
              completed: alreadyCompleted || passed,
              completedAt: passed && !alreadyCompleted ? Date.now() : existing.completedAt,
            },
          },
          updatedAt: Date.now(),
        };
      });
    },
    []
  );

  const recordFlashcardReview = useCallback((cardId: string, mastered: boolean) => {
    const now = Date.now();
    // Simple spaced repetition intervals:
    // "Errei / Revisar em breve" -> 2 minutes
    // "Dominei" -> scales 12h, 2d, 5d, 10d...
    setState((prev) => {
      const current: FlashcardReviewState = prev.flashcards[cardId] ?? {
        cardId,
        status: 'new',
        reviewsCount: 0,
        masteredCount: 0,
        nextReviewAt: now,
        lastReviewedAt: now,
      };

      const nextMasteredCount = mastered ? current.masteredCount + 1 : 0;
      const intervalMs = mastered
        ? Math.min(14, Math.pow(2, Math.max(0, nextMasteredCount - 1))) * 12 * 60 * 60 * 1000
        : 2 * 60 * 1000;

      const xpGain = mastered ? 15 : 5;

      return {
        ...prev,
        xp: prev.xp + xpGain,
        flashcards: {
          ...prev.flashcards,
          [cardId]: {
            cardId,
            status: mastered ? 'mastered' : 'learning',
            reviewsCount: current.reviewsCount + 1,
            masteredCount: nextMasteredCount,
            nextReviewAt: now + intervalMs,
            lastReviewedAt: now,
          },
        },
        updatedAt: now,
      };
    });
  }, []);

  const addCmmsAsset = useCallback((asset: Omit<CmmsAsset, 'id'>) => {
    setState((prev) => ({
      ...prev,
      cmmsAssets: [
        {
          ...asset,
          id: `asset-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        },
        ...prev.cmmsAssets,
      ],
      updatedAt: Date.now(),
    }));
  }, []);

  const updateCmmsAssetStatus = useCallback((assetId: string, status: CmmsAsset['status']) => {
    setState((prev) => ({
      ...prev,
      cmmsAssets: prev.cmmsAssets.map((a) => (a.id === assetId ? { ...a, status } : a)),
      updatedAt: Date.now(),
    }));
  }, []);

  const addCmmsOrder = useCallback((order: Omit<CmmsWorkOrder, 'id' | 'code' | 'createdAt'>) => {
    setState((prev) => {
      const nextNum = 101 + prev.cmmsOrders.length;
      const newOrder: CmmsWorkOrder = {
        ...order,
        id: `os-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        code: `OS-2026-0${nextNum}`,
        createdAt: new Date().toISOString().slice(0, 16),
      };
      return {
        ...prev,
        cmmsOrders: [newOrder, ...prev.cmmsOrders],
        updatedAt: Date.now(),
      };
    });
  }, []);

  const closeCmmsOrder = useCallback((orderId: string, downtimeHours: number, repairHours: number) => {
    setState((prev) => ({
      ...prev,
      cmmsOrders: prev.cmmsOrders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'Concluída',
              downtimeHours,
              repairHours,
              closedAt: new Date().toISOString().slice(0, 16),
            }
          : o
      ),
      updatedAt: Date.now(),
    }));
  }, []);

  const exportBackupJson = useCallback(() => {
    const payload = {
      app: 'PyClinic Lab',
      exportedAt: new Date().toISOString(),
      state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pyclinic-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importBackupJson = useCallback((rawText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(rawText);
      const candidate = parsed?.state && typeof parsed.state === 'object' ? parsed.state : parsed;

      if (
        !candidate ||
        typeof candidate !== 'object' ||
        typeof candidate.xp !== 'number' ||
        typeof candidate.exercises !== 'object'
      ) {
        return { ok: false, message: 'Arquivo JSON inválido: estrutura de backup do PyClinic Lab não reconhecida.' };
      }

      const base = createDefaultState();
      const restored: AppState = {
        version: CURRENT_VERSION,
        xp: Math.max(0, candidate.xp),
        activeModuleId: typeof candidate.activeModuleId === 'string' ? candidate.activeModuleId : base.activeModuleId,
        activeExerciseId: typeof candidate.activeExerciseId === 'string' ? candidate.activeExerciseId : base.activeExerciseId,
        exercises: candidate.exercises ?? {},
        flashcards: candidate.flashcards ?? {},
        cmmsAssets: Array.isArray(candidate.cmmsAssets) ? candidate.cmmsAssets : base.cmmsAssets,
        cmmsOrders: Array.isArray(candidate.cmmsOrders) ? candidate.cmmsOrders : base.cmmsOrders,
        updatedAt: Date.now(),
      };

      setState(restored);
      return { ok: true, message: `Backup restaurado com sucesso (${restored.xp} XP carregados).` };
    } catch {
      return { ok: false, message: 'Não foi possível ler o arquivo JSON. Verifique se o arquivo não está corrompido.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createDefaultState();
    setState(fresh);
  }, []);

  return {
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
    resetProgress,
  };
}
