export type ExerciseType = "A" | "B" | "C" | "D";

/** Didactic guide shown for every exercise/example: what it does, why it matters, how to use it. */
export interface CodeGuide {
  /** 🔍 O que faz — comportamento do código / resultado esperado. */
  what: string;
  /** 🎯 Para que serve — uso prático na engenharia clínica/CMMS. */
  why: string;
  /** 🛠️ Como usar — passo a passo no editor até validar. */
  how: string;
}

export interface Exercise {
  id: string;
  moduleId: string;
  type: ExerciseType;
  title: string;
  xp: number;
  /** Instruction shown to the student. Type D uses explicit E-P-S sections. */
  prompt: string;
  starterCode: string;
  /** Reference solution — only revealed after 2 failed validation attempts. */
  solutionCode: string;
  /** Hidden assert-based tests executed in Pyodide after the student's code. */
  testCode: string;
  hints: [string, string];
  /** Type A: clickable predicted-output options. */
  options?: string[];
  explanation: string;
  /** 🔍🎯🛠️ Guia do exercício (o que faz / para que serve / como usar). */
  guide?: CodeGuide;
}

export interface ModuleInfo {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  objective: string;
  analogy: string;
  concepts: string[];
  exampleCode: string;
  /** 🔍🎯🛠️ Guia do exemplo de código deste módulo. */
  exampleGuide: CodeGuide;
  commonErrors: string[];
  /** Accent used in the trilha (hex). */
  accent: string;
}

export interface Flashcard {
  id: string;
  deck: "Lógica" | "Sintaxe Python" | "Indicadores CMMS";
  front: string;
  back: string;
}

export type CmmsAssetStatus = "operante" | "em_manutencao" | "parado" | "calibrando";
export interface CmmsAsset {
  id: string;
  tag: string;
  nome: string;
  setor: string;
  classeRisco: "I" | "II" | "III";
  status: CmmsAssetStatus;
  /** Simulated operating hours in the analysis period (used for MTBF). */
  horasOperacao: number;
}

export type CmmsOsType = "corretiva" | "preventiva";
export type CmmsOsStatus = "aberta" | "fechada";
export interface CmmsOrder {
  id: string;
  assetId: string;
  tipo: CmmsOsType;
  status: CmmsOsStatus;
  titulo: string;
  horasParada: number;
  horasReparo: number;
}

export interface PersistedState {
  xp: number;
  completed: string[];
  codeByExercise: Record<string, string>;
  attemptsByExercise: Record<string, number>;
  hintsByExercise: Record<string, number>;
  masteredFlashcards: string[];
  flashcardReviews: Record<string, number>;
  assets: CmmsAsset[];
  orders: CmmsOrder[];
  selectedModuleId: string;
  selectedExerciseId: string;
}
