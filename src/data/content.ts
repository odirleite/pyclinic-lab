import { MODULES } from "./modules";
import { EXERCISES_1 } from "./exercises1";
import { EXERCISES_2 } from "./exercises2";
import type { CodeGuide, Exercise } from "../types";
import { GUIDES_1 } from "./exerciseGuides1";
import { GUIDES_2 } from "./exerciseGuides2";

export { MODULES };

/** 🔍🎯🛠️ Guia didático de cada exercício (o que faz / para que serve / como usar). */
export const EXERCISE_GUIDES: Record<string, CodeGuide> = { ...GUIDES_1, ...GUIDES_2 };

function fallbackGuide(e: Exercise): CodeGuide {
  return {
    what: e.prompt.split("\n")[0],
    why: e.explanation,
    how: `Edite o código conforme o enunciado (nomes de variáveis/funções contam), execute com ▶ para conferir a saída e valide com ✅ — os testes ocultos (assert) decidem a conclusão. Vale +${e.xp} XP.`,
  };
}

export const EXERCISES: Exercise[] = [...EXERCISES_1, ...EXERCISES_2].map((e) => ({
  ...e,
  guide: EXERCISE_GUIDES[e.id] ?? fallbackGuide(e),
}));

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
