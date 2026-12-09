import { useCallback, useEffect, useMemo, useState } from "react";
import type { PersistedState } from "../types";
import { seedAssets, seedOrders } from "../data/cmmsSeed";
import { EXERCISES, MODULES } from "../data/content";

export const STORAGE_KEY = "pyclinic-lab-v1";
export const RANKS = [
  { min: 0, label: "Estagiário" },
  { min: 200, label: "Técnico I" },
  { min: 450, label: "Técnico II" },
  { min: 800, label: "Especialista CMMS" },
  { min: 1200, label: "Engenheiro de Software Clínico" },
];

export function rankForXp(xp: number) {
  let current = RANKS[0];
  for (const r of RANKS) if (xp >= r.min) current = r;
  const idx = RANKS.indexOf(current);
  const next = RANKS[idx + 1] ?? null;
  return { current, next, idx };
}

function defaults(): PersistedState {
  const first = EXERCISES[0];
  return {
    xp: 0,
    completed: [],
    codeByExercise: {},
    attemptsByExercise: {},
    hintsByExercise: {},
    masteredFlashcards: [],
    flashcardReviews: {},
    assets: seedAssets,
    orders: seedOrders,
    selectedModuleId: MODULES[0].id,
    selectedExerciseId: first?.id ?? "",
  };
}

function loadInitial(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const base = defaults();
    return {
      ...base,
      ...parsed,
      assets: parsed.assets?.length ? parsed.assets : base.assets,
      orders: Array.isArray(parsed.orders) ? parsed.orders : base.orders,
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      codeByExercise: parsed.codeByExercise ?? {},
      attemptsByExercise: parsed.attemptsByExercise ?? {},
      hintsByExercise: parsed.hintsByExercise ?? {},
      masteredFlashcards: parsed.masteredFlashcards ?? [],
      flashcardReviews: parsed.flashcardReviews ?? {},
    };
  } catch {
    return defaults();
  }
}

export function useProgress() {
  const [state, setState] = useState<PersistedState>(loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full/blocked: app keeps working in-memory */
    }
  }, [state]);

  const patch = useCallback((p: Partial<PersistedState>) => {
    setState((s) => ({ ...s, ...p }));
  }, []);

  /** Award XP once per exercise (first passing validation only). Returns true if newly awarded. */
  const completeExercise = useCallback((exerciseId: string, xp: number) => {
    let awarded = false;
    setState((s) => {
      if (s.completed.includes(exerciseId)) return s;
      awarded = true;
      return { ...s, completed: [...s.completed, exerciseId], xp: s.xp + xp };
    });
    return awarded;
  }, []);

  const awardFlashcardXp = useCallback((flashcardId: string) => {
    setState((s) => {
      const already = s.masteredFlashcards.includes(flashcardId);
      return {
        ...s,
        masteredFlashcards: already ? s.masteredFlashcards : [...s.masteredFlashcards, flashcardId],
        xp: already ? s.xp : s.xp + 10,
        flashcardReviews: { ...s.flashcardReviews, [flashcardId]: (s.flashcardReviews[flashcardId] ?? 0) + 1 },
      };
    });
  }, []);

  const reviewFlashcardMiss = useCallback((flashcardId: string) => {
    setState((s) => ({
      ...s,
      flashcardReviews: { ...s.flashcardReviews, [flashcardId]: (s.flashcardReviews[flashcardId] ?? 0) + 1 },
    }));
  }, []);

  const importBackup = useCallback((incoming: PersistedState) => {
    const safe: PersistedState = { ...defaults(), ...incoming };
    setState(safe);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
    } catch { /* ignore */ }
  }, []);

  const resetAll = useCallback(() => {
    const d = defaults();
    setState(d);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); } catch { /* ignore */ }
  }, []);

  const api = useMemo(
    () => ({ state, patch, completeExercise, awardFlashcardXp, reviewFlashcardMiss, importBackup, resetAll }),
    [state, patch, completeExercise, awardFlashcardXp, reviewFlashcardMiss, importBackup, resetAll],
  );
  return api;
}

export type ProgressApi = ReturnType<typeof useProgress>;
