import type { Flashcard } from '../types';

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    category: 'Lógica',
    front: 'O que significa o modelo E-P-S no desenvolvimento de algoritmos?',
    back: 'Entrada → Processamento → Saída. Primeiro coletamos e validamos dados, depois aplicamos regras/cálculos e por fim entregamos o resultado formatado.',
  },
  {
    id: 'fc-2',
    category: 'Lógica',
    front: 'Por que a ordem dos blocos `if / elif / else` importa em alarmes clínicos?',
    back: 'Porque o Python executa apenas o primeiro bloco cuja condição for verdadeira. Faixas mais críticas (ex.: SpO2 < 88%) devem vir antes das faixas moderadas (ex.: SpO2 < 94%).',
    codeSnippet: `if spo2 < 88: alarme = "CRITICO"\nelif spo2 < 94: alarme = "ALERTA"`,
  },
  {
    id: 'fc-3',
    category: 'Lógica',
    front: 'Qual é a causa mais comum de Loop Infinito em um laço `while`?',
    back: 'Esquecer de atualizar a variável de controle dentro do bloco (ex.: não incrementar `contador += 1`) ou criar uma condição que nunca se torna False.',
  },
  {
    id: 'fc-4',
    category: 'Lógica',
    front: 'Qual a diferença prática entre `break` e `continue` dentro de um laço?',
    back: '`break` encerra o laço imediatamente; `continue` pula apenas a iteração atual e avança para o próximo item do loop.',
  },
  {
    id: 'fc-5',
    category: 'Sintaxe Python',
    front: 'Por que `tag.strip().upper()` sem atribuição não altera a variável `tag`?',
    back: 'Strings em Python são imutáveis. Métodos como `.strip()`, `.upper()` e `.replace()` retornam uma NOVA string; é obrigatório reatribuir (`tag = tag.strip().upper()`).',
  },
  {
    id: 'fc-6',
    category: 'Sintaxe Python',
    front: 'Como evitar `KeyError` ao ler uma chave opcional em um dicionário Python?',
    back: 'Use o método `.get("chave", valor_padrao)` em vez de `dicionario["chave"]`. Se a chave não existir, ele retorna o valor padrão com segurança.',
    codeSnippet: `custo = os_data.get("custo_pecas", 0.0)`,
  },
  {
    id: 'fc-7',
    category: 'Sintaxe Python',
    front: 'Quando escolher Tupla `(...)` ou Set `{...}` em vez de Lista `[...]`?',
    back: 'Tupla protege dados imutáveis (ex.: faixa `(min, max)` de um sensor). Set elimina duplicatas automaticamente e permite checagens rápidas de pertinência.',
  },
  {
    id: 'fc-8',
    category: 'Sintaxe Python',
    front: 'Qual a diferença entre `print(x)` e `return x` dentro de uma função `def`?',
    back: '`print(x)` apenas exibe texto no console e devolve `None`. `return x` entrega o valor calculado para quem chamou a função, permitindo reutilizá-lo e testá-lo com `assert`.',
  },
  {
    id: 'fc-9',
    category: 'Sintaxe Python',
    front: 'Para que serve `super().__init__(...)` em Programação Orientada a Objetos?',
    back: 'Permite que uma subclasse (ex.: `VentiladorPulmonar`) execute o construtor da classe mãe (`EquipamentoMedico`), herdando e inicializando atributos comuns sem repetir código.',
  },
  {
    id: 'fc-10',
    category: 'Indicadores CMMS',
    front: 'Como calcular o MTBF (Mean Time Between Failures) e o que ele indica?',
    back: 'MTBF = Tempo Total em Operação / Nº de Falhas Corretivas. Indica a confiabilidade média do equipamento entre paradas não planejadas. Quanto MAIOR, melhor.',
  },
  {
    id: 'fc-11',
    category: 'Indicadores CMMS',
    front: 'Como calcular o MTTR (Mean Time To Repair) e qual a meta ideal?',
    back: 'MTTR = Tempo Total de Reparo / Nº de Falhas Corretivas. Mede a agilidade da equipe de Engenharia Clínica. Quanto MENOR, melhor.',
  },
  {
    id: 'fc-12',
    category: 'Indicadores CMMS',
    front: 'Qual a fórmula da Disponibilidade Inerente (%) no CMMS?',
    back: 'Disponibilidade = [MTBF / (MTBF + MTTR)] × 100. Em equipamentos de suporte à vida (UTI), busca-se disponibilidade >= 98% a 99%.',
    codeSnippet: `disp = (mtbf / (mtbf + mttr)) * 100`,
  },
  {
    id: 'fc-13',
    category: 'Indicadores CMMS',
    front: 'Manutenções Preventivas entram no divisor de falhas do cálculo de MTBF?',
    back: 'Não! O MTBF mede falhas inesperadas (Ordens de Serviço Corretivas). Incluir preventivas distorce o indicador penalizando equipes que fazem manutenção planejada.',
  },
  {
    id: 'fc-14',
    category: 'Indicadores CMMS',
    front: 'O que caracteriza um equipamento ANVISA Classe III / Alto Risco na priorização de OS?',
    back: 'Equipamentos de suporte à vida ou alto impacto clínico (ex.: ventiladores pulmonares, desfibriladores, bombas de infusão), exigindo atendimento imediato e rastreabilidade rigorosa.',
  },
];
