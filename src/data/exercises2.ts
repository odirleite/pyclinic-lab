import type { Exercise, ExerciseType } from "../types";

const XP: Record<ExerciseType, number> = { A: 10, B: 15, C: 20, D: 25 };

function ex(
  id: string, moduleId: string, type: ExerciseType, title: string, prompt: string,
  starterCode: string, solutionCode: string, testCode: string,
  hint1: string, hint2: string, explanation: string, options?: string[],
): Exercise {
  return { id, moduleId, type, title, prompt, starterCode, solutionCode, testCode, hints: [hint1, hint2], explanation, options, xp: XP[type] };
}

export const EXERCISES_2: Exercise[] = [
  // ---------- M4 ----------
  ex("m4-a1", "m4", "A", "Previsão: último da lista",
    "Tipo A — Teste de mesa. Após o append, qual é o último elemento da lista? Escolha a opção.",
    `setores = ["UTI", "Centro Cirurgico"]
setores.append("Emergencia")
resposta = ""
`, `setores = ["UTI", "Centro Cirurgico"]
setores.append("Emergencia")
resposta = "Emergencia"
`, `assert resposta == "Emergencia" and setores[-1] == "Emergencia"`,
    "append coloca no fim; [-1] é o último.",
    "O novo item do fim é 'Emergencia'.",
    "append anexa ao final da lista.", ["Emergencia", "UTI", "Centro Cirurgico"]),
  ex("m4-a2", "m4", "A", "Previsão: valor do dicionário",
    "Tipo A — Teste de mesa. Qual o valor de equip['setor']? Escolha a opção.",
    `equip = {"tag": "EQ-001", "setor": "UTI"}
resposta = ""
`, `equip = {"tag": "EQ-001", "setor": "UTI"}
resposta = "UTI"
`, `assert resposta == "UTI" and equip["setor"] == "UTI"`,
    "Acessar dicionário é lista[chave].",
    "A chave 'setor' guarda 'UTI'.",
    "equip['setor'] = 'UTI'.", ["UTI", "EQ-001", "tag"]),
  ex("m4-b1", "m4", "B", "Completar: filtrar OS abertas",
    "Tipo B — Complete a list comprehension. Filtre só as OS com status 'aberta' e guarde os ids em `abertas`. Esperado: [1, 3].",
    `ordens = [
    {"id": 1, "status": "aberta"},
    {"id": 2, "status": "fechada"},
    {"id": 3, "status": "aberta"},
]
# TODO: abertas = [o["id"] for o in ordens if o["status"] == "aberta"]
abertas = []
print(abertas)
`, `ordens = [
    {"id": 1, "status": "aberta"},
    {"id": 2, "status": "fechada"},
    {"id": 3, "status": "aberta"},
]
abertas = [o["id"] for o in ordens if o["status"] == "aberta"]
print(abertas)
`, `assert abertas == [1, 3], f"esperado [1, 3], veio {abertas}"`,
    "Comprehension: [o que guardar for onde if condicao].",
    '[o["id"] for o in ordens if o["status"] == "aberta"] (cuidado com aspas dentro de aspas: use aspas simples por dentro se der erro de sintaxe)',
    "Só ids 1 e 3 estão abertas."),
  ex("m4-b2", "m4", "B", "Completar: setores únicos com set",
    "Tipo B — Complete o TODO. Transforme a lista com repetições em `setores_unicos` (conjunto). Esperado: {'UTI', 'Emergencia'} (2 itens, sem repetir).",
    `setores = ["UTI", "Emergencia", "UTI", "UTI", "Emergencia"]
# TODO: setores_unicos = set(setores)
setores_unicos = set()
print(setores_unicos)
`, `setores = ["UTI", "Emergencia", "UTI", "UTI", "Emergencia"]
setores_unicos = set(setores)
print(setores_unicos)
`, `assert setores_unicos == {"UTI", "Emergencia"} and len(setores_unicos) == 2`,
    "set() elimina duplicatas automaticamente.",
    "setores_unicos = set(setores)",
    "Conjunto com cada setor uma única vez."),
  ex("m4-c1", "m4", "C", "Debug: KeyError da chave errada",
    "Tipo C — O código quebra com KeyError: a chave no dicionário é 'unidade', mas o código pede 'setor'. Corrija para a chave que existe. Esperado: setor_equip = 'UTI'.",
    `equip = {"tag": "EQ-001", "unidade": "UTI"}
# BUG: chave inexistente
setor_equip = equip["setor"]
print(setor_equip)
`, `equip = {"tag": "EQ-001", "unidade": "UTI"}
setor_equip = equip["unidade"]
print(setor_equip)
`, `assert setor_equip == "UTI"`,
    "KeyError mostra a chave pedida: 'setor'. Ela existe no dict?",
    "Use equip['unidade'] (a chave real).",
    "Chave certa retorna 'UTI' sem erro."),
  ex("m4-c2", "m4", "C", "Debug: append em tupla",
    "Tipo C — Bug: tupla (...) não tem append (AttributeError). Converta para lista antes de adicionar. Esperado: lista com 3 setores incluindo 'Emergencia'.",
    `setores = ("UTI", "Centro Cirurgico")
# BUG: tupla nao tem append
setores.append("Emergencia")
print(setores)
`, `setores = ("UTI", "Centro Cirurgico")
setores = list(setores)
setores.append("Emergencia")
print(setores)
`, `assert isinstance(setores, list) and len(setores) == 3 and setores[-1] == "Emergencia"`,
    "Tupla é imutável; lista aceita append.",
    "setores = list(setores) e então append.",
    "list(tupla) habilita o append."),
  ex("m4-d1", "m4", "D", "Do zero (E-P-S): ficha aninhada",
    "Tipo D — E-P-S.\nENTRADA: ficha = {'equipamento': 'Monitor', 'manutencoes': ['2024-01', '2024-06']}.\nPROCESSAMENTO: ultima = ficha['manutencoes'][-1]; total_manutencoes = len(ficha['manutencoes']).\nSAÍDA: imprima os dois. Esperado: ultima = '2024-06', total_manutencoes = 2.",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `ficha = {"equipamento": "Monitor", "manutencoes": ["2024-01", "2024-06"]}
ultima = ficha["manutencoes"][-1]
total_manutencoes = len(ficha["manutencoes"])
print(f"Ultima: {ultima} | Total: {total_manutencoes}")
`, `assert ultima == "2024-06" and total_manutencoes == 2`,
    "Lógica: dentro do dict há uma lista; acesse lista[-1] e len dela.",
    "Estrutura Python: ficha['manutencoes'][-1] e len(ficha['manutencoes'])",
    "Dicionário aninhado acessado em cadeia."),
  ex("m4-d2", "m4", "D", "Do zero (E-P-S): tags críticas da lista de tuplas",
    "Tipo D — E-P-S.\nENTRADA: dados = [('EQ-1', 900), ('EQ-2', 100), ('EQ-3', 800)] onde o 2º é horas até a falha.\nPROCESSAMENTO: tags_criticas = [tag for tag, horas in dados if horas < 500].\nSAÍDA: imprima tags_criticas. Esperado: ['EQ-2'].",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `dados = [("EQ-1", 900), ("EQ-2", 100), ("EQ-3", 800)]
tags_criticas = [tag for tag, horas in dados if horas < 500]
print(tags_criticas)
`, `assert tags_criticas == ["EQ-2"], f"veio {tags_criticas}"`,
    "Lógica: desempacote cada tupla em tag/horas e filtre horas < 500.",
    "Estrutura Python: [tag for tag, horas in dados if horas < 500]",
    "Só EQ-2 (100 h) está abaixo de 500."),

  // ---------- M5 ----------
  ex("m5-a1", "m5", "A", "Previsão: retorno da função",
    "Tipo A — Teste de mesa. dobra(21) retorna 42. Qual o texto da previsão? Escolha a opção.",
    `def dobra(x):
    return x * 2

resposta = ""
`, `def dobra(x):
    return x * 2

resposta = "42"
`, `assert resposta == "42" and dobra(21) == 42`,
    "return devolve x*2 para quem chamou.",
    "dobra(21) = 21*2 = 42.",
    "42.", ["42", "21", "None"]),
  ex("m5-a2", "m5", "A", "Previsão: parâmetro padrão",
    "Tipo A — Teste de mesa. A função tem padrão setor='UTI' e é chamada sem argumento. Qual a resposta? Escolha.",
    `def mensagem(setor="UTI"):
    return f"Setor: {setor}"

resposta = ""
`, `def mensagem(setor="UTI"):
    return f"Setor: {setor}"

resposta = "Setor: UTI"
`, `assert resposta == "Setor: UTI" and mensagem() == "Setor: UTI"`,
    "Sem passar argumento, vale o padrão.",
    "mensagem() usa o padrão 'UTI'.",
    "Padrão assume quando nada é passado.", ["Setor: UTI", "Setor: ", "None"]),
  ex("m5-b1", "m5", "B", "Completar: função disponibilidade",
    "Tipo B — Complete o corpo da função. disponibilidade_percentual(horas_op, horas_parada) deve retornar (horas_op - horas_parada) / horas_op * 100. O teste chamará com (720, 24) esperando ~96.67.",
    `def disponibilidade_percentual(horas_op, horas_parada):
    # TODO: return (horas_op - horas_parada) / horas_op * 100
    return 0

valor = disponibilidade_percentual(720, 24)
print(f"{valor:.1f}%")
`, `def disponibilidade_percentual(horas_op, horas_parada):
    return (horas_op - horas_parada) / horas_op * 100

valor = disponibilidade_percentual(720, 24)
print(f"{valor:.1f}%")
`, `assert abs(disponibilidade_percentual(720, 24) - 96.667) < 0.01, "720h op, 24 paradas -> ~96.67%"`,
    "Disponível = op - parada; percentual sobre op.",
    "return (horas_op - horas_parada) / horas_op * 100",
    "(696/720)*100 = 96,67%."),
  ex("m5-b2", "m5", "B", "Completar: MTBF defensivo",
    "Tipo B — Complete a função com try/except OU if de guarda: se falhas == 0, retorne None (sem divisão por zero). O teste chamará mtbf(720, 3) = 240.0 e mtbf(720, 0) deve ser None.",
    `def mtbf(horas_operacao, falhas):
    # TODO: se falhas == 0 retorne None, senao horas/falhas
    return 0

print(mtbf(720, 3))
print(mtbf(720, 0))
`, `def mtbf(horas_operacao, falhas):
    if falhas == 0:
        return None
    return horas_operacao / falhas

print(mtbf(720, 3))
print(mtbf(720, 0))
`, `assert mtbf(720, 3) == 240.0
assert mtbf(720, 0) is None, "sem falhas deve retornar None, nao dar ZeroDivisionError"`,
    "Antes de dividir, pergunte: o divisor pode ser zero?",
    "if falhas == 0: return None",
    "Guarda evita ZeroDivisionError e deixa o chamador decidir."),
  ex("m5-c1", "m5", "C", "Debug: ZeroDivisionError no print",
    "Tipo C — Com falhas = 0 o código quebra (ZeroDivisionError) no print. Proteja com if/else: se falhas == 0, mtbf = None; senão calcule. Esperado: mtbf is None. (Não vale só trocar os números!)",
    `horas = 720
falhas = 0
# BUG: divisao por zero quando falhas == 0
mtbf = horas / falhas
print(mtbf)
`, `horas = 720
falhas = 0
if falhas == 0:
    mtbf = None
else:
    mtbf = horas / falhas
print(mtbf)
`, `assert mtbf is None, "proteja a divisao: falhas==0 -> None"`,
    "Dividir por zero só acontece quando falhas é 0.",
    "if falhas == 0: mtbf = None; else: mtbf = horas / falhas",
    "Sem falhas, MTBF é indefinido (None), não infinito."),
  ex("m5-c2", "m5", "C", "Debug: print em vez de return",
    "Tipo C — Bug silencioso: a função mostra o valor com print, mas retorna None — quem chama recebe None e o teste quebra. Troque print por return. Esperado: resultado == 240.0.",
    `def calcula_mtbf(horas, falhas):
    # BUG: print nao retorna nada
    print(horas / falhas)

resultado = calcula_mtbf(720, 3)
print(resultado)
`, `def calcula_mtbf(horas, falhas):
    return horas / falhas

resultado = calcula_mtbf(720, 3)
print(resultado)
`, `assert resultado == 240.0, f"esperado 240.0, veio {resultado} (None? faltou return)"`,
    "print MOSTRA; return DEVOLVE. Quem chamou precisa do valor.",
    "Troque por: return horas / falhas",
    "Com return, resultado = 240.0."),
  ex("m5-d1", "m5", "D", "Do zero (E-P-S): classificar bateria",
    "Tipo D — E-P-S.\nENTRADA: níveis de bateria.\nPROCESSAMENTO: crie def classificar_bateria(nivel): retorne 'critico' se nivel < 20; 'baixo' se nivel < 50; senão 'ok'.\nSAÍDA: teste chamará classificar_bateria(10)='critico', (30)='baixo', (90)='ok'.",
    `# Desafio do zero - E-P-S
# TODO def classificar_bateria(nivel): ...
`, `def classificar_bateria(nivel):
    if nivel < 20:
        return "critico"
    elif nivel < 50:
        return "baixo"
    else:
        return "ok"

print(classificar_bateria(10), classificar_bateria(30), classificar_bateria(90))
`, `assert classificar_bateria(10) == "critico"
assert classificar_bateria(30) == "baixo"
assert classificar_bateria(90) == "ok"`,
    "Lógica: três faixas, do pior caso ao melhor.",
    "Estrutura Python: if/elif/else com return em cada ramo.",
    "Função reutilizável classifica qualquer nível."),
  ex("m5-d2", "m5", "D", "Do zero (E-P-S): MTTR defensivo",
    "Tipo D — E-P-S.\nPROCESSAMENTO: crie def calcular_mttr(reparos): se lista vazia retorne None; senão some/len.\nSAÍDA: teste chamará calcular_mttr([2, 4, 6]) = 4.0 e calcular_mttr([]) is None.",
    `# Desafio do zero - E-P-S
# TODO def calcular_mttr(reparos): ...
`, `def calcular_mttr(reparos):
    if len(reparos) == 0:
        return None
    return sum(reparos) / len(reparos)

print(calcular_mttr([2, 4, 6]))
print(calcular_mttr([]))
`, `assert calcular_mttr([2, 4, 6]) == 4.0
assert calcular_mttr([]) is None, "lista vazia -> None (sem ZeroDivisionError)"`,
    "Lógica: média só existe se houver reparos.",
    "Estrutura Python: if len == 0: return None; return sum(reparos)/len(reparos)",
    "MTTR 4.0 h; vazio retorna None com segurança."),

  // ---------- M6 ----------
  ex("m6-a1", "m6", "A", "Previsão: atributo do objeto",
    "Tipo A — Teste de mesa. eq.nome guarda o nome passado no construtor. Qual a previsão? Escolha.",
    `class EquipamentoMedico:
    def __init__(self, tag, nome):
        self.tag = tag
        self.nome = nome

eq = EquipamentoMedico("EQ-001", "Monitor")
resposta = ""
`, `class EquipamentoMedico:
    def __init__(self, tag, nome):
        self.tag = tag
        self.nome = nome

eq = EquipamentoMedico("EQ-001", "Monitor")
resposta = "Monitor"
`, `assert resposta == "Monitor" and eq.nome == "Monitor"`,
    "self.nome = nome guarda o 2º argumento no objeto.",
    "eq.nome é 'Monitor'.",
    "Atributo acessado com ponto: objeto.nome.", ["Monitor", "EQ-001", "tag"]),
  ex("m6-a2", "m6", "A", "Previsão: método resumo",
    "Tipo A — Teste de mesa. O método resumo() monta a string. Qual a previsão para eq.resumo()? Escolha.",
    `class EquipamentoMedico:
    def __init__(self, tag, nome, setor):
        self.tag = tag
        self.nome = nome
        self.setor = setor
    def resumo(self):
        return f"{self.tag} - {self.nome} ({self.setor})"

eq = EquipamentoMedico("EQ-001", "Monitor", "UTI")
resposta = ""
`, `class EquipamentoMedico:
    def __init__(self, tag, nome, setor):
        self.tag = tag
        self.nome = nome
        self.setor = setor
    def resumo(self):
        return f"{self.tag} - {self.nome} ({self.setor})"

eq = EquipamentoMedico("EQ-001", "Monitor", "UTI")
resposta = "EQ-001 - Monitor (UTI)"
`, `assert resposta == "EQ-001 - Monitor (UTI)"`,
    "Simule a f-string com os atributos guardados.",
    "'EQ-001 - Monitor (UTI)'.",
    "Método lê self.atributo e formata.", ["EQ-001 - Monitor (UTI)", "Monitor", "EQ-001"]),
  ex("m6-b1", "m6", "B", "Completar: construtor da OS",
    "Tipo B — Complete o __init__ TODO guardando numero e status no objeto, e crie o método esta_aberta() retornando self.status == 'aberta'. O teste instancia e chama os dois.",
    `class OrdemServico:
    def __init__(self, numero, status):
        # TODO: self.numero = numero; self.status = status
        pass
    def esta_aberta(self):
        # TODO: return self.status == "aberta"
        return False

os1 = OrdemServico(1042, "aberta")
print(os1.numero, os1.esta_aberta())
`, `class OrdemServico:
    def __init__(self, numero, status):
        self.numero = numero
        self.status = status
    def esta_aberta(self):
        return self.status == "aberta"

os1 = OrdemServico(1042, "aberta")
print(os1.numero, os1.esta_aberta())
`, `assert os1.numero == 1042 and os1.status == "aberta"
assert os1.esta_aberta() == True`,
    "Construtor guarda com self.nome = parametro.",
    "self.numero = numero; self.status = status; return self.status == 'aberta'",
    "Objeto nasce com estado e responde se está aberta."),
  ex("m6-b2", "m6", "B", "Completar: herança do ventilador",
    "Tipo B — Complete a subclasse. VentiladorPulmonar deve chamar super().__init__(tag, nome, setor) e guardar `modo`. O teste instancia VentiladorPulmonar('EQ-9','Ventilador','UTI','PCV') e confere nome, setor e modo.",
    `class EquipamentoMedico:
    def __init__(self, tag, nome, setor):
        self.tag = tag
        self.nome = nome
        self.setor = setor

class VentiladorPulmonar(EquipamentoMedico):
    def __init__(self, tag, nome, setor, modo):
        # TODO: super().__init__(tag, nome, setor); self.modo = modo
        pass

vent = VentiladorPulmonar("EQ-9", "Ventilador", "UTI", "PCV")
print(vent.nome, vent.modo)
`, `class EquipamentoMedico:
    def __init__(self, tag, nome, setor):
        self.tag = tag
        self.nome = nome
        self.setor = setor

class VentiladorPulmonar(EquipamentoMedico):
    def __init__(self, tag, nome, setor, modo):
        super().__init__(tag, nome, setor)
        self.modo = modo

vent = VentiladorPulmonar("EQ-9", "Ventilador", "UTI", "PCV")
print(vent.nome, vent.modo)
`, `assert vent.nome == "Ventilador" and vent.setor == "UTI" and vent.modo == "PCV"`,
    "Herança: a subclasse reaproveita o __init__ da base.",
    "super().__init__(tag, nome, setor) e depois self.modo = modo.",
    "Base cuidada pelo super(); modo é do ventilador."),
  ex("m6-c1", "m6", "C", "Debug: atributo com maiúscula errada",
    "Tipo C — Bug: o construtor guarda self.Tag (maiúsculo) mas o código lê eq.tag → AttributeError. Padronize para minúsculo nos dois lados. Esperado: eq.tag = 'EQ-001'.",
    `class EquipamentoMedico:
    def __init__(self, tag, nome):
        self.Tag = tag  # BUG: maiusculo
        self.nome = nome

eq = EquipamentoMedico("EQ-001", "Monitor")
print(eq.tag)  # AttributeError aqui
`, `class EquipamentoMedico:
    def __init__(self, tag, nome):
        self.tag = tag
        self.nome = nome

eq = EquipamentoMedico("EQ-001", "Monitor")
print(eq.tag)
`, `assert eq.tag == "EQ-001", "Tag != tag: padronize a caixa"`,
    "Python diferencia maiúscula de minúscula em nomes.",
    "Troque self.Tag por self.tag.",
    "Mesmo nome dos dois lados: funciona."),
  ex("m6-c2", "m6", "C", "Debug: método sem self",
    "Tipo C — Bug: resumo() foi definido sem o parâmetro self; ao chamar, o Python não sabe de qual objeto está falando (erro). Adicione self à definição. Esperado: eq.resumo() = 'EQ-001 - Monitor (UTI)'.",
    `class EquipamentoMedico:
    def __init__(self, tag, nome, setor):
        self.tag = tag
        self.nome = nome
        self.setor = setor
    def resumo():  # BUG: falta self
        return f"{self.tag} - {self.nome} ({self.setor})"

eq = EquipamentoMedico("EQ-001", "Monitor", "UTI")
print(eq.resumo())
`, `class EquipamentoMedico:
    def __init__(self, tag, nome, setor):
        self.tag = tag
        self.nome = nome
        self.setor = setor
    def resumo(self):
        return f"{self.tag} - {self.nome} ({self.setor})"

eq = EquipamentoMedico("EQ-001", "Monitor", "UTI")
print(eq.resumo())
`, `assert eq.resumo() == "EQ-001 - Monitor (UTI)"`,
    "Todo método precisa receber o próprio objeto.",
    "def resumo(self): com self entre parênteses.",
    "self liga o método à instância."),
  ex("m6-d1", "m6", "D", "Do zero (E-P-S): classe EquipamentoMedico",
    "Tipo D — E-P-S.\nENTRADA: tag, nome, setor.\nPROCESSAMENTO: crie class EquipamentoMedico com __init__(self, tag, nome, setor) guardando os três, e método resumo(self) retornando f'{self.tag} - {self.nome} ({self.setor})'.\nSAÍDA: o teste instancia EquipamentoMedico('EQ-002', 'Bomba', 'UTI') e confere resumo().",
    `# Desafio do zero - E-P-S
# TODO class EquipamentoMedico: __init__ + resumo
`, `class EquipamentoMedico:
    def __init__(self, tag, nome, setor):
        self.tag = tag
        self.nome = nome
        self.setor = setor
    def resumo(self):
        return f"{self.tag} - {self.nome} ({self.setor})"

eq = EquipamentoMedico("EQ-002", "Bomba", "UTI")
print(eq.resumo())
`, `assert eq.resumo() == "EQ-002 - Bomba (UTI)", f"veio {eq.resumo()}"`,
    "Lógica: molde com 3 atributos e um método que os resume.",
    "Estrutura Python: class, __init__ com self.x = x, def resumo(self) com return f-string.",
    "Objeto completo e testável."),
  ex("m6-d2", "m6", "D", "Do zero (E-P-S): OS que fecha",
    "Tipo D — E-P-S.\nENTRADA: numero da OS.\nPROCESSAMENTO: crie class OrdemServico: __init__(self, numero) guarda numero e self.status = 'aberta'; método fechar(self) muda status para 'fechada'; método esta_aberta(self) retorna status == 'aberta'.\nSAÍDA: o teste cria os = OrdemServico(7), chama os.fechar() e confere status.",
    `# Desafio do zero - E-P-S
# TODO class OrdemServico com fechar() e esta_aberta()
`, `class OrdemServico:
    def __init__(self, numero):
        self.numero = numero
        self.status = "aberta"
    def fechar(self):
        self.status = "fechada"
    def esta_aberta(self):
        return self.status == "aberta"

os = OrdemServico(7)
print(os.status, os.esta_aberta())
os.fechar()
print(os.status, os.esta_aberta())
`, `assert os.numero == 7 and os.status == "fechada" and os.esta_aberta() == False`,
    "Lógica: nasce aberta; fechar() muda o estado.",
    "Estrutura Python: __init__ com status inicial, fechar atribui 'fechada', esta_aberta compara.",
    "Encapsulamento de estado: só os métodos mudam o status."),

  // ---------- M7 ----------
  ex("m7-a1", "m7", "A", "Previsão: MTBF do mês",
    "Tipo A — Teste de mesa. 720 horas operadas, 3 falhas. Qual o MTBF (str)? Escolha a opção.",
    `horas_operacao = 720
falhas = 3
mtbf = horas_operacao / falhas
resposta = ""
`, `horas_operacao = 720
falhas = 3
mtbf = horas_operacao / falhas
resposta = "240.0"
`, `assert resposta == "240.0" and mtbf == 240.0`,
    "Divisão de int por int em Python 3 dá float.",
    "720 / 3 = 240.0 (com .0).",
    "MTBF = 240.0 h.", ["240.0", "240", "3.0"]),
  ex("m7-a2", "m7", "A", "Previsão: disponibilidade inerente",
    "Tipo A — Teste de mesa. MTBF = 240, MTTR = 10. Disponibilidade = MTBF/(MTBF+MTTR)*100. Qual o valor (str)? Escolha.",
    `mtbf = 240
mttr = 10
disponibilidade = mtbf / (mtbf + mttr) * 100
resposta = ""
`, `mtbf = 240
mttr = 10
disponibilidade = mtbf / (mtbf + mttr) * 100
resposta = "96.0"
`, `assert resposta == "96.0" and disponibilidade == 96.0`,
    "240 / (240+10) = 240/250.",
    "0.96 * 100 = 96.0%.",
    "Disponibilidade 96%.", ["96.0", "4.0", "250.0"]),
  ex("m7-b1", "m7", "B", "Completar: MTTR do período",
    "Tipo B — Complete o TODO. Reparos = [2, 4, 6] horas. mttr = soma/len com guarda para lista vazia. Esperado: 4.0.",
    `reparos = [2, 4, 6]
# TODO: mttr = sum(reparos) / len(reparos) if reparos else None
mttr = 0
print(mttr)
`, `reparos = [2, 4, 6]
mttr = sum(reparos) / len(reparos) if reparos else None
print(mttr)
`, `assert mttr == 4.0, f"(2+4+6)/3=4.0, veio {mttr}"`,
    "Média = soma dividida pela quantidade.",
    "mttr = sum(reparos) / len(reparos) if reparos else None",
    "MTTR = 4.0 h; guarda cobre lista vazia."),
  ex("m7-b2", "m7", "B", "Completar: contar OS por setor",
    "Tipo B — Complete o TODO do laço. Monte o dicionário `por_setor` contando OS de cada setor em ['UTI','UTI','Emergencia']. Esperado: {'UTI': 2, 'Emergencia': 1}.",
    `setores_os = ["UTI", "UTI", "Emergencia"]
por_setor = {}
# TODO: for s in setores_os: por_setor[s] = por_setor.get(s, 0) + 1
print(por_setor)
`, `setores_os = ["UTI", "UTI", "Emergencia"]
por_setor = {}
for s in setores_os:
    por_setor[s] = por_setor.get(s, 0) + 1
print(por_setor)
`, `assert por_setor == {"UTI": 2, "Emergencia": 1}, f"veio {por_setor}"`,
    ".get(chave, 0) evita KeyError na primeira vez.",
    "for s in setores_os:\\n    por_setor[s] = por_setor.get(s, 0) + 1",
    "Contador por setor montado sem KeyError."),
  ex("m7-c1", "m7", "C", "Debug: fórmula invertida",
    "Tipo C — Bug de KPI: a disponibilidade sai 4% (absurdo) porque a fórmula está invertida. Corrija para MTBF/(MTBF+MTTR). Esperado: ~96.0.",
    `mtbf = 240
mttr = 10
# BUG: numerador invertido
disponibilidade = mttr / (mtbf + mttr) * 100
print(disponibilidade)
`, `mtbf = 240
mttr = 10
disponibilidade = mtbf / (mtbf + mttr) * 100
print(disponibilidade)
`, `assert abs(disponibilidade - 96.0) < 0.01, f"esperado 96.0, veio {disponibilidade} (inverteu MTBF/MTTR?)"`,
    "Disponibilidade alta pede MTBF grande no numerador.",
    "disponibilidade = mtbf / (mtbf + mttr) * 100",
    "240/250*100 = 96%."),
  ex("m7-c2", "m7", "C", "Debug: contar aberta como concluída",
    "Tipo C — Bug de relatório: o filtro conta OS 'aberta' como se já tivesse sido reparo concluído no MTTR. Corrija para contar só 'fechada'. Esperado: somente [4] → mttr = 4.0.",
    `ordens = [
    {"status": "aberta", "horas_reparo": 99},
    {"status": "fechada", "horas_reparo": 4},
]
# BUG: conta aberta no MTTR
concluidos = [o["horas_reparo"] for o in ordens if o["status"] == "aberta"]
mttr = sum(concluidos) / len(concluidos)
print(mttr)
`, `ordens = [
    {"status": "aberta", "horas_reparo": 99},
    {"status": "fechada", "horas_reparo": 4},
]
concluidos = [o["horas_reparo"] for o in ordens if o["status"] == "fechada"]
mttr = sum(concluidos) / len(concluidos)
print(mttr)
`, `assert mttr == 4.0, f"so a OS fechada (4h) conta: veio {mttr}"`,
    "MTTR usa reparos CONCLUÍDOS (fechados).",
    'if o["status"] == "fechada" na comprehension.',
    "Só a fechada de 4 h: MTTR 4.0."),
  ex("m7-d1", "m7", "D", "Do zero (E-P-S): relatório de KPIs",
    "Tipo D — E-P-S.\nENTRADA: horas_operacao_total = 1440; ordens = [{'tipo':'corretiva','status':'fechada','horas_reparo':6},{'tipo':'corretiva','status':'fechada','horas_reparo':9},{'tipo':'preventiva','status':'fechada','horas_reparo':2}].\nPROCESSAMENTO: corretivas = [o for o in ordens if o['tipo']=='corretiva' and o['status']=='fechada']; total_corretivas = len(corretivas); mtbf = horas_operacao_total/total_corretivas; mttr = média dos reparos das corretivas.\nSAÍDA: imprima as três. Esperado: total_corretivas=2, mtbf=720.0, mttr=7.5.",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `horas_operacao_total = 1440
ordens = [
    {"tipo": "corretiva", "status": "fechada", "horas_reparo": 6},
    {"tipo": "corretiva", "status": "fechada", "horas_reparo": 9},
    {"tipo": "preventiva", "status": "fechada", "horas_reparo": 2},
]
corretivas = [o for o in ordens if o["tipo"] == "corretiva" and o["status"] == "fechada"]
total_corretivas = len(corretivas)
mtbf = horas_operacao_total / total_corretivas
mttr = sum(o["horas_reparo"] for o in corretivas) / total_corretivas
print(f"Corretivas: {total_corretivas} | MTBF: {mtbf:.0f}h | MTTR: {mttr:.1f}h")
`, `assert total_corretivas == 2 and mtbf == 720.0 and mttr == 7.5, f"veio {total_corretivas}/{mtbf}/{mttr}"`,
    "Lógica: filtre só corretivas fechadas; preventiva não entra no MTBF.",
    "Estrutura Python: comprehension com and, len, soma/quantidade.",
    "2 corretivas: MTBF 720 h, MTTR 7.5 h."),
  ex("m7-d2", "m7", "D", "Do zero (E-P-S): setor mais crítico",
    "Tipo D — E-P-S.\nENTRADA: ordens = [{'setor':'UTI','status':'aberta'},{'setor':'UTI','status':'aberta'},{'setor':'Emergencia','status':'aberta'},{'setor':'UTI','status':'fechada'}].\nPROCESSAMENTO: conte só abertas por setor e ache o maior com max(por_setor, key=por_setor.get).\nSAÍDA: setor_com_mais_abertas e qtd. Esperado: 'UTI', 2.",
    `# Desafio do zero - E-P-S
# TODO Entrada / Processamento / Saida
`, `ordens = [
    {"setor": "UTI", "status": "aberta"},
    {"setor": "UTI", "status": "aberta"},
    {"setor": "Emergencia", "status": "aberta"},
    {"setor": "UTI", "status": "fechada"},
]
por_setor = {}
for o in ordens:
    if o["status"] == "aberta":
        por_setor[o["setor"]] = por_setor.get(o["setor"], 0) + 1
setor_com_mais_abertas = max(por_setor, key=por_setor.get)
qtd = por_setor[setor_com_mais_abertas]
print(f"{setor_com_mais_abertas}: {qtd} OS abertas")
`, `assert setor_com_mais_abertas == "UTI" and qtd == 2, f"veio {setor_com_mais_abertas}/{qtd}"`,
    "Lógica: conte abertas por setor e pegue a chave do maior valor.",
    "Estrutura Python: for + .get + max(d, key=d.get)",
    "UTI lidera com 2 OS abertas: prioridade de preventiva."),
];
