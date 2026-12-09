import { MODULES } from "./modules";
import { EXERCISES_1 } from "./exercises1";
import { EXERCISES_2 } from "./exercises2";
import type { Exercise } from "../types";

export { MODULES };

export const EXERCISES: Exercise[] = [...EXERCISES_1, ...EXERCISES_2];

export const EXERCISE_BY_ID = new Map(EXERCISES.map((e) => [e.id, e]));
export const MODULE_BY_ID = new Map(MODULES.map((m) => [m.id, m]));

export function exercisesOfModule(moduleId: string): Exercise[] {
  return EXERCISES.filter((e) => e.moduleId === moduleId);
}

export const TYPE_META = {
  A: { label: "A · Previsão (Teste de Mesa)", desc: "Código pronto: preveja a saída antes de rodar.", color: "#3776AB" },
  B: { label: "B · Completar Lacunas", desc: "Esqueleto com # TODO: preencha só a lógica central.", color: "#059669" },
  C: { label: "C · Debug na Bancada", desc: "Código com bug real: encontre e conserte.", color: "#D97706" },
  D: { label: "D · Desafio do Zero (E-P-S)", desc: "Enunciado Entrada→Processamento→Saída, do zero.", color: "#DB2777" },
} as const;

/** Emoji per module (python.org-style friendly iconography 🐍) */
export const MODULE_EMOJI: Record<string, string> = {
  m0: "🧠",
  m1: "🚨",
  m2: "🔁",
  m3: "🏷️",
  m4: "🚑",
  m5: "🛡️",
  m6: "🧩",
  m7: "📊",
};
