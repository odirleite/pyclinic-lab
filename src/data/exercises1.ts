import type { Exercise, ExerciseType } from "../types";

const XP: Record<ExerciseType, number> = { A: 10, B: 15, C: 20, D: 25 };

function ex(
  id: string, moduleId: string, type: ExerciseType, title: string, prompt: string,
  starterCode: string, solutionCode: string, testCode: string,
  hint1: string, hint2: string, explanation: string, options?: string[],
): Exercise {
  return { id, moduleId, type, title, prompt, starterCode, solutionCode, testCode, hints: [hint1, hint2], explanation, options, xp: XP[type] };
}

export const EXERCISES_1: Exercise[] = [
  // ---------- M0 ----------
  ex("m0-a1", "m0", "A", "Previsão: soma de entrada",
    "Tipo A — Teste de mesa. Leia o código pronto, preveja a saída e escolha uma opção (ela preenche `resposta`). Depois clique em Validar: só passa se a previsão estiver certa.",
    `a = 2
b = 3
resposta = ""
`, `a = 2
b = 3
resposta = "5"
`, `assert resposta == "5", "Preveja a soma: 2 + 3 = 5"`,
    "Processamento é a operação com os valores de entrada.",
    "2 + 3 não é '23' (isso seria concatenar texto): é soma = 5.",
    "a e b são números (int), então a + b soma: 5.", ["5", "23", "6"]),
  ex("m0-a2", "m0", "A", "Previsão: variável sobrescrita",
    "Tipo A — Teste de mesa. A variável `tag` recebe dois valores em sequência. Qual vale no final? Escolha a opção e valide.",
    `tag = "EQ-001"
tag = "EQ-002"
resposta = ""
`, `tag = "EQ-001"
tag = "EQ-002"
resposta = "EQ-002"
`, `assert resposta == "EQ-002", "A última atribuição é a que fica na caixa"`,
    "Pense na variável como uma caixa: nova atribuição troca o conteúdo.",
    "A segunda linha substitui a primeira. O valor final é o da última atribuição.",
    "Cada '=' sobrescreve o valor anterior.", ["EQ-001", "EQ-002"]),
  ex("m0-b1", "m0", "B", "Completar: disponibilidade do dia",
    "Tipo B — Complete os trechos com `# TODO:`. Entrada: 24 h totais, 4 h paradas. Processamento: horas disponíveis e disponibilidade %. Saída: variáveis `horas_disponiveis` e `disponibilidade`.",
    `horas_totais = 24
horas_paradas = 4
# TODO: horas_disponiveis = horas_totais - horas_paradas
horas_disponiveis = 0
# TODO: disponibilidade = horas_disponiveis / horas_totais * 100
disponibilidade = 0
print(f"Disponiveis: {horas_disponiveis}h | Disponibilidade: {disponibilidade:.1f}%")
`, `horas_totais = 24
horas_paradas = 4
horas_disponiveis = horas_totais - horas_paradas
disponibilidade = horas_disponiveis / horas_totais * 100
print(f"Disponiveis: {horas_disponiveis}h | Disponibilidade: {disponibilidade:.1f}%")
`, `assert horas_disponiveis == 20, "24 - 4 = 20"
assert abs(disponibilidade - 83.3333) < 0.01, f"Disponibilidade esperada ~83.33, veio {disponibilidade}"`,
    "Disponível = total menos paradas.",
    "Percentual = parte / total * 100.",
    "20/24*100 = 83,33%. E-P-S claro: entradas dadas, processamento aritmético, saída em variável e print."),
  ex("m0-b2", "m0", "B", "Completar: custo total da OS",
    "Tipo B — Complete o TODO. Uma OS custou R$ 150 de peça e R$ 200 de mão de obra. Crie `total` com a soma e imprima a mensagem já pronta.",
    `peca = 150
mao_de_obra = 200
# TODO: total = peca + mao_de_obra
total = 0
print(f"Custo total da OS: R$ {total}")
`, `peca = 150
mao_de_obra = 200
total = peca + mao_de_obra
print(f"Custo total da OS: R$ {total}")
`, `assert total == 350, f"total esperado 350, veio {total}"`,
    "Somar as duas entradas.",
    "total recebe peca + mao_de_obra.",
    "150 + 200 = 350."),
  ex("m0-c1", "m0", "C", "Debug: subtração invertida",
    "Tipo C — Há um bug de bancada: as horas disponíveis saem negativas. Conserte a subtração (dica: total é maior que paradas) e valide. Esperado: `horas_disponiveis == 20`.",
    `horas_totais = 24
horas_paradas = 4
# BUG: ordem invertida
horas_disponiveis = horas_paradas - horas_totais
print(horas_disponiveis)
`, `horas_totais = 24
horas_paradas = 4
horas_disponiveis = horas_totais - horas_paradas
print(horas_disponiveis)
`, `assert horas_disponiveis == 20, f"esperado 20, veio {horas_disponiveis} (subtracao invertida?)"`,
    "Quem é maior: total (24) ou paradas (4)?",
    "Disponível = total - paradas, não o contrário.",
    "24 - 4 = 20. Ordem em subtração importa (diferente da soma)."),
  ex("m0-c2", "m0", "C", "Debug: texto somado com número",
    "Tipo C — O código quebra com TypeError: texto tentou somar número. A entrada vem como texto '720' (como num formulário). Corrija convertendo para número. Esperado: `horas == 720` (int).",
    `# Entrada de formulario sempre chega como texto!
horas_texto = "720"
# BUG: texto + numero quebra
horas = horas_texto + 0
print(horas)
`, `horas_texto = "720"
horas = int(horas_texto) + 0
print(horas)
`, `assert horas == 720 and isinstance(horas, int), "converta o texto com int()"`,
    "O erro diz que str não soma int. Converta antes.",
    "horas = int(horas_texto)",
    "int('720') = 720. Dado de formulário é texto até você converter."),
  ex("m0-d1", "m0", "D", "Do zero (E-P-S): MTBF simples",
    "Tipo D — Desafio do zero, em E-P-S.\nENTRADA: equipamento 'Monitor multiparametrico', 720 horas de operação, 3 falhas.\nPROCESSAMENTO: crie `mtbf = horas_operacao / falhas`.\nSAÍDA: imprima f-string com equipamento e MTBF.\nUse exatamente os nomes: equipamento, horas_operacao, falhas, mtbf.",
    `# Desafio do zero - E-P-S
# TODO Entrada:
# TODO Processamento: mtbf = horas_operacao / falhas
# TODO Saida: print(...)
`, `equipamento = "Monitor multiparametrico"
horas_operacao = 720
falhas = 3
mtbf = horas_operacao / falhas
print(f"{equipamento}: MTBF = {mtbf:.0f}h")
`, `assert equipamento == "Monitor multiparametrico"
assert mtbf == 240.0, f"720/3=240, veio {mtbf}"`,
    "Lógica (Dica 1): anote as 3 entradas, divida horas por falhas.",
    "Estrutura Python (Dica 2): mtbf = horas_operacao / falhas; print(f'{equipamento}: MTBF = {mtbf:.0f}h')",
    "720/3 = 240 h de MTBF. Primeiro KPI real do curso."),
  ex("m0-d2", "m0", "D", "Do zero (E-P-S): potência elétrica",
    "Tipo D — Desafio do zero, em E-P-S.\nENTRADA: tensao = 220, corrente = 2.\nPROCESSAMENTO: potencia = tensao * corrente.\nSAÍDA: imprima a potência.\nNomes obrigatórios: tensao, corrente, potencia.",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `tensao = 220
corrente = 2
potencia = tensao * corrente
print(f"Potencia: {potencia} W")
`, `assert potencia == 440, f"220*2=440, veio {potencia}"`,
    "Lógica: potência = tensão vezes corrente (lei de Ohm simplificada).",
    "Estrutura Python: potencia = tensao * corrente; print(f'Potencia: {potencia} W')",
    "220 V × 2 A = 440 W."),

  // ---------- M1 ----------
  ex("m1-a1", "m1", "A", "Previsão: prioridade por pontuação",
    "Tipo A — Teste de mesa. Com pontuacao = 10, qual valor `prioridade` recebe ao fim do if/elif/else? Escolha a opção.",
    `pontuacao = 10
if pontuacao >= 9:
    prioridade = "urgente"
elif pontuacao >= 5:
    prioridade = "rotina"
else:
    prioridade = "baixa"
resposta = ""
`, `pontuacao = 10
if pontuacao >= 9:
    prioridade = "urgente"
elif pontuacao >= 5:
    prioridade = "rotina"
else:
    prioridade = "baixa"
resposta = "urgente"
`, `assert resposta == "urgente" and prioridade == "urgente"`,
    "10 é maior ou igual a 9? O primeiro if já responde.",
    "O if verdadeiroProfile executa e pula o resto da cadeia.",
    "10 >= 9 é True: prioridade = 'urgente'.", ["urgente", "rotina", "baixa"]),
  ex("m1-a2", "m1", "A", "Previsão: alarme de bateria (and)",
    "Tipo A — Teste de mesa. bateria = 15 e carregador = False. A condição usa `and`. O alarme dispara? Escolha 'True' ou 'False'.",
    `bateria = 15
carregador = False
alarme = bateria < 20 and not carregador
resposta = ""
`, `bateria = 15
carregador = False
alarme = bateria < 20 and not carregador
resposta = "True"
`, `assert resposta == "True" and alarme == True`,
    "15 < 20 é verdade; not False também. and exige as duas.",
    "True and True = True.",
    "Ambas verdadeiras → alarme True.", ["True", "False"]),
  ex("m1-b1", "m1", "B", "Completar: alarme de tensão",
    "Tipo B — Complete o TODO do if. Entrada: tensao = 250. Se tensao > 240 ou tensao < 100, `alarme = 'fora da faixa'`; senão `alarme = 'normal'`.",
    `tensao = 250
alarme = ""
# TODO: escreva o if/else
if False:
    pass
print(alarme)
`, `tensao = 250
if tensao > 240 or tensao < 100:
    alarme = "fora da faixa"
else:
    alarme = "normal"
print(alarme)
`, `assert alarme == "fora da faixa", f"250 esta fora da faixa, veio {alarme}"`,
    "Use `or`: basta um limite estourar.",
    "if tensao > 240 or tensao < 100: ... else: ...",
    "250 > 240 → 'fora da faixa'. O 'or' cobre os dois limites de uma vez."),
  ex("m1-b2", "m1", "B", "Completar: classe de risco ANVISA",
    "Tipo B — Complete a cadeia elif. Entrada: classe = 2. classe 1 → rotulo 'I'; classe 2 → 'II'; caso contrário 'III'. Substitua os TODO mantendo a estrutura.",
    `classe = 2
rotulo = ""
if classe == 1:
    rotulo = "I"
elif classe == 2:
    # TODO
    rotulo = ""
else:
    rotulo = "III"
print(rotulo)
`, `classe = 2
rotulo = ""
if classe == 1:
    rotulo = "I"
elif classe == 2:
    rotulo = "II"
else:
    rotulo = "III"
print(rotulo)
`, `assert rotulo == "II", f"classe 2 = rotulo II, veio {rotulo}"`,
    "O ramo do elif classe == 2 ainda está vazio.",
    "No elif, atribua rotulo = 'II'.",
    "Classe 2 cai no segundo ramo: 'II'."),
  ex("m1-c1", "m1", "C", "Debug: elif inalcançável",
    "Tipo C — Bug clássico: com pontuacao = 10, a prioridade sai 'rotina' em vez de 'urgente'. A ordem dos elif está errada: quem testa ≥ 5 antes engole o ≥ 9. Reordene e valide.",
    `pontuacao = 10
if pontuacao >= 5:
    prioridade = "rotina"
elif pontuacao >= 9:
    prioridade = "urgente"
else:
    prioridade = "baixa"
print(prioridade)
`, `pontuacao = 10
if pontuacao >= 9:
    prioridade = "urgente"
elif pontuacao >= 5:
    prioridade = "rotina"
else:
    prioridade = "baixa"
print(prioridade)
`, `assert prioridade == "urgente", f"10 deveria ser urgente, veio {prioridade} (ordem dos elif?)"`,
    "Se o primeiro teste já pega 10, o segundo nunca roda.",
    "Teste primeiro o limiar maior (>= 9), depois o menor (>= 5).",
    "Cadeia elif é avaliada de cima para baixo; ordem importa."),
  ex("m1-c2", "m1", "C", "Debug: and quando devia ser or",
    "Tipo C — Bug de alarme: bateria = 10 (crítica) mas carregador conectado; o alarme NÃO dispara, quando bateria crítica sozinha já deveria disparar. Troque o operador lógico. Esperado: alarme True.",
    `bateria = 10
carregador = True
# BUG: and exige os dois; bateria critica sozinha ja basta
alarme = bateria < 20 and not carregador
print(alarme)
`, `bateria = 10
carregador = True
alarme = bateria < 20 or not carregador
print(alarme)
`, `assert alarme == True, "bateria < 20 sozinha deve disparar (use or)"`,
    "and = os dois; or = qualquer um. Qual cobre este caso?",
    "alarme = bateria < 20 or not carregador",
    "True or False = True: bateria crítica dispara sozinha."),
  ex("m1-d1", "m1", "D", "Do zero (E-P-S): pronto para transporte",
    "Tipo D — E-P-S.\nENTRADA: bateria = 85, conectado = True.\nPROCESSAMENTO: status = 'pronto para transporte' se bateria >= 30 E conectado; senão 'nao pronto'.\nSAÍDA: imprima status.\nCrie as variáveis bateria, conectado, status.",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `bateria = 85
conectado = True
if bateria >= 30 and conectado:
    status = "pronto para transporte"
else:
    status = "nao pronto"
print(status)
`, `assert status == "pronto para transporte", f"veio {status}"`,
    "Lógica: as duas condições juntas liberam o transporte.",
    "Estrutura Python: if bateria >= 30 and conectado: status = ... else: status = 'nao pronto'",
    "85 >= 30 e conectado → pronto."),
  ex("m1-d2", "m1", "D", "Do zero (E-P-S): pagamento com teto",
    "Tipo D — E-P-S.\nENTRADA: salario_base = 4000, horas_extras = 20, valor_hora = 50.\nPROCESSAMENTO: se horas_extras > 40, pague só 40 (teto); total_pagar = salario_base + horas_pagas * valor_hora.\nSAÍDA: imprima total_pagar.",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `salario_base = 4000
horas_extras = 20
valor_hora = 50
if horas_extras > 40:
    horas_pagas = 40
else:
    horas_pagas = horas_extras
total_pagar = salario_base + horas_pagas * valor_hora
print(f"Total a pagar: R$ {total_pagar}")
`, `assert total_pagar == 5000, f"4000 + 20*50 = 5000, veio {total_pagar}"`,
    "Lógica: 20 <= 40, então paga todas; some ao salário.",
    "Estrutura Python: if/else para o teto + total_pagar = salario_base + horas_pagas * valor_hora",
    "4000 + 1000 = 5000."),

  // ---------- M2 ----------
  ex("m2-a1", "m2", "A", "Previsão: soma do range",
    "Tipo A — Teste de mesa. `for i in range(3)` soma i a cada volta. Qual o valor final de `soma`? Escolha a opção.",
    `soma = 0
for i in range(3):
    soma += i
resposta = ""
`, `soma = 0
for i in range(3):
    soma += i
resposta = "3"
`, `assert resposta == "3" and soma == 3`,
    "range(3) produz 0, 1, 2 (para antes do 3).",
    "0 + 0 + 1 + 2 = 3.",
    "range começa no 0 e exclui o fim.", ["3", "6", "0"]),
  ex("m2-a2", "m2", "A", "Previsão: contagem do while",
    "Tipo A — Teste de mesa. O while incrementa `contador` até 3. Quantas voltas ele dá? Escolha a opção (valor final de contador).",
    `contador = 0
voltas = 0
while contador < 3:
    contador += 1
    voltas += 1
resposta = ""
`, `contador = 0
voltas = 0
while contador < 3:
    contador += 1
    voltas += 1
resposta = "3"
`, `assert resposta == "3" and voltas == 3`,
    "Simule volta a volta: contador vai 0→1→2→3.",
    "Quando contador chega a 3, a condição é falsa e sai: 3 voltas.",
    "3 voltas, contador final 3.", ["3", "2", "4"]),
  ex("m2-b1", "m2", "B", "Completar: total do ciclo de autoclave",
    "Tipo B — Complete o TODO. Some os tempos dos ciclos [30, 45, 30] num acumulador `total` com um for. Esperado: total = 105.",
    `tempos = [30, 45, 30]
total = 0
# TODO: for tempo in tempos: total += tempo
print(f"Tempo total: {total} min")
`, `tempos = [30, 45, 30]
total = 0
for tempo in tempos:
    total += tempo
print(f"Tempo total: {total} min")
`, `assert total == 105, f"30+45+30=105, veio {total}"`,
    "Acumulador começa em 0 e recebe += a cada item.",
    "for tempo in tempos:\\n    total += tempo (indentado!)",
    "30+45+30 = 105 minutos."),
  ex("m2-b2", "m2", "B", "Completar: sensores críticos",
    "Tipo B — Complete o TODO do for/if. Conte quantas leituras passam de 39.0 em [36.5, 39.5, 37.0, 40.1]. Variável: `criticas`. Esperado: 2.",
    `leituras = [36.5, 39.5, 37.0, 40.1]
criticas = 0
# TODO: for leitura in leituras: if leitura > 39.0: criticas += 1
print(f"Leituras criticas: {criticas}")
`, `leituras = [36.5, 39.5, 37.0, 40.1]
criticas = 0
for leitura in leituras:
    if leitura > 39.0:
        criticas += 1
print(f"Leituras criticas: {criticas}")
`, `assert criticas == 2, f"39.5 e 40.1 passem de 39: esperado 2, veio {criticas}"`,
    "Contador sobe só quando a leitura passa do limite.",
    "for + if indentado, criticas += 1 dentro do if.",
    "Duas leituras acima de 39.0."),
  ex("m2-c1", "m2", "C", "Debug: loop infinito do while",
    "Tipo C — PERIGO DE BANCADA: este código é um loop infinito (o contador nunca muda e o while nuca acaba). Se você validar sem corrigir, o laboratório interrompe em 5 s com aviso. Corrija incrementando o contador dentro do laço. Esperado: contador final 3 e sequencia [1, 2, 3].",
    `contador = 0
sequencia = []
while contador < 3:
    contador += 0  # BUG: nunca avanca!
    sequencia.append(contador)
print(sequencia)
`, `contador = 0
sequencia = []
while contador < 3:
    contador += 1
    sequencia.append(contador)
print(sequencia)
`, `assert sequencia == [1, 2, 3] and contador == 3`,
    "Dentro do while, quem muda a condição de saída?",
    "Troque += 0 por += 1.",
    "Sem avanço, a condição nunca fica falsa: loop infinito clássico."),
  ex("m2-c2", "m2", "C", "Debug: break em vez de continue",
    "Tipo C — Leituras inválidas (-1 = sensor desconectado) devem ser PULADAS, mas o `break` encerra tudo e perde o restante. Troque para continue. Esperado: soma_validas = 73.5, quantidade = 2.",
    `leituras = [36.5, -1, 37.0]
soma_validas = 0
quantidade = 0
for leitura in leituras:
    if leitura < 0:
        break  # BUG: manda parar tudo
    soma_validas += leitura
    quantidade += 1
print(soma_validas, quantidade)
`, `leituras = [36.5, -1, 37.0]
soma_validas = 0
quantidade = 0
for leitura in leituras:
    if leitura < 0:
        continue
    soma_validas += leitura
    quantidade += 1
print(soma_validas, quantidade)
`, `assert soma_validas == 73.5 and quantidade == 2, f"esperado 73.5/2, veio {soma_validas}/{quantidade}"`,
    "break encerra o for inteiro; continue só pula este item.",
    "Troque break por continue no if leitura < 0.",
    "Pulando o -1: 36.5 + 37.0 = 73.5 de 2 leituras."),
  ex("m2-d1", "m2", "D", "Do zero (E-P-S): contagem regressiva",
    "Tipo D — E-P-S.\nENTRADA: contador = 5.\nPROCESSAMENTO: while contador > 0: acrescente contador à lista `sequencia` e decrement de 1.\nSAÍDA: imprima sequencia. Esperado: [5, 4, 3, 2, 1].",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `contador = 5
sequencia = []
while contador > 0:
    sequencia.append(contador)
    contador -= 1
print(sequencia)
`, `assert sequencia == [5, 4, 3, 2, 1], f"veio {sequencia}"`,
    "Lógica: enquanto maior que zero, guarda e diminui.",
    "Estrutura Python: while contador > 0: sequencia.append(contador); contador -= 1",
    "Contagem regressiva 5→1 sem incluir o 0."),
  ex("m2-d2", "m2", "D", "Do zero (E-P-S): média de sensores",
    "Tipo D — E-P-S.\nENTRADA: temperaturas = [36.0, 37.0, 38.0].\nPROCESSAMENTO: acumule `total` e conte `quantidade` com for; media = total / quantidade.\nSAÍDA: imprima media. Esperado: 37.0.",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `temperaturas = [36.0, 37.0, 38.0]
total = 0
quantidade = 0
for temp in temperaturas:
    total += temp
    quantidade += 1
media = total / quantidade
print(f"Media: {media}")
`, `assert media == 37.0, f"media esperada 37.0, veio {media}"`,
    "Lógica: some tudo, conte quantos, divida no fim.",
    "Estrutura Python: for com dois acumuladores + media = total / quantidade",
    "(36+37+38)/3 = 37."),

  // ---------- M3 ----------
  ex("m3-a1", "m3", "A", "Previsão: strip + upper",
    "Tipo A — Teste de mesa. tag vem com espaços e minúsculas. Qual o valor de `limpa`? Escolha a opção.",
    `tag = "  eq-001  "
limpa = tag.strip().upper()
resposta = ""
`, `tag = "  eq-001  "
limpa = tag.strip().upper()
resposta = "EQ-001"
`, `assert resposta == "EQ-001" and limpa == "EQ-001"`,
    "strip tira espaços das bordas; upper deixa maiúsculas.",
    "Resultado: 'EQ-001', sem espaços.",
    "Limpeza padrão de etiqueta: strip + upper.", ["EQ-001", "eq-001", "  eq-001  "]),
  ex("m3-a2", "m3", "A", "Previsão: slicing do prefixo",
    "Tipo A — Teste de mesa. codigo = 'OS-2024-001'. O que `codigo[:2]` entrega? Escolha a opção.",
    `codigo = "OS-2024-001"
prefixo = codigo[:2]
resposta = ""
`, `codigo = "OS-2024-001"
prefixo = codigo[:2]
resposta = "OS"
`, `assert resposta == "OS" and prefixo == "OS"`,
    "[:2] pega do início até antes da posição 2 (2 caracteres).",
    "Os dois primeiros: 'O' e 'S'.",
    "Slicing [:2] = prefixo de 2 letras.", ["OS", "OS-", "S-2024-001"]),
  ex("m3-b1", "m3", "B", "Completar: limpar número de série",
    "Tipo B — Complete o TODO. serie = '  abc123 ' deve virar `serie_limpa` = 'ABC123' com strip + upper encadeados.",
    `serie = "  abc123 "
# TODO: serie_limpa = serie.strip().upper()
serie_limpa = ""
print(serie_limpa)
`, `serie = "  abc123 "
serie_limpa = serie.strip().upper()
print(serie_limpa)
`, `assert serie_limpa == "ABC123", f"veio '{serie_limpa}'"`,
    "Dois métodos encadeados na mesma linha.",
    "serie_limpa = serie.strip().upper()",
    "'ABC123' limpo e padronizado."),
  ex("m3-b2", "m3", "B", "Completar: mensagem com f-string",
    "Tipo B — Complete o TODO da f-string. Esperado: mensagem = 'Ventilador 3 - UTI'. (sem acento, como no enunciado).",
    `equipamento = "Ventilador 3"
setor = "UTI"
# TODO: mensagem = f"{equipamento} - {setor}"
mensagem = ""
print(mensagem)
`, `equipamento = "Ventilador 3"
setor = "UTI"
mensagem = f"{equipamento} - {setor}"
print(mensagem)
`, `assert mensagem == "Ventilador 3 - UTI", f"veio '{mensagem}'"`,
    "f-string injeta {variavel} no texto.",
    'mensagem = f"{equipamento} - {setor}"',
    "Texto montado com os valores das variáveis."),
  ex("m3-c1", "m3", "C", "Debug: separador errado no split",
    "Tipo C — Bug: os dados usam ';' como separador, mas o código separa por ',' e gera uma lista só. Corrija o separador. Esperado: partes com 3 itens e partes[1] = 'UTI'.",
    `dados = "EQ-001;UTI;III"
# BUG: separador errado
partes = dados.split(",")
print(partes)
`, `dados = "EQ-001;UTI;III"
partes = dados.split(";")
print(partes)
`, `assert len(partes) == 3 and partes[1] == "UTI", f"veio {partes} (separador?)"`,
    "Olhe o dado: qual caractere separa os campos?",
    "dados.split(';') com ponto-e-vírgula.",
    "';' divide em ['EQ-001', 'UTI', 'III']."),
  ex("m3-c2", "m3", "C", "Debug: slicing invertido",
    "Tipo C — Bug: queríamos só o número '2024001' da série 'SN2024001', mas [:2] entrega 'SN'. Corrija o slicing. Esperado: numero = '2024001'.",
    `serie = "SN2024001"
# BUG: pega o prefixo em vez do numero
numero = serie[:2]
print(numero)
`, `serie = "SN2024001"
numero = serie[2:]
print(numero)
`, `assert numero == "2024001", f"veio '{numero}' (slicing invertido?)"`,
    "[:2] = início; [2:] = do 3º em diante.",
    "numero = serie[2:]",
    "Do índice 2 ao fim: só os dígitos."),
  ex("m3-d1", "m3", "D", "Do zero (E-P-S): validar tag patrimonial",
    "Tipo D — E-P-S.\nENTRADA: tag = ' eq-2024-001 ' (com espaços e minúsculas).\nPROCESSAMENTO: tag_limpa = strip+upper; prefixo = tag_limpa[:2]; numero = tag_limpa[3:]; valida = (prefixo == 'EQ' and numero.replace('-', '').isdigit()).\nSAÍDA: imprima valida.",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `tag = " eq-2024-001 "
tag_limpa = tag.strip().upper()
prefixo = tag_limpa[:2]
numero = tag_limpa[3:]
valida = prefixo == "EQ" and numero.replace("-", "").isdigit()
print(f"Tag valida: {valida}")
`, `assert tag_limpa == "EQ-2024-001" and prefixo == "EQ" and numero.startswith("2024"), f"veio {tag_limpa}/{prefixo}/{numero}"
assert valida == True`,
    "Lógica: limpa, corta prefixo e número, confere os dois (o hífen do número não é dígito).",
    "Estrutura Python: strip().upper(), [:2], [3:], numero.replace('-', '').isdigit()",
    "'EQ-2024-001' limpa; prefixo EQ e número '2024-001' só com dígitos/hífen → valida True."),
  ex("m3-d2", "m3", "D", "Do zero (E-P-S): interpretar código de OS",
    "Tipo D — E-P-S.\nENTRADA: codigo_os = 'os_1042_uti'.\nPROCESSAMENTO: partes = codigo_os.split('_'); numero_os = partes[1]; setor = partes[2].upper().\nSAÍDA: imprima os três. Esperado: numero_os = '1042', setor = 'UTI'.",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `codigo_os = "os_1042_uti"
partes = codigo_os.split("_")
numero_os = partes[1]
setor = partes[2].upper()
print(f"OS {numero_os} - {setor}")
`, `assert numero_os == "1042" and setor == "UTI", f"veio {numero_os}/{setor}"`,
    "Lógica: quebre pelo '_' e pegue cada pedaço pelo índice.",
    "Estrutura Python: split('_'), partes[1], partes[2].upper()",
    "'1042' e 'UTI' extraídos do código."),
];
