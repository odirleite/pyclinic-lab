import type { ModuleData } from '../../types';

export const MODULES_M0_M1: ModuleData[] = [
  {
    id: 'm0',
    code: 'M0',
    title: 'Pensamento Computacional & E-P-S',
    subtitle: 'Entrada, Processamento, Saída, variáveis e constantes na bancada',
    domainFocus: 'Engenharia Clínica & Core Bancário',
    estimatedMinutes: 35,
    theory: [
      {
        title: 'O Modelo E-P-S (Entrada → Processamento → Saída)',
        content:
          'Todo algoritmo confiável — seja para calcular a energia de um desfibrilador ou o saldo de uma conta bancária — segue três etapas: Entrada (dados coletados de sensores, formulários ou prontuários), Processamento (cálculos e regras de negócio) e Saída (resultado exibido ou enviado ao sistema).',
        benchAnalogy:
          'Na bancada de Engenharia Clínica: o analisador de segurança elétrica recebe a corrente medida (Entrada), compara com a norma NBR IEC 60601 (Processamento) e acende PASS ou FAIL (Saída).',
        codeExample: `TENSAO_REDE_V = 220  # Constante em MAIÚSCULAS
tensao_medida = 214.5
desvio_v = TENSAO_REDE_V - tensao_medida
print(f"Desvio: {desvio_v:.1f} V")`,
      },
      {
        title: 'Variáveis, Tipos Primitivos e Constantes',
        content:
          'Em Python usamos snake_case para variáveis (`horas_operacao`, `taxa_juros`) e UPPER_SNAKE_CASE para constantes que não devem mudar durante a execução (`LIMITE_TENSAO_V = 240`, `TAXA_IOF = 0.0038`). Os 4 tipos básicos são `int` (inteiros), `float` (decimais), `str` (textos) e `bool` (`True`/`False`).',
        benchAnalogy:
          'Pense nas variáveis como gavetas etiquetadas do almoxarifado técnico: você não soma um número de série (texto `str`) diretamente com horas de uso (`int`) sem converter antes.',
        codeExample: `tag = "EC-UTI-001"     # str
ciclos = 450           # int
pressao_bar = 2.15     # float
calibrado = True       # bool`,
      },
    ],
    exercises: [
      {
        id: 'm0-e1',
        moduleId: 'm0',
        order: 1,
        type: 'A',
        title: 'Teste de Mesa: Consumo de Oxigênio',
        contextTag: 'Engenharia Clínica',
        xp: 40,
        prompt:
          'Leia o código abaixo com atenção e preveja exatamente o que será impresso no terminal antes de validar no Python.',
        starterCode: `fluxo_l_min = 6
minutos_uso = 15
volume_total = fluxo_l_min * minutos_uso
print(volume_total)`,
        predictionOptions: ['21', '90', '615', '6 * 15'],
        expectedOutput: '90',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão antes de validar."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}', mas você previu '{__predicted_output__.strip()}'."`,
        hint1: 'O operador `*` realiza multiplicação entre dois inteiros.',
        hint2: 'Calcule 6 vezes 15 mentalmente.',
        referenceSolution: `# Saída prevista: 90`,
      },
      {
        id: 'm0-e2',
        moduleId: 'm0',
        order: 2,
        type: 'A',
        title: 'Teste de Mesa: Reatribuição de Saldo Bancário',
        contextTag: 'Sistemas Bancários',
        xp: 40,
        prompt:
          'Observe como a variável `saldo` é atualizada passo a passo. Qual será o valor impresso na última linha?',
        starterCode: `TAXA_TED = 12.50
saldo = 500.00
saldo = saldo - 100.00 - TAXA_TED
print(saldo)`,
        predictionOptions: ['500.0', '400.0', '387.5', '387.50'],
        expectedOutput: '387.5',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão antes de validar."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}', mas você previu '{__predicted_output__.strip()}'."`,
        hint1: 'Subtraia 100.00 de 500.00 e depois subtraia 12.50.',
        hint2: 'Em Python, `print(float)` sem formatação f-string remove zeros finais após a vírgula (ex.: 387.5).',
        referenceSolution: `# Saída prevista: 387.5`,
      },
      {
        id: 'm0-e3',
        moduleId: 'm0',
        order: 3,
        type: 'B',
        title: 'Lacunas: Energia em Joules do Desfibrilador',
        contextTag: 'Engenharia Clínica',
        xp: 50,
        prompt:
          'Complete as lacunas `# TODO:` para calcular a energia entregue (`energia_j = potencia_w * tempo_s`) e armazenar o resultado como `float` ou `int`.',
        starterCode: `potencia_w = 2500
tempo_s = 0.08

# TODO: calcule energia_j multiplicando potencia_w por tempo_s
energia_j = 0

print(f"Energia entregue: {energia_j} J")`,
        testCode: `assert energia_j == 200.0 or abs(energia_j - 200.0) < 1e-6, f"Esperado energia_j = 200.0, obtido {energia_j}."
assert "200" in __captured_stdout__, "Imprima a energia calculada no terminal."`,
        hint1: 'Multiplique a potência em Watts pelo tempo de descarga em segundos.',
        hint2: 'Substitua `0` por `potencia_w * tempo_s`.',
        referenceSolution: `potencia_w = 2500
tempo_s = 0.08
energia_j = potencia_w * tempo_s
print(f"Energia entregue: {energia_j} J")`,
      },
      {
        id: 'm0-e4',
        moduleId: 'm0',
        order: 4,
        type: 'B',
        title: 'Lacunas: Conversão de Tipo em Tarifa Bancária',
        contextTag: 'Sistemas Bancários',
        xp: 50,
        prompt:
          'Os dados vieram de um arquivo legado como texto (`str`). Converta `valor_texto` para `float` e some com `tarifa_fixa` na variável `total_cobrado`.',
        starterCode: `valor_texto = "1450.75"
tarifa_fixa = 9.25

# TODO: converta valor_texto para float e some com tarifa_fixa
valor_num = 0.0
total_cobrado = 0.0

print(total_cobrado)`,
        testCode: `assert isinstance(valor_num, float), "valor_num deve ser do tipo float."
assert abs(total_cobrado - 1460.0) < 1e-6, f"Esperado 1460.0, obtido {total_cobrado}."`,
        hint1: 'Use a função `float(...)` para converter o texto antes de somar.',
        hint2: '`valor_num = float(valor_texto)` e `total_cobrado = valor_num + tarifa_fixa`.',
        referenceSolution: `valor_texto = "1450.75"
tarifa_fixa = 9.25

valor_num = float(valor_texto)
total_cobrado = valor_num + tarifa_fixa

print(total_cobrado)`,
      },
      {
        id: 'm0-e5',
        moduleId: 'm0',
        order: 5,
        type: 'C',
        title: 'Debug: Soma de Texto em Vez de Horas',
        contextTag: 'Bancada & CMMS',
        xp: 60,
        prompt:
          'Um técnico somou as horas da manhã e da tarde, mas o sistema gerou `"84"` horas em vez de `12`! Corrija o bug de tipos.',
        starterCode: `horas_manha = "8"
horas_tarde = "4"

total_horas = horas_manha + horas_tarde
print("Total de horas:", total_horas)`,
        testCode: `assert isinstance(total_horas, int), f"total_horas deve ser int, mas é {type(total_horas).__name__}."
assert total_horas == 12, f"Esperado 12, obtido {total_horas}."`,
        hint1: 'Quando somamos duas strings com `+`, o Python junta os textos (concatenação).',
        hint2: 'Converta `horas_manha` e `horas_tarde` usando `int(...)`.',
        referenceSolution: `horas_manha = int("8")
horas_tarde = int("4")

total_horas = horas_manha + horas_tarde
print("Total de horas:", total_horas)`,
      },
      {
        id: 'm0-e6',
        moduleId: 'm0',
        order: 6,
        type: 'C',
        title: 'Debug: Precedência na Disponibilidade',
        contextTag: 'Bancada & CMMS',
        xp: 60,
        prompt:
          'O cálculo de disponibilidade inerente `MTBF / (MTBF + MTTR) * 100` está dando um número maior que 100% por erro de parênteses! Corrija.',
        starterCode: `mtbf = 950.0
mttr = 50.0

# Bug de precedência de operadores abaixo:
disponibilidade = mtbf / mtbf + mttr * 100
print(round(disponibilidade, 2))`,
        testCode: `assert abs(disponibilidade - 95.0) < 0.01, f"Esperado 95.0%, mas calculou {disponibilidade}."`,
        hint1: 'Sem parênteses, a divisão e a multiplicação acontecem antes da soma.',
        hint2: 'Coloque `(mtbf + mttr)` entre parênteses no denominador: `mtbf / (mtbf + mttr) * 100`.',
        referenceSolution: `mtbf = 950.0
mttr = 50.0

disponibilidade = mtbf / (mtbf + mttr) * 100
print(round(disponibilidade, 2))`,
      },
      {
        id: 'm0-e7',
        moduleId: 'm0',
        order: 7,
        type: 'D',
        title: 'Desafio E-P-S: Autonomia de Bateria de Bomba de Infusão',
        contextTag: 'Engenharia Clínica',
        xp: 80,
        prompt:
          'Crie um script completo seguindo E-P-S que calcule quantas horas uma bateria de bomba de infusão suporta antes de precisar recarga de segurança.',
        eps: {
          entrada: 'Defina `capacidade_mah = 4800`, `consumo_ma = 600` e constante `MARGEM_SEGURANCA = 0.85` (85% utilizáveis).',
          processamento: 'Calcule `autonomia_horas = (capacidade_mah * MARGEM_SEGURANCA) / consumo_ma`.',
          saida: 'Imprima `autonomia_horas` formatada com 2 casas decimais.',
        },
        starterCode: `# Escreva sua solução E-P-S do zero abaixo
`,
        testCode: `assert "capacidade_mah" in globals() and "consumo_ma" in globals(), "Defina capacidade_mah e consumo_ma."
assert "MARGEM_SEGURANCA" in globals(), "Defina a constante MARGEM_SEGURANCA."
assert "autonomia_horas" in globals(), "Crie a variável autonomia_horas."
assert abs(autonomia_horas - 6.8) < 1e-4, f"Esperado 6.8 horas, obtido {autonomia_horas}."`,
        hint1: 'Primeiro declare as três entradas, depois multiplique a capacidade pela margem e divida pelo consumo.',
        hint2: 'Use `autonomia_horas = (capacidade_mah * MARGEM_SEGURANCA) / consumo_ma` e `print(f"{autonomia_horas:.2f}")`.',
        referenceSolution: `MARGEM_SEGURANCA = 0.85
capacidade_mah = 4800
consumo_ma = 600

autonomia_horas = (capacidade_mah * MARGEM_SEGURANCA) / consumo_ma
print(f"Autonomia segura: {autonomia_horas:.2f} h")`,
      },
      {
        id: 'm0-e8',
        moduleId: 'm0',
        order: 8,
        type: 'D',
        title: 'Desafio E-P-S: Custo Total de Chamado + Deslocamento',
        contextTag: 'Bancada & CMMS',
        xp: 80,
        prompt:
          'Calcule o custo total de uma manutenção externa de tomógrafo considerando horas técnicas, peças e taxa fixa de deslocamento.',
        eps: {
          entrada: 'Defina `TAXA_DESLOCAMENTO = 350.0`, `valor_hora = 280.0`, `horas_tecnicas = 4.5` e `custo_pecas = 1890.0`.',
          processamento: 'Calcule `custo_total = TAXA_DESLOCAMENTO + (valor_hora * horas_tecnicas) + custo_pecas`.',
          saida: 'Imprima o `custo_total` no terminal.',
        },
        starterCode: `# Estruture Entrada -> Processamento -> Saída
`,
        testCode: `assert "custo_total" in globals(), "Crie a variável custo_total."
assert abs(custo_total - 3500.0) < 1e-4, f"Esperado 3500.0, obtido {custo_total}."`,
        hint1: 'Some a taxa fixa de deslocamento, o custo das horas (valor * horas) e o valor das peças.',
        hint2: 'Confira `350 + (280 * 4.5) + 1890 = 3500.0`.',
        referenceSolution: `TAXA_DESLOCAMENTO = 350.0
valor_hora = 280.0
horas_tecnicas = 4.5
custo_pecas = 1890.0

custo_total = TAXA_DESLOCAMENTO + (valor_hora * horas_tecnicas) + custo_pecas
print(f"Custo total da OS: R$ {custo_total:.2f}")`,
      },
    ],
  },
  {
    id: 'm1',
    code: 'M1',
    title: 'Operadores e Decisões Clínicas',
    subtitle: 'if / elif / else, lógica booleana, risco ANVISA e alarmes de bancada',
    domainFocus: 'Classificação de Risco ANVISA & Antifraude',
    estimatedMinutes: 40,
    theory: [
      {
        title: 'Estruturas Condicionais (if / elif / else)',
        content:
          'Decisões em Python dependem de expressões booleanas (`==`, `!=`, `<`, `<=`, `>`, `>=`). Sempre ordene intervalos do mais restritivo ou de maior prioridade para o menor para evitar que um `if` genérico capture casos críticos antes da hora.',
        benchAnalogy:
          'Em um alarme de bateria de monitor multiparamétrico: primeiro checamos se a tensão caiu abaixo do nível crítico (< 10.5 V), depois o alerta amarelo (< 11.5 V), e só então o estado normal.',
        codeExample: `tensao_v = 10.8
if tensao_v < 10.5:
    estado = "CRITICO"
elif tensao_v < 11.5:
    estado = "ALERTA"
else:
    estado = "NORMAL"`,
      },
      {
        title: 'Operadores Lógicos: and, or, not',
        content:
          '`and` exige que todas as condições sejam verdadeiras (ex.: autorização de débito exige saldo suficiente E conta ativa). `or` dispara se pelo menos uma condição for verdadeira (ex.: alarme se temperatura alta OU pressão baixa). `not` inverte o valor lógico.',
        benchAnalogy:
          'Intertravamento de segurança de Raio-X: só dispara o feixe se `(porta_fechada and tecnico_autorizado and not falha_sensor)`.',
        codeExample: `porta_fechada = True
emergencia_acionada = False
pode_esterilizar = porta_fechada and not emergencia_acionada`,
      },
    ],
    exercises: [
      {
        id: 'm1-e1',
        moduleId: 'm1',
        order: 1,
        type: 'A',
        title: 'Teste de Mesa: Alarme de Tensão de Bateria',
        contextTag: 'Engenharia Clínica',
        xp: 45,
        prompt:
          'Preveja qual mensagem será exibida para uma bateria com `tensao = 11.2` Volts.',
        starterCode: `tensao = 11.2
if tensao < 10.5:
    print("DESLIGAMENTO")
elif tensao < 11.5:
    print("BATERIA FRACA")
else:
    print("CARGA OK")`,
        predictionOptions: ['DESLIGAMENTO', 'BATERIA FRACA', 'CARGA OK', 'DESLIGAMENTO\nBATERIA FRACA'],
        expectedOutput: 'BATERIA FRACA',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: 'Avalie a primeira condição (`11.2 < 10.5` é Falso) e passe para o `elif`.',
        hint2: 'Como `11.2 < 11.5` é Verdadeiro, apenas esse bloco é executado.',
        referenceSolution: `# Saída prevista: BATERIA FRACA`,
      },
      {
        id: 'm1-e2',
        moduleId: 'm1',
        order: 2,
        type: 'A',
        title: 'Teste de Mesa: Regra Antifraude de PIX Noturno',
        contextTag: 'Sistemas Bancários',
        xp: 45,
        prompt:
          'Analise os operadores lógicos `and` e `or` abaixo e preveja o resultado impresso.',
        starterCode: `valor = 2500
horario_noturno = True
dispositivo_confiavel = False

if valor > 1000 and (horario_noturno or not dispositivo_confiavel):
    print("BLOQUEAR")
else:
    print("APROVAR")`,
        predictionOptions: ['BLOQUEAR', 'APROVAR', 'True', 'Erro'],
        expectedOutput: 'BLOQUEAR',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: '`valor > 1000` é True e dentro dos parênteses `horario_noturno` é True.',
        hint2: '`True and True` resulta em True.',
        referenceSolution: `# Saída prevista: BLOQUEAR`,
      },
      {
        id: 'm1-e3',
        moduleId: 'm1',
        order: 3,
        type: 'B',
        title: 'Lacunas: Classificação de Risco ANVISA',
        contextTag: 'Engenharia Clínica',
        xp: 55,
        prompt:
          'Complete os critérios da variável `prioridade`: se `classe_risco == 3` ou `suporte_vida` for True, `prioridade = "IMEDIATA"`; senão se `classe_risco == 2`, `"PROGRAMADA"`; caso contrário `"ROTINA"`.',
        starterCode: `classe_risco = 3
suporte_vida = False

# TODO: preencha a lógica condicional
if classe_risco == 3 or suporte_vida:
    prioridade = ""
elif False:  # TODO: substitua pela condição da classe 2
    prioridade = "PROGRAMADA"
else:
    prioridade = "ROTINA"

print(prioridade)`,
        testCode: `assert prioridade == "IMEDIATA", f"Para classe 3, esperado 'IMEDIATA', obtido '{prioridade}'."`,
        hint1: 'No primeiro `if`, atribua `"IMEDIATA"` à variável `prioridade`.',
        hint2: 'No `elif`, verifique `classe_risco == 2`.',
        referenceSolution: `classe_risco = 3
suporte_vida = False

if classe_risco == 3 or suporte_vida:
    prioridade = "IMEDIATA"
elif classe_risco == 2:
    prioridade = "PROGRAMADA"
else:
    prioridade = "ROTINA"

print(prioridade)`,
      },
      {
        id: 'm1-e4',
        moduleId: 'm1',
        order: 4,
        type: 'B',
        title: 'Lacunas: Alarme de Temperatura da Autoclave',
        contextTag: 'Engenharia Clínica',
        xp: 55,
        prompt:
          'Um ciclo de esterilização seguro ocorre entre `132.0` e `137.0` °C (inclusive). Complete a condição que define `ciclo_valido` como `True` ou `False`.',
        starterCode: `temp_c = 134.5

# TODO: atribua True se temp_c estiver entre 132.0 e 137.0 (inclusive)
if temp_c >= 132.0 and temp_c <= 137.0:
    ciclo_valido = None
else:
    ciclo_valido = True

print(ciclo_valido)`,
        testCode: `assert ciclo_valido is True, f"Para 134.5 °C, ciclo_valido deve ser True, mas foi {ciclo_valido}."`,
        hint1: 'Dentro do `if` (temperatura na faixa), `ciclo_valido` deve ser `True`.',
        hint2: 'Dentro do `else` (fora da faixa), `ciclo_valido` deve ser `False`.',
        referenceSolution: `temp_c = 134.5

if temp_c >= 132.0 and temp_c <= 137.0:
    ciclo_valido = True
else:
    ciclo_valido = False

print(ciclo_valido)`,
      },
      {
        id: 'm1-e5',
        moduleId: 'm1',
        order: 5,
        type: 'C',
        title: 'Debug: Ordem Invertida no Alarme de SpO2',
        contextTag: 'Engenharia Clínica',
        xp: 65,
        prompt:
          'Para `spo2 = 82`, o monitor está imprimindo `"ALERTA"` em vez de `"EMERGENCIA"` porque as faixas foram colocadas na ordem errada. Corrija!',
        starterCode: `spo2 = 82

if spo2 < 94:
    alarme = "ALERTA"
elif spo2 < 88:
    alarme = "EMERGENCIA"
else:
    alarme = "NORMAL"

print(alarme)`,
        testCode: `assert alarme == "EMERGENCIA", f"Para SpO2=82, esperado 'EMERGENCIA', mas deu '{alarme}'."`,
        hint1: '82 é menor que 94, então o primeiro `if` captura o valor antes de chegar ao `elif < 88`.',
        hint2: 'Teste primeiro `if spo2 < 88:` -> `"EMERGENCIA"`, depois `elif spo2 < 94:` -> `"ALERTA"`.',
        referenceSolution: `spo2 = 82

if spo2 < 88:
    alarme = "EMERGENCIA"
elif spo2 < 94:
    alarme = "ALERTA"
else:
    alarme = "NORMAL"

print(alarme)`,
      },
      {
        id: 'm1-e6',
        moduleId: 'm1',
        order: 6,
        type: 'C',
        title: 'Debug: Erro de Atribuição vs Comparação',
        contextTag: 'Sistemas Bancários',
        xp: 65,
        prompt:
          'Este script de aprovação de crédito falha com `SyntaxError` e também tem um bug de lógica: exige que a conta NÃO esteja bloqueada (`bloqueada == False`). Corrija ambos os bugs.',
        starterCode: `score = 720
bloqueada = True

if score >= 700 and bloqueada = False:
    aprovado = True
else:
    aprovado = False

print(aprovado)`,
        testCode: `assert aprovado is False, "Conta bloqueada não deve ser aprovada!"`,
        hint1: 'Em comparações de igualdade usamos `==`, nunca `=`.',
        hint2: 'Altere `bloqueada = False` no `if` para `bloqueada == False` (ou `not bloqueada`).',
        referenceSolution: `score = 720
bloqueada = True

if score >= 700 and not bloqueada:
    aprovado = True
else:
    aprovado = False

print(aprovado)`,
      },
      {
        id: 'm1-e7',
        moduleId: 'm1',
        order: 7,
        type: 'D',
        title: 'Desafio E-P-S: Intertravamento de Sala de Raio-X',
        contextTag: 'Engenharia Clínica',
        xp: 90,
        prompt:
          'Implemente a lógica de liberação do disparo de Raio-X respeitando todas as travas de segurança física.',
        eps: {
          entrada: 'Crie `porta_fechada = True`, `chave_operador = True`, `emergencia_ativa = False`.',
          processamento: 'Defina `disparo_liberado = True` apenas se `porta_fechada` e `chave_operador` forem verdadeiros e `emergencia_ativa` for falso; senão `False`.',
          saida: 'Imprima `"DISPARO LIBERADO"` se verdadeiro, ou `"DISPARO BLOQUEADO"` se falso.',
        },
        starterCode: `# Escreva a lógica de intertravamento abaixo
`,
        testCode: `assert "disparo_liberado" in globals(), "Defina a variável disparo_liberado."
assert disparo_liberado is True, "Com porta fechada, chave ativa e sem emergência, deve liberar."
assert "DISPARO LIBERADO" in __captured_stdout__, "Imprima DISPARO LIBERADO."`,
        hint1: 'Combine as três variáveis usando `and` e `not`.',
        hint2: '`disparo_liberado = porta_fechada and chave_operador and not emergencia_ativa`.',
        referenceSolution: `porta_fechada = True
chave_operador = True
emergencia_ativa = False

disparo_liberado = porta_fechada and chave_operador and not emergencia_ativa

if disparo_liberado:
    print("DISPARO LIBERADO")
else:
    print("DISPARO BLOQUEADO")`,
      },
      {
        id: 'm1-e8',
        moduleId: 'm1',
        order: 8,
        type: 'D',
        title: 'Desafio E-P-S: Liberação de Equipamento Pós-Calibração',
        contextTag: 'Bancada & CMMS',
        xp: 90,
        prompt:
          'Um equipamento só volta para a UTI se o erro percentual da calibração for `<= 2.0%` E o teste de segurança elétrica (`seguranca_ok`) tiver passado.',
        eps: {
          entrada: 'Defina `erro_percentual = 1.4` e `seguranca_ok = True`.',
          processamento: 'Atribua `status_final = "APROVADO"` se ambas as regras forem atendidas; caso contrário `"REPROVADO"`.',
          saida: 'Imprima `status_final`.',
        },
        starterCode: `# Escreva sua regra de aprovação técnica
`,
        testCode: `assert "status_final" in globals(), "Crie a variável status_final."
assert status_final == "APROVADO", f"Esperado 'APROVADO', obtido '{status_final}'."`,
        hint1: 'Use `if erro_percentual <= 2.0 and seguranca_ok:`.',
        hint2: 'Atribua `"APROVADO"` no `if` e `"REPROVADO"` no `else`.',
        referenceSolution: `erro_percentual = 1.4
seguranca_ok = True

if erro_percentual <= 2.0 and seguranca_ok:
    status_final = "APROVADO"
else:
    status_final = "REPROVADO"

print(status_final)`,
      },
    ],
  },
];
