export type ExerciseType = 'A' | 'B' | 'C' | 'D';

export interface ExerciseEPS {
  entrada: string;
  processamento: string;
  saida: string;
}

export interface Exercise {
  id: string;
  moduleId: string;
  order: number;
  type: ExerciseType;
  title: string;
  contextTag: 'Engenharia Clínica' | 'Sistemas Bancários' | 'Bancada & CMMS';
  xp: number;
  prompt: string;
  eps?: ExerciseEPS;
  starterCode: string;
  /** Hidden Python assertions executed in the same namespace after student code */
  testCode: string;
  /** Type A (Prediction) options and exact expected stdout */
  predictionOptions?: string[];
  expectedOutput?: string;
  /** Progressive hints (Hint 1: Portuguese logic, Hint 2: Python structure) */
  hint1: string;
  hint2: string;
  /** Reference solution unlocked ONLY after >= 2 failed attempts (for Type D or any hard step) */
  referenceSolution: string;
}

export interface TheorySection {
  title: string;
  content: string;
  codeExample?: string;
  benchAnalogy?: string;
}

export interface ModuleData {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  domainFocus: string;
  estimatedMinutes: number;
  theory: TheorySection[];
  exercises: Exercise[];
}

export interface Flashcard {
  id: string;
  category: 'Lógica' | 'Sintaxe Python' | 'Indicadores CMMS';
  front: string;
  back: string;
  codeSnippet?: string;
}

export interface FlashcardReviewState {
  cardId: string;
  status: 'new' | 'learning' | 'mastered';
  reviewsCount: number;
  masteredCount: number;
  nextReviewAt: number;
  lastReviewedAt: number;
}

export type AssetCriticality = 'Alta (Suporte à Vida)' | 'Média (Diagnóstico)' | 'Baixa (Apoio)';
export type AssetStatus = 'Operacional' | 'Em Manutenção' | 'Aguardando Peça' | 'Calibração Vencida';

export interface CmmsAsset {
  id: string;
  tag: string;
  name: string;
  sector: string;
  riskClass: 'Classe I' | 'Classe II' | 'Classe III' | 'Classe IV';
  criticality: AssetCriticality;
  status: AssetStatus;
  operatingHoursTotal: number;
  lastCalibrationDate: string;
}

export type WorkOrderType = 'Corretiva' | 'Preventiva' | 'Calibração';
export type WorkOrderStatus = 'Aberta' | 'Em Bancada' | 'Concluída';

export interface CmmsWorkOrder {
  id: string;
  code: string;
  assetId: string;
  type: WorkOrderType;
  priority: 'Crítica' | 'Alta' | 'Normal';
  status: WorkOrderStatus;
  description: string;
  downtimeHours: number;
  repairHours: number;
  createdAt: string;
  closedAt?: string;
}

export interface ExerciseProgress {
  completed: boolean;
  attempts: number;
  code: string;
  predictionInput?: string;
  completedAt?: number;
}

export type TechnicalRank =
  | 'Estagiário'
  | 'Técnico I'
  | 'Técnico II'
  | 'Especialista CMMS'
  | 'Engenheiro de Software Clínico';

export interface AppState {
  version: number;
  xp: number;
  activeModuleId: string;
  activeExerciseId: string;
  exercises: Record<string, ExerciseProgress>;
  flashcards: Record<string, FlashcardReviewState>;
  cmmsAssets: CmmsAsset[];
  cmmsOrders: CmmsWorkOrder[];
  updatedAt: number;
}

export type PythonEngineStatus = 'loading' | 'ready' | 'running' | 'error';

export interface PythonRunResult {
  ok: boolean;
  phase: 'execution' | 'validation' | 'timeout' | 'engine';
  stdout: string;
  stderr: string;
  errorType?: string;
  errorMessage?: string;
  didacticExplanation?: string;
  lineNumber?: number;
  traceback?: string;
  durationMs: number;
}
