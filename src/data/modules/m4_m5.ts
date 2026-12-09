import type { ModuleData } from '../../types';

export const MODULES_M4_M5: ModuleData[] = [
  {
    id: 'm4',
    code: 'M4',
    title: 'Estruturas de Dados da Frota',
    subtitle: 'Listas, Tuplas, Sets, Dicionários aninhados e List Comprehensions no CMMS',
    domainFocus: 'Inventário de Frota & Ordens de Serviço',
    estimatedMinutes: 50,
    theory: [
      {
        title: 'Listas, Tuplas e Conjuntos (Sets)',
        content:
          'Listas `[...]` armazenam sequências mutáveis (ex.: fila de OS). Tuplas `(...)` protegem coordenadas ou limites fixos imutáveis (ex.: faixa `(min, max)` de um sensor). Sets `{...}` eliminam duplicatas automaticamente e permitem interseções rápidas (ex.: setores únicos com falha).',
        benchAnalogy:
          'Use `set` quando quiser saber quais setores distintos abriram chamado hoje sem repetir "UTI" cinco vezes.',
        codeExample: `faixa_spo2 = (90, 100)  # Tupla imutável
setores_os = ["UTI", "CC", "UTI", "CME"]
setores_unicos = set(setores_os)  # {"UTI", "CC", "CME"}`,
      },
      {
        title: 'Dicionários Aninhados e List Comprehensions',
        content:
          'Dicionários `{chave: valor}` modelam registros completos como um equipamento ou uma OS. Com `.get("chave", padrao)` você evita `KeyError`. Já List Comprehensions `[item["tag"] for item in frota if item["critico"]]` filtram e transformam listas em uma única linha legível.',
        benchAnalogy:
          'Cada equipamento no CMMS é uma ficha com chaves (`"tag"`, `"setor"`, `"status"`). List Comprehension é o filtro instantâneo do painel de OS abertas.',
        codeExample: `frota = [
    {"tag": "EC-01", "status": "ABERTA", "critico": True},
    {"tag": "EC-02", "status": "FECHADA", "critico": False},
]
abertas = [eq["tag"] for eq in frota if eq["status"] == "ABERTA"]`,
      },
    ],
    exercises: [
      {
        id: 'm4-e1',
        moduleId: 'm4',
        order: 1,
        type: 'A',
        title: 'Teste de Mesa: Set sem Duplicatas',
        contextTag: 'Bancada & CMMS',
        xp: 50,
        prompt:
          'Preveja quantos elementos distintos restarão no conjunto `setores` ao converter a lista abaixo.',
        starterCode: `chamados = ["UTI", "CC", "UTI", "PS", "CC", "UTI"]
setores = set(chamados)
print(len(setores))`,
        predictionOptions: ['6', '4', '3', '2'],
        expectedOutput: '3',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: '`set(...)` remove elementos repetidos.',
        hint2: 'Os únicos distintos são `"UTI"`, `"CC"` e `"PS"`.',
        referenceSolution: `# Saída prevista: 3`,
      },
      {
        id: 'm4-e2',
        moduleId: 'm4',
        order: 2,
        type: 'A',
        title: 'Teste de Mesa: List Comprehension de Frota',
        contextTag: 'Bancada & CMMS',
        xp: 50,
        prompt:
          'Analise a list comprehension e preveja exatamente o que será impresso no terminal.',
        starterCode: `equipamentos = [
    {"tag": "V1", "horas": 1200},
    {"tag": "V2", "horas": 400},
    {"tag": "V3", "horas": 1500},
]
revisar = [e["tag"] for e in equipamentos if e["horas"] >= 1000]
print(revisar)`,
        predictionOptions: ["['V1', 'V3']", "['V2']", "['V1', 'V2', 'V3']", '[1200, 1500]'],
        expectedOutput: "['V1', 'V3']",
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: 'O filtro exige `e["horas"] >= 1000` e seleciona `e["tag"]`.',
        hint2: 'V1 (1200) e V3 (1500) passam no filtro.',
        referenceSolution: `# Saída prevista: ['V1', 'V3']`,
      },
      {
        id: 'm4-e3',
        moduleId: 'm4',
        order: 3,
        type: 'B',
        title: 'Lacunas: Dicionário Aninhado de Ativo Clínico',
        contextTag: 'Engenharia Clínica',
        xp: 60,
        prompt:
          'Acesse o dicionário aninhado `ativo` para ler o setor em `setor_atual` e o limite máximo da tupla `faixa_temp` em `temp_max`.',
        starterCode: `ativo = {
    "tag": "EC-CME-003",
    "local": {"ala": "Bloco B", "setor": "CME"},
    "faixa_temp": (132, 137),
}

# TODO: extraia "CME" e 137 do dicionário acima
setor_atual = ""
temp_max = 0

print(setor_atual, temp_max)`,
        testCode: `assert setor_atual == "CME", f"Esperado 'CME', obtido '{setor_atual}'."
assert temp_max == 137, f"Esperado 137, obtido {temp_max}."`,
        hint1: 'Use `ativo["local"]["setor"]` para acessar a chave interna.',
        hint2: 'Para pegar o segundo item da tupla `faixa_temp`, use `ativo["faixa_temp"][1]`.',
        referenceSolution: `ativo = {
    "tag": "EC-CME-003",
    "local": {"ala": "Bloco B", "setor": "CME"},
    "faixa_temp": (132, 137),
}

setor_atual = ativo["local"]["setor"]
temp_max = ativo["faixa_temp"][1]

print(setor_atual, temp_max)`,
      },
      {
        id: 'm4-e4',
        moduleId: 'm4',
        order: 4,
        type: 'B',
        title: 'Lacunas: List Comprehension de OS Críticas Abertas',
        contextTag: 'Bancada & CMMS',
        xp: 60,
        prompt:
          'Preencha a list comprehension para gerar `os_urgentes` contendo o `"codigo"` apenas das OS com `status == "ABERTA"` e `prioridade == "CRITICA"`.',
        starterCode: `ordens = [
    {"codigo": "OS-01", "status": "ABERTA", "prioridade": "CRITICA"},
    {"codigo": "OS-02", "status": "FECHADA", "prioridade": "CRITICA"},
    {"codigo": "OS-03", "status": "ABERTA", "prioridade": "NORMAL"},
    {"codigo": "OS-04", "status": "ABERTA", "prioridade": "CRITICA"},
]

# TODO: filtre os códigos das ordens ABERTA e CRITICA
os_urgentes = []

print(os_urgentes)`,
        testCode: `assert os_urgentes == ["OS-01", "OS-04"], f"Esperado ['OS-01', 'OS-04'], obtido {os_urgentes}."`,
        hint1: 'A estrutura é `[o["codigo"] for o in ordens if ... and ...]`.',
        hint2: 'Condição: `o["status"] == "ABERTA" and o["prioridade"] == "CRITICA"`.',
        referenceSolution: `ordens = [
    {"codigo": "OS-01", "status": "ABERTA", "prioridade": "CRITICA"},
    {"codigo": "OS-02", "status": "FECHADA", "prioridade": "CRITICA"},
    {"codigo": "OS-03", "status": "ABERTA", "prioridade": "NORMAL"},
    {"codigo": "OS-04", "status": "ABERTA", "prioridade": "CRITICA"},
]

os_urgentes = [
    o["codigo"] for o in ordens
    if o["status"] == "ABERTA" and o["prioridade"] == "CRITICA"
]

print(os_urgentes)`,
      },
      {
        id: 'm4-e5',
        moduleId: 'm4',
        order: 5,
        type: 'C',
        title: 'Debug: `KeyError` ao Ler Observação Opcional',
        contextTag: 'Bancada & CMMS',
        xp: 70,
        prompt:
          'Alguns registros de OS não possuem a chave `"custo_pecas"`, causando `KeyError`. Corrija usando `.get("custo_pecas", 0.0)` para somar com segurança.',
        starterCode: `chamados = [
    {"id": 1, "custo_pecas": 320.0},
    {"id": 2},
    {"id": 3, "custo_pecas": 180.0},
]

total = 0.0
for c in chamados:
    total += c["custo_pecas"]

print(total)`,
        testCode: `assert abs(total - 500.0) < 1e-4, f"Esperado 500.0, obtido {total}."`,
        hint1: 'Acessar `c["custo_pecas"]` diretamente quebra quando a chave não existe no item 2.',
        hint2: 'Troque `c["custo_pecas"]` por `c.get("custo_pecas", 0.0)`.',
        referenceSolution: `chamados = [
    {"id": 1, "custo_pecas": 320.0},
    {"id": 2},
    {"id": 3, "custo_pecas": 180.0},
]

total = 0.0
for c in chamados:
    total += c.get("custo_pecas", 0.0)

print(total)`,
      },
      {
        id: 'm4-e6',
        moduleId: 'm4',
        order: 6,
        type: 'C',
        title: 'Debug: Tentativa de Alterar Tupla Imutável',
        contextTag: 'Sistemas Bancários',
        xp: 70,
        prompt:
          'Este código tenta alterar um valor dentro de uma tupla e gera `TypeError`. Converta a estrutura de `limites_pix` para lista mutável ou recrie a coleção corretamente para atualizar o teto noturno para `1500`.',
        starterCode: `limites_pix = (5000, 1000)  # (diurno, noturno)
limites_pix[1] = 1500
print(limites_pix[1])`,
        testCode: `assert limites_pix[0] == 5000 and limites_pix[1] == 1500, "limites_pix deve ter (5000, 1500)."`,
        hint1: 'Tuplas `(...)` não permitem alteração por índice.',
        hint2: 'Use uma lista `[5000, 1000]` ou crie uma nova tupla `limites_pix = (limites_pix[0], 1500)`.',
        referenceSolution: `limites_pix = [5000, 1000]
limites_pix[1] = 1500
print(limites_pix[1])`,
      },
      {
        id: 'm4-e7',
        moduleId: 'm4',
        order: 7,
        type: 'D',
        title: 'Desafio E-P-S: Contagem de Equipamentos por Setor',
        contextTag: 'Bancada & CMMS',
        xp: 95,
        prompt:
          'Construa um dicionário `contagem_setor` que conte quantos equipamentos existem em cada setor a partir de uma lista de ativos.',
        eps: {
          entrada: 'Lista `frota = [{"tag": "A1", "setor": "UTI"}, {"tag": "A2", "setor": "CC"}, {"tag": "A3", "setor": "UTI"}, {"tag": "A4", "setor": "CME"}, {"tag": "A5", "setor": "UTI"}]`.',
          processamento: 'Percorra `frota`, use `contagem_setor.get(setor, 0) + 1` para atualizar o total de cada setor.',
          saida: 'Imprima `contagem_setor`.',
        },
        starterCode: `frota = [
    {"tag": "A1", "setor": "UTI"},
    {"tag": "A2", "setor": "CC"},
    {"tag": "A3", "setor": "UTI"},
    {"tag": "A4", "setor": "CME"},
    {"tag": "A5", "setor": "UTI"},
]
# Gere contagem_setor abaixo
`,
        testCode: `assert globals().get("contagem_setor") == {"UTI": 3, "CC": 1, "CME": 1}, f"Obtido {globals().get('contagem_setor')}."`,
        hint1: 'Crie `contagem_setor = {}` e itere `for eq in frota:`.',
        hint2: 'Em cada item: `s = eq["setor"]` e `contagem_setor[s] = contagem_setor.get(s, 0) + 1`.',
        referenceSolution: `frota = [
    {"tag": "A1", "setor": "UTI"},
    {"tag": "A2", "setor": "CC"},
    {"tag": "A3", "setor": "UTI"},
    {"tag": "A4", "setor": "CME"},
    {"tag": "A5", "setor": "UTI"},
]
contagem_setor = {}
for eq in frota:
    s = eq["setor"]
    contagem_setor[s] = contagem_setor.get(s, 0) + 1

print(contagem_setor)`,
      },
      {
        id: 'm4-e8',
        moduleId: 'm4',
        order: 8,
        type: 'D',
        title: 'Desafio E-P-S: Auditoria de Calibração Vencida',
        contextTag: 'Engenharia Clínica',
        xp: 95,
        prompt:
          'Dada uma lista de ativos com status de calibração, extraia em `tags_vencidas` apenas as tags de equipamentos críticos (`classe >= 2`) que estão com `calibrado == False`.',
        eps: {
          entrada: 'Lista `ativos` fornecida no editor.',
          processamento: 'Use List Comprehension para filtrar `not a["calibrado"] and a["classe"] >= 2` e retornar `a["tag"]`.',
          saida: 'Imprima `tags_vencidas`.',
        },
        starterCode: `ativos = [
    {"tag": "EC-01", "classe": 3, "calibrado": False},
    {"tag": "EC-02", "classe": 1, "calibrado": False},
    {"tag": "EC-03", "classe": 3, "calibrado": True},
    {"tag": "EC-04", "classe": 2, "calibrado": False},
]
# Crie tags_vencidas abaixo
`,
        testCode: `assert globals().get("tags_vencidas") == ["EC-01", "EC-04"], f"Esperado ['EC-01', 'EC-04'], obtido {globals().get('tags_vencidas')}."`,
        hint1: 'EC-02 tem classe 1, então não entra; EC-03 já está calibrado.',
        hint2: '`tags_vencidas = [a["tag"] for a in ativos if not a["calibrado"] and a["classe"] >= 2]`.',
        referenceSolution: `ativos = [
    {"tag": "EC-01", "classe": 3, "calibrado": False},
    {"tag": "EC-02", "classe": 1, "calibrado": False},
    {"tag": "EC-03", "classe": 3, "calibrado": True},
    {"tag": "EC-04", "classe": 2, "calibrado": False},
]
tags_vencidas = [
    a["tag"] for a in ativos
    if not a["calibrado"] and a["classe"] >= 2
]
print(tags_vencidas)`,
      },
    ],
  },
  {
    id: 'm5',
    code: 'M5',
    title: 'Funções e Código Defensivo',
    subtitle: 'def, return, parâmetros padrão e try/except contra falhas de MTBF/MTTR',
    domainFocus: 'Confiabilidade & Programação Defensiva',
    estimatedMinutes: 45,
    theory: [
      {
        title: 'Funções Reutilizáveis (`def`, parâmetros padrão e `return`)',
        content:
          'Funções encapsulam uma regra de negócio para não repetir código. Sempre prefira `return` ao invés de apenas `print()` dentro de funções de cálculo: assim o resultado pode ser testado, somado e reutilizado por outros módulos.',
        benchAnalogy:
          'Uma função `calcular_mtbf(horas_operacao, num_falhas)` funciona como um módulo de cálculo calibrado no CMMS: você informa as entradas e recebe um número confiável de volta.',
        codeExample: `def calcular_taxa(valor, percentual=0.05):
    return round(valor * percentual, 2)

print(calcular_taxa(1000))       # usa 0.05
print(calcular_taxa(1000, 0.10)) # sobrescreve`,
      },
      {
        title: 'Código Defensivo com `try / except`',
        content:
          'Em produção, entradas podem vir vazias, zeradas ou corrompidas. Se um equipamento nunca falhou (`num_falhas == 0`), dividir `horas / 0` lança `ZeroDivisionError`. Capture exceções específicas (`except ZeroDivisionError:` ou `except ValueError:`) — nunca use `except:` genérico sem tratar.',
        benchAnalogy:
          'Em um banco ou UTI, uma divisão por zero ou string inválida nunca pode derrubar o sistema inteiro; o software trata a exceção e devolve um estado seguro.',
        codeExample: `def dividir_seguro(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return 0.0`,
      },
    ],
    exercises: [
      {
        id: 'm5-e1',
        moduleId: 'm5',
        order: 1,
        type: 'A',
        title: 'Teste de Mesa: Parâmetro Padrão e Retorno',
        contextTag: 'Sistemas Bancários',
        xp: 50,
        prompt:
          'Preveja o que será impresso pelas duas chamadas da função `aplicar_desconto`.',
        starterCode: `def aplicar_desconto(valor, taxa=0.10):
    return valor * (1 - taxa)

a = aplicar_desconto(200)
b = aplicar_desconto(200, 0.25)
print(int(a), int(b))`,
        predictionOptions: ['180 150', '190 175', '20 50', '180 180'],
        expectedOutput: '180 150',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: 'Na primeira chamada `taxa` assume `0.10` (10% de 200 = 20 -> 180).',
        hint2: 'Na segunda chamada `taxa` vale `0.25` (25% de 200 = 50 -> 150).',
        referenceSolution: `# Saída prevista: 180 150`,
      },
      {
        id: 'm5-e2',
        moduleId: 'm5',
        order: 2,
        type: 'A',
        title: 'Teste de Mesa: Fluxo `try / except / else`',
        contextTag: 'Bancada & CMMS',
        xp: 50,
        prompt:
          'Observe o tratamento de `ValueError` ao converter duas entradas e preveja a saída exata.',
        starterCode: `def ler_pressao(texto):
    try:
        val = float(texto)
    except ValueError:
        return -1.0
    return val

print(ler_pressao("2.4"), ler_pressao("ERRO"))`,
        predictionOptions: ['2.4 -1.0', '2.4 ERRO', '-1.0 -1.0', 'ValueError'],
        expectedOutput: '2.4 -1.0',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: '`float("2.4")` funciona normalmente.',
        hint2: '`float("ERRO")` lança `ValueError`, entrando no `except` e retornando `-1.0`.',
        referenceSolution: `# Saída prevista: 2.4 -1.0`,
      },
      {
        id: 'm5-e3',
        moduleId: 'm5',
        order: 3,
        type: 'B',
        title: 'Lacunas: Cálculo Seguro de MTTR',
        contextTag: 'Bancada & CMMS',
        xp: 60,
        prompt:
          'Complete a função `calcular_mttr(horas_reparo, num_falhas)` para que ela retorne `0.0` caso `num_falhas == 0`, evitando `ZeroDivisionError`.',
        starterCode: `def calcular_mttr(horas_reparo, num_falhas):
    # TODO: proteja contra divisão por zero usando try/except ou if
    return 0.0

print(calcular_mttr(12, 4))
print(calcular_mttr(0, 0))`,
        testCode: `assert abs(calcular_mttr(12, 4) - 3.0) < 1e-6, "MTTR(12, 4) deve retornar 3.0."
assert calcular_mttr(0, 0) == 0.0, "MTTR(0, 0) deve retornar 0.0 sem lançar exceção."`,
        hint1: 'Use `try: return horas_reparo / num_falhas` e `except ZeroDivisionError: return 0.0`.',
        hint2: 'Se preferir `if num_falhas == 0: return 0.0`, também funciona!',
        referenceSolution: `def calcular_mttr(horas_reparo, num_falhas):
    try:
        return horas_reparo / num_falhas
    except ZeroDivisionError:
        return 0.0

print(calcular_mttr(12, 4))
print(calcular_mttr(0, 0))`,
      },
      {
        id: 'm5-e4',
        moduleId: 'm5',
        order: 4,
        type: 'B',
        title: 'Lacunas: Função com Parâmetro Padrão para Disponibilidade',
        contextTag: 'Bancada & CMMS',
        xp: 60,
        prompt:
          'Complete `calcular_disponibilidade(mtbf, mttr, casas=2)` para retornar `round((mtbf / (mtbf + mttr)) * 100, casas)` e tratar o caso em que `mtbf + mttr == 0` retornando `0.0`.',
        starterCode: `def calcular_disponibilidade(mtbf, mttr, casas=2):
    # TODO: calcule a disponibilidade percentual arredondada para 'casas'
    pass

print(calcular_disponibilidade(980, 20))`,
        testCode: `assert abs(calcular_disponibilidade(980, 20) - 98.0) < 1e-4, "Esperado 98.0."
assert abs(calcular_disponibilidade(950, 45, 1) - 95.5) < 1e-4, "Esperado 95.5 com 1 casa."
assert calcular_disponibilidade(0, 0) == 0.0, "Com mtbf=0 e mttr=0, retorne 0.0."`,
        hint1: 'Verifique se `mtbf + mttr == 0` (ou use `try/except ZeroDivisionError`) antes de dividir.',
        hint2: 'Retorne `round((mtbf / (mtbf + mttr)) * 100, casas)`.',
        referenceSolution: `def calcular_disponibilidade(mtbf, mttr, casas=2):
    try:
        disp = (mtbf / (mtbf + mttr)) * 100
        return round(disp, casas)
    except ZeroDivisionError:
        return 0.0

print(calcular_disponibilidade(980, 20))`,
      },
      {
        id: 'm5-e5',
        moduleId: 'm5',
        order: 5,
        type: 'C',
        title: 'Debug: Função que Usa `print` em Vez de `return`',
        contextTag: 'Sistemas Bancários',
        xp: 70,
        prompt:
          'A função `calcular_juros` imprime o valor em vez de retorná-lo, fazendo com que `total_final = 1000 + juros` gere `TypeError` (`NoneType`). Corrija!',
        starterCode: `def calcular_juros(capital, taxa=0.02):
    juros = capital * taxa
    print(juros)

juros = calcular_juros(1000)
total_final = 1000 + juros
print(total_final)`,
        testCode: `assert abs(calcular_juros(1000) - 20.0) < 1e-6, "calcular_juros deve retornar 20.0."
assert abs(total_final - 1020.0) < 1e-6, "total_final deve ser 1020.0."`,
        hint1: 'Toda função sem `return` devolve `None` em Python.',
        hint2: 'Troque `print(juros)` por `return juros`.',
        referenceSolution: `def calcular_juros(capital, taxa=0.02):
    juros = capital * taxa
    return juros

juros = calcular_juros(1000)
total_final = 1000 + juros
print(total_final)`,
      },
      {
        id: 'm5-e6',
        moduleId: 'm5',
        order: 6,
        type: 'C',
        title: 'Debug: `ZeroDivisionError` no Cálculo de MTBF',
        contextTag: 'Bancada & CMMS',
        xp: 70,
        prompt:
          'Quando um ventilador não teve nenhuma falha no mês (`falhas == 0`), a função `calcular_mtbf` quebra com `ZeroDivisionError`. Corrija retornando `float(horas_operacao)` quando não houver falhas.',
        starterCode: `def calcular_mtbf(horas_operacao, falhas):
    return horas_operacao / falhas

print(calcular_mtbf(720, 0))`,
        testCode: `assert calcular_mtbf(720, 0) == 720.0, "Sem falhas, MTBF deve retornar float(horas_operacao) = 720.0."
assert abs(calcular_mtbf(720, 3) - 240.0) < 1e-6, "Com 3 falhas, MTBF deve ser 240.0."`,
        hint1: 'Se `falhas == 0`, não podemos dividir por `falhas`.',
        hint2: 'Use `try/except ZeroDivisionError: return float(horas_operacao)` ou `if falhas <= 0: return float(horas_operacao)`.',
        referenceSolution: `def calcular_mtbf(horas_operacao, falhas):
    try:
        return horas_operacao / falhas
    except ZeroDivisionError:
        return float(horas_operacao)

print(calcular_mtbf(720, 0))`,
      },
      {
        id: 'm5-e7',
        moduleId: 'm5',
        order: 7,
        type: 'D',
        title: 'Desafio E-P-S: Conversor Defensivo de Leitura de Sensor',
        contextTag: 'Engenharia Clínica',
        xp: 95,
        prompt:
          'Implemente a função `parse_leitura_sensor(valor_bruto, padrao=0.0)` que recebe qualquer string (como `" 36.7 "` ou `"FALHA"`), tenta converter para `float` e retorna `padrao` se falhar (`ValueError` ou `TypeError`).',
        eps: {
          entrada: 'Parâmetros `valor_bruto` e `padrao=0.0`.',
          processamento: 'Tente `float(str(valor_bruto).strip())` dentro de `try`; em caso de `(ValueError, TypeError)`, retorne `padrao`.',
          saida: 'Retorne o número `float` convertido ou o valor padrão.',
        },
        starterCode: `# Defina a função parse_leitura_sensor abaixo
`,
        testCode: `assert "parse_leitura_sensor" in globals(), "Defina a função parse_leitura_sensor."
assert abs(parse_leitura_sensor(" 36.8 ") - 36.8) < 1e-6, "Deve converter ' 36.8 ' para 36.8."
assert parse_leitura_sensor("SEM_SINAL") == 0.0, "Deve retornar 0.0 para 'SEM_SINAL'."
assert parse_leitura_sensor(None, -1.0) == -1.0, "Deve retornar padrao=-1.0 para None."`,
        hint1: 'Lembre-se que `str(None)` vira `"None"`, que lança `ValueError` ao chamar `float("None")`.',
        hint2: 'Use `try: return float(valor_bruto.strip())` ou trate `(ValueError, TypeError, AttributeError)`.',
        referenceSolution: `def parse_leitura_sensor(valor_bruto, padrao=0.0):
    try:
        return float(str(valor_bruto).strip())
    except (ValueError, TypeError):
        return padrao

print(parse_leitura_sensor(" 36.8 "), parse_leitura_sensor("FALHA"))`,
      },
      {
        id: 'm5-e8',
        moduleId: 'm5',
        order: 8,
        type: 'D',
        title: 'Desafio E-P-S: Validador de Transferência Bancária',
        contextTag: 'Sistemas Bancários',
        xp: 95,
        prompt:
          'Crie a função `processar_saque(saldo, valor)` que retorna uma tupla `(sucesso, novo_saldo)`: se `valor <= 0` ou `valor > saldo`, retorne `(False, saldo)`; caso contrário retorne `(True, saldo - valor)`.',
        eps: {
          entrada: 'Parâmetros `saldo` e `valor`.',
          processamento: 'Valide `valor > 0` e `valor <= saldo` de forma defensiva.',
          saida: 'Retorne `(True, saldo - valor)` quando válido ou `(False, saldo)` quando recusado.',
        },
        starterCode: `# Defina a função processar_saque abaixo
`,
        testCode: `assert "processar_saque" in globals(), "Defina a função processar_saque."
assert processar_saque(1000, 250) == (True, 750), "Saque válido de 250 em 1000 deve retornar (True, 750)."
assert processar_saque(500, 800) == (False, 500), "Saldo insuficiente deve retornar (False, 500)."
assert processar_saque(500, -50) == (False, 500), "Valor negativo deve ser recusado."`,
        hint1: 'Teste primeiro os casos inválidos: `if valor <= 0 or valor > saldo: return (False, saldo)`.',
        hint2: 'No caminho válido, retorne `(True, saldo - valor)`.',
        referenceSolution: `def processar_saque(saldo, valor):
    if valor <= 0 or valor > saldo:
        return (False, saldo)
    return (True, saldo - valor)

print(processar_saque(1000, 250))`,
      },
    ],
  },
];
