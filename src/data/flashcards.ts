import type { Flashcard } from "../types";

export const FLASHCARDS: Flashcard[] = [
  { id: "f1", deck: "Lógica", front: "O que é E-P-S?", back: "Entrada (dados) → Processamento (regras/cálculos) → Saída (resultado). Todo programa do curso segue esse fluxo." },
  { id: "f2", deck: "Lógica", front: "if / elif / else: em que ordem são testados?", back: "De cima para baixo. O primeiro verdadeiro executa e pula o resto. Por isso o limiar mais específico (≥ 9) vem antes do genérico (≥ 5)." },
  { id: "f3", deck: "Lógica", front: "and vs or num alarme?", back: "and: as duas condições precisam ser verdadeiras. or: basta uma. Bateria crítica sozinha deve disparar → or." },
  { id: "f4", deck: "Lógica", front: "O que causa loop infinito num while?", back: "Ninguém muda a variável da condição dentro do laço (ex.: faltou contador += 1). O laboratório interrompe em 5 s." },
  { id: "f5", deck: "Lógica", front: "break vs continue?", back: "break encerra o laço inteiro. continue pula só a volta atual e vai para o próximo item." },
  { id: "f6", deck: "Sintaxe Python", front: "'=' vs '==' ?", back: "'=' atribui (recebe). '==' pergunta se são iguais (usado em if). Trocar os dois é SyntaxError/erro de lógica." },
  { id: "f7", deck: "Sintaxe Python", front: "Como limpar uma tag '  eq-001 '?", back: "tag.strip().upper() → 'EQ-001'. strip tira espaços das bordas; upper padroniza a caixa." },
  { id: "f8", deck: "Sintaxe Python", front: "texto[:2] vs texto[2:] ?", back: "[:2] = primeiros 2 caracteres (prefixo). [2:] = do 3º caractere ao fim (resto/número)." },
  { id: "f9", deck: "Sintaxe Python", front: "print dentro da função retorna valor?", back: "Não. print só mostra na tela; quem chamou recebe None. Para devolver, use return (testável)." },
  { id: "f10", deck: "Sintaxe Python", front: "KeyError ao ler equip['setor'] significa…", back: "A chave 'setor' não existe nesse dicionário (pode ser 'unidade'). Confira as chaves ou use .get(chave)." },
  { id: "f11", deck: "Sintaxe Python", front: "Por que todo método precisa de self?", back: "self é o próprio objeto: é assim que o método acessa self.nome, self.tag etc. Sem self, a chamada quebra." },
  { id: "f12", deck: "Indicadores CMMS", front: "Fórmula do MTBF?", back: "MTBF = total de horas operadas / número de falhas corretivas (fechadas). Ex.: 720/3 = 240 h." },
  { id: "f13", deck: "Indicadores CMMS", front: "Fórmula do MTTR?", back: "MTTR = soma dos tempos de reparo / número de reparos concluídos. Só OS fechadas entram." },
  { id: "f14", deck: "Indicadores CMMS", front: "Disponibilidade inerente?", back: "MTBF / (MTBF + MTTR) × 100. Ex.: 240/(240+10) = 96%. Inverter MTBF/MTTR derruba o resultado." },
  { id: "f15", deck: "Indicadores CMMS", front: "Falhas = 0 ao calcular MTBF: o que fazer?", back: "Retornar None (guarda com if falhas == 0) em vez de dividir por zero. Nunca 'infinito' no relatório." },
  { id: "f16", deck: "Indicadores CMMS", front: "Classes de risco ANVISA neste curso?", back: "I, II e III — do menor controle ao maior (implantáveis/críticos). O rótulo segue a classe do equipamento." },
  { id: "f17", deck: "Lógica", front: "O que é um acumulador?", back: "Variável que começa em 0 e soma cada item: total = 0; for x in lista: total += x. Ex.: tempos de ciclo de autoclave." },
  { id: "f18", deck: "Sintaxe Python", front: "Comprehension de OS abertas?", back: "[o['id'] for o in ordens if o['status'] == 'aberta'] — filtra e extrai em uma linha." },
];
