import type { CmmsAsset, CmmsOrder } from "../types";

export const seedAssets: CmmsAsset[] = [
  { id: "a1", tag: "EQ-001", nome: "Monitor multiparametrico", setor: "UTI", classeRisco: "III", status: "operante", horasOperacao: 720 },
  { id: "a2", tag: "EQ-002", nome: "Ventilador pulmonar", setor: "UTI", classeRisco: "III", status: "em_manutencao", horasOperacao: 690 },
  { id: "a3", tag: "EQ-003", nome: "Bomba de infusao", setor: "Emergencia", classeRisco: "II", status: "operante", horasOperacao: 720 },
  { id: "a4", tag: "EQ-004", nome: "Autoclave 200L", setor: "CME", classeRisco: "II", status: "operante", horasOperacao: 500 },
  { id: "a5", tag: "EQ-005", nome: "Desfibrilador", setor: "Emergencia", classeRisco: "III", status: "calibrando", horasOperacao: 710 },
  { id: "a6", tag: "EQ-006", nome: "Oximetro de pulso", setor: "Enfermaria", classeRisco: "I", status: "operante", horasOperacao: 720 },
];

export const seedOrders: CmmsOrder[] = [
  { id: "o1", assetId: "a1", tipo: "corretiva", status: "fechada", titulo: "Troca de modulo de ECG", horasParada: 6, horasReparo: 4 },
  { id: "o2", assetId: "a1", tipo: "corretiva", status: "fechada", titulo: "Falha de sensor SpO2", horasParada: 3, horasReparo: 2 },
  { id: "o3", assetId: "a2", tipo: "corretiva", status: "aberta", titulo: "Alarme de alta pressao", horasParada: 10, horasReparo: 0 },
  { id: "o4", assetId: "a3", tipo: "preventiva", status: "fechada", titulo: "Calibracao trimestral da bomba", horasParada: 1, horasReparo: 1 },
  { id: "o5", assetId: "a4", tipo: "preventiva", status: "fechada", titulo: "Qualificacao termica autoclave", horasParada: 2, horasReparo: 2 },
  { id: "o6", assetId: "a5", tipo: "corretiva", status: "fechada", titulo: "Bateria nao sustenta carga", horasParada: 8, horasReparo: 6 },
  { id: "o7", assetId: "a3", tipo: "corretiva", status: "fechada", titulo: "Oclusao de linha de infusao", horasParada: 5, horasReparo: 3 },
];
