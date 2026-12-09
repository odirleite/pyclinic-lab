import type { ModuleData } from '../../types';

export const MODULES_M2_M3: ModuleData[] = [
  {
    id: 'm2',
    code: 'M2',
    title: 'Laços de Repetição sem Travar',
    subtitle: 'for, while, acumuladores, contadores, break/continue e telemetria de sensores',
    domainFocus: 'Ciclos de Autoclave & Leituras Contínuas',
    estimatedMinutes: 45,
    theory: [
      {
        title: 'Laço `for` com `range()` e Coleções',
        content:
          'Quando sabemos quantas vezes vamos repetir (ex.: 10 ciclos de teste ou cada leitura de uma lista de sensores), o `for` é mais seguro porque avança automaticamente até o fim sem risco de travamento.',
        benchAnalogy:
          'Testar 5 canais de uma bomba de infusão multicanal um a um: `for canal in range(1, 6):` garante que todos os 5 canais serão auditados e o laço terminará.',
        codeExample: `soma_temp = 0.0
leituras = [134.1, 134.4, 134.2]
for temp in leituras:
    soma_temp += temp
media = soma_temp / len(leituras)`,
      },
      {
        title: 'Laço `while`, `break`, `continue` e Anti-Travamento',
        content:
          'O `while` repete enquanto uma condição for verdadeira. Para NUNCA travar em loop infinito, sempre atualize a variável de controle dentro do bloco ou garanta um `break` de emergência (ex.: `tentativas >= MAX_TENTATIVAS`). Use `continue` para pular leituras ruidosas/inválidas sem abortar o monitoramento.',
        benchAnalogy:
          'No aquecimento de uma autoclave: `while temp < 134:` só funciona se o controlador atualizar `temp` a cada ciclo e tiver um limite máximo de tempo (watchdog).',
        codeExample: `tentativas = 0
while tentativas < 3:
    tentativas += 1
    if tentativas == 2:
        continue  # pula checagem secundária
    print("Ciclo", tentativas)`,
      },
    ],
    exercises: [
      {
        id: 'm2-e1',
        moduleId: 'm2',
        order: 1,
        type: 'A',
        title: 'Teste de Mesa: Acumulador de Ciclos',
        contextTag: 'Engenharia Clínica',
        xp: 45,
        prompt:
          'Acompanhe o acumulador `total` dentro do laço `for` e preveja o valor final impresso.',
        starterCode: `total = 0
for ciclo in range(1, 5):
    total += ciclo * 10
print(total)`,
        predictionOptions: ['60', '100', '150', '40'],
        expectedOutput: '100',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: '`range(1, 5)` gera os números 1, 2, 3 e 4 (o 5 fica de fora).',
        hint2: '10 + 20 + 30 + 40 = 100.',
        referenceSolution: `# Saída prevista: 100`,
      },
      {
        id: 'm2-e2',
        moduleId: 'm2',
        order: 2,
        type: 'A',
        title: 'Teste de Mesa: Interrupção com `break` e `continue`',
        contextTag: 'Engenharia Clínica',
        xp: 45,
        prompt:
          'Observe quando `continue` pula valores negativos e quando `break` interrompe na leitura crítica >= 40. Qual será a saída?',
        starterCode: `leituras = [22, -5, 25, 42, 28]
validas = 0
for temp in leituras:
    if temp < 0:
        continue
    if temp >= 40:
        break
    validas += 1
print(validas)`,
        predictionOptions: ['2', '3', '4', '5'],
        expectedOutput: '2',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: '22 incrementa `validas` para 1. -5 é pulado pelo `continue`. 25 incrementa para 2.',
        hint2: '42 dispara `break`, encerrando o loop antes de incrementar e antes de chegar ao 28.',
        referenceSolution: `# Saída prevista: 2`,
      },
      {
        id: 'm2-e3',
        moduleId: 'm2',
        order: 3,
        type: 'B',
        title: 'Lacunas: Contador de Alarmes de Pressão',
        contextTag: 'Engenharia Clínica',
        xp: 55,
        prompt:
          'Complete o laço `for` para contar em `alertas` quantas pressões da lista `pressoes_kpa` ultrapassaram `300`.',
        starterCode: `pressoes_kpa = [240, 310, 295, 340, 305, 280]
alertas = 0

for p in pressoes_kpa:
    # TODO: se p > 300, incremente alertas em 1
    pass

print("Alertas:", alertas)`,
        testCode: `assert alertas == 3, f"Esperado 3 alertas (310, 340, 305), obtido {alertas}."`,
        hint1: 'Use `if p > 300:` dentro do `for`.',
        hint2: 'Substitua `pass` por `if p > 300:` e `alertas += 1`.',
        referenceSolution: `pressoes_kpa = [240, 310, 295, 340, 305, 280]
alertas = 0

for p in pressoes_kpa:
    if p > 300:
        alertas += 1

print("Alertas:", alertas)`,
      },
      {
        id: 'm2-e4',
        moduleId: 'm2',
        order: 4,
        type: 'B',
        title: 'Lacunas: Aquecimento Controlado de Banho-Maria',
        contextTag: 'Engenharia Clínica',
        xp: 55,
        prompt:
          'Complete o `while` para elevar `temp_atual` de 2 em 2 graus até atingir pelo menos `37` °C, contando quantos passos foram necessários em `passos`.',
        starterCode: `temp_atual = 29
passos = 0

# TODO: enquanto temp_atual < 37, some 2 a temp_atual e 1 a passos
while temp_atual < 37:
    pass

print(f"Atingiu {temp_atual} °C em {passos} passos")`,
        testCode: `assert temp_atual == 37, f"Esperado temp_atual == 37, obtido {temp_atual}."
assert passos == 4, f"Esperado 4 passos (29->31->33->35->37), obtido {passos}."`,
        hint1: 'A cada iteração do `while`, atualize `temp_atual += 2` e `passos += 1`.',
        hint2: 'Remova `pass` e adicione as duas atualizações indentadas com 4 espaços.',
        referenceSolution: `temp_atual = 29
passos = 0

while temp_atual < 37:
    temp_atual += 2
    passos += 1

print(f"Atingiu {temp_atual} °C em {passos} passos")`,
      },
      {
        id: 'm2-e5',
        moduleId: 'm2',
        order: 5,
        type: 'C',
        title: 'Debug: Loop Infinito no Contador de Ciclos',
        contextTag: 'Bancada & CMMS',
        xp: 70,
        prompt:
          'ATENÇÃO: Este código possui um bug clássico de loop infinito! O contador `ciclo` nunca muda dentro do `while`. Corrija antes que o watchdog interrompa a execução.',
        starterCode: `ciclo = 1
soma_minutos = 0

while ciclo <= 5:
    soma_minutos += 15
    # Bug: faltou avançar a variável ciclo!

print("Minutos totais:", soma_minutos)`,
        testCode: `assert ciclo == 6, f"O laço deveria terminar com ciclo == 6, obtido {ciclo}."
assert soma_minutos == 75, f"Esperado 75 minutos (5 * 15), obtido {soma_minutos}."`,
        hint1: 'Se `ciclo` permanece 1 para sempre, `ciclo <= 5` nunca se torna falso.',
        hint2: 'Adicione `ciclo += 1` dentro do bloco `while`.',
        referenceSolution: `ciclo = 1
soma_minutos = 0

while ciclo <= 5:
    soma_minutos += 15
    ciclo += 1

print("Minutos totais:", soma_minutos)`,
      },
      {
        id: 'm2-e6',
        moduleId: 'm2',
        order: 6,
        type: 'C',
        title: 'Debug: Acumulador Reiniciado Dentro do Loop',
        contextTag: 'Sistemas Bancários',
        xp: 70,
        prompt:
          'Este script deveria somar todas as faturas de manutenção do mês, mas está retornando apenas o último valor (`450`). Descubra e corrija o bug.',
        starterCode: `faturas = [1200, 850, 300, 450]

for valor in faturas:
    total_faturas = 0
    total_faturas += valor

print("Total:", total_faturas)`,
        testCode: `assert total_faturas == 2800, f"Esperado 2800, obtido {total_faturas}."`,
        hint1: 'Observe onde `total_faturas = 0` está posicionado.',
        hint2: 'Mova `total_faturas = 0` para ANTES do `for`.',
        referenceSolution: `faturas = [1200, 850, 300, 450]
total_faturas = 0

for valor in faturas:
    total_faturas += valor

print("Total:", total_faturas)`,
      },
      {
        id: 'm2-e7',
        moduleId: 'm2',
        order: 7,
        type: 'D',
        title: 'Desafio E-P-S: Filtro de Sensores com Ruído',
        contextTag: 'Engenharia Clínica',
        xp: 90,
        prompt:
          'Um oxímetro enviou leituras de SpO2 com erros de sensor (`-1` ou `> 100`). Calcule a média apenas das leituras válidas (`0 <= val <= 100`).',
        eps: {
          entrada: 'Use a lista `amostras = [98, -1, 96, 105, 97, 99, -1]`.',
          processamento: 'Percorra com `for`, ignore valores inválidos usando `continue` e acumule a soma e a quantidade em `soma_validas` e `qtd_validas`. Calcule `media_spo2 = soma_validas / qtd_validas`.',
          saida: 'Imprima `media_spo2`.',
        },
        starterCode: `amostras = [98, -1, 96, 105, 97, 99, -1]
# Escreva sua solução abaixo
`,
        testCode: `assert "qtd_validas" in globals() and qtd_validas == 4, f"Esperado 4 amostras válidas, obtido {globals().get('qtd_validas')}."
assert "media_spo2" in globals() and abs(media_spo2 - 97.5) < 1e-4, f"Esperado média 97.5, obtido {globals().get('media_spo2')}."`,
        hint1: 'Use `if val < 0 or val > 100: continue` dentro do loop.',
        hint2: 'Some os válidos e divida `soma_validas / qtd_validas` após o `for`.',
        referenceSolution: `amostras = [98, -1, 96, 105, 97, 99, -1]
soma_validas = 0
qtd_validas = 0

for val in amostras:
    if val < 0 or val > 100:
        continue
    soma_validas += val
    qtd_validas += 1

media_spo2 = soma_validas / qtd_validas
print(f"Média SpO2 válida: {media_spo2:.1f}%")`,
      },
      {
        id: 'm2-e8',
        moduleId: 'm2',
        order: 8,
        type: 'D',
        title: 'Desafio E-P-S: Watchdog de Reconexão DICOM',
        contextTag: 'Bancada & CMMS',
        xp: 90,
        prompt:
          'Simule tentativas de reconexão com o servidor PACS usando `while`, parando assim que conectar ou após atingir o máximo de 5 tentativas.',
        eps: {
          entrada: 'Use `respostas = [False, False, True, True]` e `MAX_TENTATIVAS = 5`.',
          processamento: 'Percorra usando índice `i = 0` no `while i < MAX_TENTATIVAS and i < len(respostas):`. Se `respostas[i]` for True, defina `conectado = True` e use `break`.',
          saida: 'Armazene em `tentativa_sucesso` o número da tentativa (base 1, aqui `3`) e imprima.',
        },
        starterCode: `respostas = [False, False, True, True]
MAX_TENTATIVAS = 5
# Escreva seu watchdog abaixo
`,
        testCode: `assert globals().get("conectado") is True, "Deveria marcar conectado = True."
assert globals().get("tentativa_sucesso") == 3, f"Esperado tentativa_sucesso == 3, obtido {globals().get('tentativa_sucesso')}."`,
        hint1: 'Inicie `conectado = False`, `tentativa_sucesso = 0` e `i = 0`.',
        hint2: 'Dentro do `while`, quando `respostas[i]` for True, faça `tentativa_sucesso = i + 1` e `break`.',
        referenceSolution: `respostas = [False, False, True, True]
MAX_TENTATIVAS = 5
conectado = False
tentativa_sucesso = 0
i = 0

while i < MAX_TENTATIVAS and i < len(respostas):
    if respostas[i]:
        conectado = True
        tentativa_sucesso = i + 1
        break
    i += 1

print(f"Conectado na tentativa {tentativa_sucesso}")`,
      },
    ],
  },
  {
    id: 'm3',
    code: 'M3',
    title: 'Strings e Limpeza de Dados',
    subtitle: 'f-strings, strip, upper, split, slicing e validação de tags patrimoniais e OS',
    domainFocus: 'Higienização de Tags, Séries e Protocolos',
    estimatedMinutes: 40,
    theory: [
      {
        title: 'Métodos de Higienização: `strip()`, `upper()`, `replace()`',
        content:
          'Dados digitados por operadores ou lidos por leitores de código de barras frequentemente chegam com espaços extras, letras minúsculas ou hífens errados. Em Python, strings são imutáveis: métodos como `.strip()` e `.upper()` retornam uma NOVA string limpa.',
        benchAnalogy:
          'Antes de buscar um patrimônio no CMMS ou uma agência bancária no sistema, precisamos limpar `"  ec-uti-004 \\n"` para `"EC-UTI-004"`.',
        codeExample: `bruto = "  ec-uti-004 \\n"
limpo = bruto.strip().upper()
print(limpo)  # EC-UTI-004`,
      },
      {
        title: 'Fatiamento (Slicing), `split()` e `f-strings`',
        content:
          '`texto.split("-")` quebra uma string em uma lista usando o separador. O fatiamento `texto[inicio:fim]` extrai prefixos ou códigos (ex.: `tag[:2]` pega `"EC"`). E `f-strings` (`f"{valor:.2f}"`) formatam relatórios limpos.',
        benchAnalogy:
          'Uma etiqueta `EC-UTI-015` codifica: tipo (`EC`), setor (`UTI`) e número sequencial (`015`). Com `split("-")` você separa essas 3 informações em uma linha.',
        codeExample: `tag = "EC-UTI-015"
partes = tag.split("-")
setor = partes[1]      # "UTI"
prefixo = tag[:2]      # "EC"`,
      },
    ],
    exercises: [
      {
        id: 'm3-e1',
        moduleId: 'm3',
        order: 1,
        type: 'A',
        title: 'Teste de Mesa: Slicing de Tag Patrimonial',
        contextTag: 'Bancada & CMMS',
        xp: 45,
        prompt:
          'Preveja o que o fatiamento (slicing) e o método `.upper()` vão imprimir.',
        starterCode: `codigo = "os-2026-049b"
ano = codigo[3:7]
sufixo = codigo[-1].upper()
print(f"{ano}-{sufixo}")`,
        predictionOptions: ['2026-B', '202-B', '2026-b', 'os-B'],
        expectedOutput: '2026-B',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: 'O índice 3 é o "2" e o índice 7 (exclusivo) para logo após o "6".',
        hint2: '`codigo[-1]` pega o último caractere ("b") e `.upper()` transforma em "B".',
        referenceSolution: `# Saída prevista: 2026-B`,
      },
      {
        id: 'm3-e2',
        moduleId: 'm3',
        order: 2,
        type: 'A',
        title: 'Teste de Mesa: `split()` em Linha de Log',
        contextTag: 'Sistemas Bancários',
        xp: 45,
        prompt:
          'Analise a quebra da string de log bancário separada por ponto e vírgula `;` e preveja a saída.',
        starterCode: `linha = "PIX;1500.00;APROVADO"
campos = linha.split(";")
print(campos[0], campos[2])`,
        predictionOptions: ['PIX APROVADO', 'PIX;APROVADO', '1500.00 APROVADO', 'PIX 1500.00'],
        expectedOutput: 'PIX APROVADO',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: '`campos` vira `["PIX", "1500.00", "APROVADO"]`.',
        hint2: '`print(a, b)` imprime `a` e `b` separados por um espaço.',
        referenceSolution: `# Saída prevista: PIX APROVADO`,
      },
      {
        id: 'm3-e3',
        moduleId: 'm3',
        order: 3,
        type: 'B',
        title: 'Lacunas: Padronização de Número de Série',
        contextTag: 'Engenharia Clínica',
        xp: 55,
        prompt:
          'Limpe os espaços das pontas, remova espaços internos acidentais (`" "` -> `""`) e converta para maiúsculas na variável `serie_limpa`.',
        starterCode: `serie_bruta = "  sn 994-ab 12  "

# TODO: limpe espaços e deixe tudo em maiúsculas -> "SN994-AB12"
serie_limpa = serie_bruta

print(serie_limpa)`,
        testCode: `assert serie_limpa == "SN994-AB12", f"Esperado 'SN994-AB12', obtido '{serie_limpa}'."`,
        hint1: 'Encadeie `.strip()`, `.replace(" ", "")` e `.upper()`.',
        hint2: '`serie_limpa = serie_bruta.strip().replace(" ", "").upper()`.',
        referenceSolution: `serie_bruta = "  sn 994-ab 12  "
serie_limpa = serie_bruta.strip().replace(" ", "").upper()
print(serie_limpa)`,
      },
      {
        id: 'm3-e4',
        moduleId: 'm3',
        order: 4,
        type: 'B',
        title: 'Lacunas: Extrair Setor da Tag com `split()`',
        contextTag: 'Bancada & CMMS',
        xp: 55,
        prompt:
          'A partir de `tag_raw = " ec-cc-018 "`, limpe e separe pelo hífen para armazenar o setor (`"CC"`) em `setor` e o número (`"018"`) em `numero`.',
        starterCode: `tag_raw = " ec-cc-018 "

# TODO: limpe a string, converta para maiúscula e use split("-")
partes = []
setor = ""
numero = ""

print(setor, numero)`,
        testCode: `assert setor == "CC", f"Esperado setor == 'CC', obtido '{setor}'."
assert numero == "018", f"Esperado numero == '018', obtido '{numero}'."`,
        hint1: 'Faça `partes = tag_raw.strip().upper().split("-")`.',
        hint2: '`setor = partes[1]` e `numero = partes[2]`.',
        referenceSolution: `tag_raw = " ec-cc-018 "

partes = tag_raw.strip().upper().split("-")
setor = partes[1]
numero = partes[2]

print(setor, numero)`,
      },
      {
        id: 'm3-e5',
        moduleId: 'm3',
        order: 5,
        type: 'C',
        title: 'Debug: Imutabilidade de Strings Esquecida',
        contextTag: 'Bancada & CMMS',
        xp: 65,
        prompt:
          'O programador chamou `.strip()` e `.upper()`, mas não salvou o resultado de volta na variável! Por isso `tag` continua suja. Corrija.',
        starterCode: `tag = "  ec-uti-009  "
tag.strip()
tag.upper()

print(f"Tag: [{tag}]")`,
        testCode: `assert tag == "EC-UTI-009", f"A variável tag ainda está suja: '{tag}'."`,
        hint1: 'Strings em Python são imutáveis; `.strip()` não altera a variável no local.',
        hint2: 'Atribua o retorno: `tag = tag.strip().upper()`.',
        referenceSolution: `tag = "  ec-uti-009  "
tag = tag.strip().upper()

print(f"Tag: [{tag}]")`,
      },
      {
        id: 'm3-e6',
        moduleId: 'm3',
        order: 6,
        type: 'C',
        title: 'Debug: Fatiamento com Índice Errado no Código de OS',
        contextTag: 'Bancada & CMMS',
        xp: 65,
        prompt:
          'Queremos extrair apenas o ano `"2026"` de `"OS-2026-0045"`, mas o slicing atual `os_code[3:6]` está cortando o `"6"`. Corrija o índice final.',
        starterCode: `os_code = "OS-2026-0045"
ano_os = os_code[3:6]
print(ano_os)`,
        testCode: `assert ano_os == "2026", f"Esperado '2026', obtido '{ano_os}'."`,
        hint1: 'Em `texto[inicio:fim]`, o índice `fim` não é incluído.',
        hint2: 'Troque `[3:6]` por `[3:7]`.',
        referenceSolution: `os_code = "OS-2026-0045"
ano_os = os_code[3:7]
print(ano_os)`,
      },
      {
        id: 'm3-e7',
        moduleId: 'm3',
        order: 7,
        type: 'D',
        title: 'Desafio E-P-S: Validador de Tag Patrimonial',
        contextTag: 'Bancada & CMMS',
        xp: 90,
        prompt:
          'Crie um validador que verifica se uma tag limpa segue o padrão `"EC-SETOR-NNN"` (começa com `"EC-"`, tem 3 partes separadas por `"-"` e a última parte tem 3 dígitos numéricos).',
        eps: {
          entrada: 'Receba `tag_entrada = " ec-uti-042 "`.',
          processamento: 'Limpe com `.strip().upper()`, separe em `partes = tag_limpa.split("-")`, e defina `tag_valida = True` apenas se `len(partes) == 3`, `partes[0] == "EC"` e `len(partes[2]) == 3 and partes[2].isdigit()`.',
          saida: 'Imprima `tag_limpa` e `tag_valida`.',
        },
        starterCode: `tag_entrada = " ec-uti-042 "
# Escreva o validador abaixo
`,
        testCode: `assert globals().get("tag_limpa") == "EC-UTI-042", "Crie tag_limpa higienizada."
assert globals().get("tag_valida") is True, "EC-UTI-042 deve resultar em tag_valida = True."`,
        hint1: 'Use `.isdigit()` para verificar se `partes[2]` contém apenas números.',
        hint2: 'Combine as condições com `and` dentro de `tag_valida = ...`.',
        referenceSolution: `tag_entrada = " ec-uti-042 "
tag_limpa = tag_entrada.strip().upper()
partes = tag_limpa.split("-")
tag_valida = (
    len(partes) == 3
    and partes[0] == "EC"
    and len(partes[2]) == 3
    and partes[2].isdigit()
)
print(tag_limpa, tag_valida)`,
      },
      {
        id: 'm3-e8',
        moduleId: 'm3',
        order: 8,
        type: 'D',
        title: 'Desafio E-P-S: Mascaramento LGPD de CPF Bancário',
        contextTag: 'Sistemas Bancários',
        xp: 90,
        prompt:
          'Por segurança LGPD, logs não devem expor CPF completo. Receba um CPF com pontos e traço, limpe a pontuação e gere a máscara `***.XXX.XXX-**` exibindo apenas os 6 dígitos centrais.',
        eps: {
          entrada: 'Defina `cpf_bruto = " 123.456.789-00 "`.',
          processamento: 'Remova espaços, pontos e hífens deixando `cpf_digitos` com 11 números. Extraia `cpf_digitos[3:6]` e `cpf_digitos[6:9]` e monte `cpf_mascarado = f"***.{cpf_digitos[3:6]}.{cpf_digitos[6:9]}-**"`.',
          saida: 'Imprima `cpf_mascarado`.',
        },
        starterCode: `cpf_bruto = " 123.456.789-00 "
# Escreva o mascaramento LGPD abaixo
`,
        testCode: `assert globals().get("cpf_digitos") == "12345678900", "Remova pontos e traço em cpf_digitos."
assert globals().get("cpf_mascarado") == "***.456.789-**", f"Esperado '***.456.789-**', obtido {globals().get('cpf_mascarado')}."`,
        hint1: 'Encadeie `.strip().replace(".", "").replace("-", "")`.',
        hint2: 'Use f-string com `cpf_digitos[3:6]` e `cpf_digitos[6:9]`.',
        referenceSolution: `cpf_bruto = " 123.456.789-00 "
cpf_digitos = cpf_bruto.strip().replace(".", "").replace("-", "")
cpf_mascarado = f"***.{cpf_digitos[3:6]}.{cpf_digitos[6:9]}-**"
print(cpf_mascarado)`,
      },
    ],
  },
];
