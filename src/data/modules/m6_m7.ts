import type { ModuleData } from '../../types';

export const MODULES_M6_M7: ModuleData[] = [
  {
    id: 'm6',
    code: 'M6',
    title: 'Programação Orientada a Objetos',
    subtitle: 'Classes EquipamentoMedico, OrdemServico, herança VentiladorPulmonar e estado',
    domainFocus: 'Modelagem OO de Ativos Hospitalares',
    estimatedMinutes: 55,
    theory: [
      {
        title: 'Classes, `__init__`, `self` e Métodos de Estado',
        content:
          'Uma Classe é a planta técnica de um ativo; cada Objeto é um equipamento real com patrimônio próprio. Em vez de alterar dicionários soltos em qualquer lugar do código, encapsulamos o estado (`status`, `calibrado`) dentro da classe e mudamos esse estado apenas por métodos validados (ex.: `concluir()`, `calibrar()`).',
        benchAnalogy:
          'A classe `EquipamentoMedico` é a ficha-padrão da Anvisa; `drager_01 = EquipamentoMedico("EC-UTI-001", "UTI")` é o ventilador físico instalado no leito 01.',
        codeExample: `class EquipamentoMedico:
    def __init__(self, tag, setor):
        self.tag = tag
        self.setor = setor
        self.calibrado = False

    def registrar_calibracao(self):
        self.calibrado = True`,
      },
      {
        title: 'Herança com `super()` (`VentiladorPulmonar`)',
        content:
          'Quando um tipo específico de equipamento possui atributos extras (como `modo_ventilatorio` ou `horas_turbina` no `VentiladorPulmonar`), usamos herança: `class VentiladorPulmonar(EquipamentoMedico):` e chamamos `super().__init__(...)` para reaproveitar os atributos da classe mãe sem duplicar código.',
        benchAnalogy:
          'Todo ventilador pulmonar É UM equipamento médico (tem tag, setor e calibração), mas adiciona parâmetros próprios de suporte à vida.',
        codeExample: `class VentiladorPulmonar(EquipamentoMedico):
    def __init__(self, tag, setor, horas_turbina=0):
        super().__init__(tag, setor)
        self.horas_turbina = horas_turbina`,
      },
    ],
    exercises: [
      {
        id: 'm6-e1',
        moduleId: 'm6',
        order: 1,
        type: 'A',
        title: 'Teste de Mesa: Instâncias Independentes e `self`',
        contextTag: 'Engenharia Clínica',
        xp: 55,
        prompt:
          'Observe duas instâncias diferentes de `EquipamentoMedico` e preveja o que será impresso.',
        starterCode: `class EquipamentoMedico:
    def __init__(self, tag, status="OPERACIONAL"):
        self.tag = tag
        self.status = status

    def bloquear(self):
        self.status = "MANUTENCAO"

eq1 = EquipamentoMedico("EC-01")
eq2 = EquipamentoMedico("EC-02")
eq1.bloquear()
print(eq1.status, eq2.status)`,
        predictionOptions: [
          'MANUTENCAO OPERACIONAL',
          'MANUTENCAO MANUTENCAO',
          'OPERACIONAL OPERACIONAL',
          'OPERACIONAL MANUTENCAO',
        ],
        expectedOutput: 'MANUTENCAO OPERACIONAL',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: '`eq1` e `eq2` são objetos independentes na memória.',
        hint2: 'Apenas `eq1.bloquear()` foi chamado; `eq2` mantém `"OPERACIONAL"`.',
        referenceSolution: `# Saída prevista: MANUTENCAO OPERACIONAL`,
      },
      {
        id: 'm6-e2',
        moduleId: 'm6',
        order: 2,
        type: 'A',
        title: 'Teste de Mesa: Herança com `super()`',
        contextTag: 'Engenharia Clínica',
        xp: 55,
        prompt:
          'Analise a subclasse `VentiladorPulmonar` herdando de `EquipamentoMedico` e preveja a saída.',
        starterCode: `class EquipamentoMedico:
    def __init__(self, tag):
        self.tag = tag

    def resumo(self):
        return f"Ativo {self.tag}"

class VentiladorPulmonar(EquipamentoMedico):
    def __init__(self, tag, modo):
        super().__init__(tag)
        self.modo = modo

v = VentiladorPulmonar("EC-UTI-01", "VCV")
print(f"{v.resumo()} ({v.modo})")`,
        predictionOptions: [
          'Ativo EC-UTI-01 (VCV)',
          'EC-UTI-01 (VCV)',
          'Ativo VCV (EC-UTI-01)',
          'Erro AttributeError',
        ],
        expectedOutput: 'Ativo EC-UTI-01 (VCV)',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: '`VentiladorPulmonar` herda o método `resumo()` de `EquipamentoMedico`.',
        hint2: '`v.resumo()` retorna `"Ativo EC-UTI-01"`.',
        referenceSolution: `# Saída prevista: Ativo EC-UTI-01 (VCV)`,
      },
      {
        id: 'm6-e3',
        moduleId: 'm6',
        order: 3,
        type: 'B',
        title: 'Lacunas: Classe `OrdemServico` com Fechamento',
        contextTag: 'Bancada & CMMS',
        xp: 65,
        prompt:
          'Complete o método `concluir(self, horas_reparo)` da classe `OrdemServico` para atualizar `self.status = "CONCLUIDA"` e `self.horas_reparo = horas_reparo`.',
        starterCode: `class OrdemServico:
    def __init__(self, codigo, tag):
        self.codigo = codigo
        self.tag = tag
        self.status = "ABERTA"
        self.horas_reparo = 0.0

    def concluir(self, horas_reparo):
        # TODO: atualize status para "CONCLUIDA" e salve horas_reparo se > 0
        pass

os1 = OrdemServico("OS-101", "EC-UTI-001")
os1.concluir(2.5)
print(os1.status, os1.horas_reparo)`,
        testCode: `assert os1.status == "CONCLUIDA", f"Esperado status 'CONCLUIDA', obtido '{os1.status}'."
assert abs(os1.horas_reparo - 2.5) < 1e-6, f"Esperado horas_reparo == 2.5, obtido {os1.horas_reparo}."`,
        hint1: 'Dentro do método `concluir`, acesse os atributos com `self.`.',
        hint2: 'Use `self.status = "CONCLUIDA"` e `self.horas_reparo = horas_reparo`.',
        referenceSolution: `class OrdemServico:
    def __init__(self, codigo, tag):
        self.codigo = codigo
        self.tag = tag
        self.status = "ABERTA"
        self.horas_reparo = 0.0

    def concluir(self, horas_reparo):
        self.status = "CONCLUIDA"
        self.horas_reparo = horas_reparo

os1 = OrdemServico("OS-101", "EC-UTI-001")
os1.concluir(2.5)
print(os1.status, os1.horas_reparo)`,
      },
      {
        id: 'm6-e4',
        moduleId: 'm6',
        order: 4,
        type: 'B',
        title: 'Lacunas: Herança em `VentiladorPulmonar`',
        contextTag: 'Engenharia Clínica',
        xp: 65,
        prompt:
          'Complete o `__init__` de `VentiladorPulmonar` chamando `super().__init__(tag, setor)` e implemente `precisa_revisao_turbina(self)` retornando `True` quando `self.horas_turbina >= 5000`.',
        starterCode: `class EquipamentoMedico:
    def __init__(self, tag, setor):
        self.tag = tag
        self.setor = setor

class VentiladorPulmonar(EquipamentoMedico):
    def __init__(self, tag, setor, horas_turbina):
        # TODO: chame super().__init__(tag, setor) e salve self.horas_turbina
        pass

    def precisa_revisao_turbina(self):
        # TODO: retorne True se horas_turbina >= 5000
        return False

vent = VentiladorPulmonar("EC-UTI-09", "UTI", 5200)
print(vent.tag, vent.precisa_revisao_turbina())`,
        testCode: `assert hasattr(vent, "tag") and vent.tag == "EC-UTI-09", "Chame super().__init__(tag, setor)."
assert hasattr(vent, "setor") and vent.setor == "UTI", "Chame super().__init__(tag, setor)."
assert vent.precisa_revisao_turbina() is True, "5200 horas deve exigir revisão (True)."
assert VentiladorPulmonar("V2", "CC", 3000).precisa_revisao_turbina() is False, "3000 horas não exige revisão."`,
        hint1: 'Use `super().__init__(tag, setor)` e `self.horas_turbina = horas_turbina`.',
        hint2: 'Em `precisa_revisao_turbina`, retorne `self.horas_turbina >= 5000`.',
        referenceSolution: `class EquipamentoMedico:
    def __init__(self, tag, setor):
        self.tag = tag
        self.setor = setor

class VentiladorPulmonar(EquipamentoMedico):
    def __init__(self, tag, setor, horas_turbina):
        super().__init__(tag, setor)
        self.horas_turbina = horas_turbina

    def precisa_revisao_turbina(self):
        return self.horas_turbina >= 5000

vent = VentiladorPulmonar("EC-UTI-09", "UTI", 5200)
print(vent.tag, vent.precisa_revisao_turbina())`,
      },
      {
        id: 'm6-e5',
        moduleId: 'm6',
        order: 5,
        type: 'C',
        title: 'Debug: Esqueceu `self` no Método da Classe',
        contextTag: 'Bancada & CMMS',
        xp: 75,
        prompt:
          'O método `calibrar()` falha com `TypeError` ao ser chamado e também altera uma variável local em vez do atributo da instância. Corrija!',
        starterCode: `class EquipamentoMedico:
    def __init__(self, tag):
        self.tag = tag
        self.calibrado = False

    def calibrar():
        calibrado = True

eq = EquipamentoMedico("EC-05")
eq.calibrar()
print(eq.calibrado)`,
        testCode: `assert eq.calibrado is True, "eq.calibrado deve se tornar True após eq.calibrar()."`,
        hint1: 'Todo método de instância precisa receber `self` como primeiro parâmetro.',
        hint2: 'Altere para `def calibrar(self):` e `self.calibrado = True`.',
        referenceSolution: `class EquipamentoMedico:
    def __init__(self, tag):
        self.tag = tag
        self.calibrado = False

    def calibrar(self):
        self.calibrado = True

eq = EquipamentoMedico("EC-05")
eq.calibrar()
print(eq.calibrado)`,
      },
      {
        id: 'm6-e6',
        moduleId: 'm6',
        order: 6,
        type: 'C',
        title: 'Debug: Encapsulamento Quebrado em Saque Bancário',
        contextTag: 'Sistemas Bancários',
        xp: 75,
        prompt:
          'O método `sacar` de `ContaClinica` permite que o saldo fique negativo por falta de validação interna. Corrija para que saques maiores que o saldo ou `<= 0` não alterem `self._saldo` e retornem `False`.',
        starterCode: `class ContaClinica:
    def __init__(self, titular, saldo_inicial=0.0):
        self.titular = titular
        self._saldo = saldo_inicial

    def sacar(self, valor):
        self._saldo -= valor
        return True

    def saldo(self):
        return self._saldo

conta = ContaClinica("Hospital Central", 500.0)
ok = conta.sacar(800.0)
print(ok, conta.saldo())`,
        testCode: `assert ok is False, "Saque acima do saldo deve retornar False."
assert conta.saldo() == 500.0, f"O saldo deveria continuar 500.0, mas foi {conta.saldo()}."
assert conta.sacar(200.0) is True and conta.saldo() == 300.0, "Saque válido de 200 deve deixar 300.0."`,
        hint1: 'Antes de subtrair `valor`, valide `if valor <= 0 or valor > self._saldo: return False`.',
        hint2: 'Só execute `self._saldo -= valor` após a validação.',
        referenceSolution: `class ContaClinica:
    def __init__(self, titular, saldo_inicial=0.0):
        self.titular = titular
        self._saldo = saldo_inicial

    def sacar(self, valor):
        if valor <= 0 or valor > self._saldo:
            return False
        self._saldo -= valor
        return True

    def saldo(self):
        return self._saldo

conta = ContaClinica("Hospital Central", 500.0)
ok = conta.sacar(800.0)
print(ok, conta.saldo())`,
      },
      {
        id: 'm6-e7',
        moduleId: 'm6',
        order: 7,
        type: 'D',
        title: 'Desafio E-P-S: Encapsulamento de Calibração em `EquipamentoMedico`',
        contextTag: 'Engenharia Clínica',
        xp: 100,
        prompt:
          'Implemente a classe `EquipamentoMedico(tag, erro_max_pct=2.0)` com atributo `_calibrado = False` e método `calibrar(erro_medido)` que só marca `_calibrado = True` (e retorna `True`) se `0 <= erro_medido <= self.erro_max_pct`; caso contrário mantém `False` e retorna `False`. Inclua `esta_calibrado(self)`.',
        eps: {
          entrada: 'Construtor `(self, tag, erro_max_pct=2.0)` e método `calibrar(self, erro_medido)`.',
          processamento: 'Valide se `0 <= erro_medido <= self.erro_max_pct` para atualizar `self._calibrado`.',
          saida: 'Retorne `True`/`False` em `calibrar` e o booleano em `esta_calibrado()`.',
        },
        starterCode: `# Implemente a classe EquipamentoMedico abaixo
`,
        testCode: `assert "EquipamentoMedico" in globals(), "Defina a classe EquipamentoMedico."
eq_ok = EquipamentoMedico("EC-10")
assert eq_ok.esta_calibrado() is False, "Novo equipamento começa não calibrado."
assert eq_ok.calibrar(1.2) is True and eq_ok.esta_calibrado() is True, "Erro 1.2 <= 2.0 deve calibrar."
assert eq_ok.calibrar(3.5) is False and eq_ok.esta_calibrado() is False, "Erro 3.5 > 2.0 deve reprovar calibração."`,
        hint1: 'Em `calibrar`, se `0 <= erro_medido <= self.erro_max_pct`, faça `self._calibrado = True` e retorne `True`; no `else`, `self._calibrado = False` e retorne `False`.',
        hint2: 'Não esqueça do método `def esta_calibrado(self): return self._calibrado`.',
        referenceSolution: `class EquipamentoMedico:
    def __init__(self, tag, erro_max_pct=2.0):
        self.tag = tag
        self.erro_max_pct = erro_max_pct
        self._calibrado = False

    def calibrar(self, erro_medido):
        if 0 <= erro_medido <= self.erro_max_pct:
            self._calibrado = True
            return True
        self._calibrado = False
        return False

    def esta_calibrado(self):
        return self._calibrado`,
      },
      {
        id: 'm6-e8',
        moduleId: 'm6',
        order: 8,
        type: 'D',
        title: 'Desafio E-P-S: Herança `EquipamentoMedico` -> `VentiladorPulmonar` + `OrdemServico`',
        contextTag: 'Bancada & CMMS',
        xp: 100,
        prompt:
          'Crie `EquipamentoMedico(tag, setor)` com `self.operacional = True`, subclasse `VentiladorPulmonar(tag, setor, suporte_vida=True)` usando `super()`, e `OrdemServico(codigo, equipamento)` cujo método `abrir()` muda `equipamento.operacional = False` e `concluir()` restaura `equipamento.operacional = True`.',
        eps: {
          entrada: 'Classes `EquipamentoMedico`, `VentiladorPulmonar` e `OrdemServico`.',
          processamento: '`OrdemServico.abrir()` bloqueia o equipamento; `OrdemServico.concluir()` libera novamente.',
          saida: 'Mantenha `os.status` (`"ABERTA"` / `"CONCLUIDA"`) sincronizado com `equipamento.operacional`.',
        },
        starterCode: `# Modele EquipamentoMedico, VentiladorPulmonar e OrdemServico
`,
        testCode: `assert "EquipamentoMedico" in globals() and "VentiladorPulmonar" in globals() and "OrdemServico" in globals(), "Defina as 3 classes."
v = VentiladorPulmonar("EC-UTI-99", "UTI")
assert issubclass(VentiladorPulmonar, EquipamentoMedico), "VentiladorPulmonar deve herdar de EquipamentoMedico."
assert v.operacional is True and v.suporte_vida is True
os_item = OrdemServico("OS-99", v)
os_item.abrir()
assert v.operacional is False and os_item.status == "ABERTA"
os_item.concluir()
assert v.operacional is True and os_item.status == "CONCLUIDA"`,
        hint1: 'Guarde `self.equipamento = equipamento` dentro de `OrdemServico.__init__`.',
        hint2: 'Em `abrir(self)`, faça `self.status = "ABERTA"` e `self.equipamento.operacional = False`; em `concluir(self)`, faça o inverso.',
        referenceSolution: `class EquipamentoMedico:
    def __init__(self, tag, setor):
        self.tag = tag
        self.setor = setor
        self.operacional = True

class VentiladorPulmonar(EquipamentoMedico):
    def __init__(self, tag, setor, suporte_vida=True):
        super().__init__(tag, setor)
        self.suporte_vida = suporte_vida

class OrdemServico:
    def __init__(self, codigo, equipamento):
        self.codigo = codigo
        self.equipamento = equipamento
        self.status = "PLANEJADA"

    def abrir(self):
        self.status = "ABERTA"
        self.equipamento.operacional = False

    def concluir(self):
        self.status = "CONCLUIDA"
        self.equipamento.operacional = True`,
      },
    ],
  },
  {
    id: 'm7',
    code: 'M7',
    title: 'Análise de Dados e KPIs CMMS',
    subtitle: 'Manipulação tabular, MTBF, MTTR, Disponibilidade Inerente, agrupamento e relatórios',
    domainFocus: 'Indicadores de Confiabilidade & BI Clínico',
    estimatedMinutes: 60,
    theory: [
      {
        title: 'Fórmulas Oficiais de Confiabilidade (MTBF, MTTR e Disponibilidade)',
        content:
          'No CMMS hospitalar medimos três KPIs centrais em um período:\n• MTBF (Mean Time Between Failures) = Tempo Total em Operação / Nº de Falhas Corretivas.\n• MTTR (Mean Time To Repair) = Tempo Total de Reparo / Nº de Falhas Corretivas.\n• Disponibilidade Inerente (%) = [MTBF / (MTBF + MTTR)] × 100.',
        benchAnalogy:
          'Se uma UTI opera 720h no mês com 2 falhas que somaram 6h de reparo: MTBF = 360h, MTTR = 3h, Disponibilidade = 360 / (360 + 3) * 100 = 99.17%.',
        codeExample: `mtbf = 720 / 2          # 360.0 h
mttr = 6 / 2            # 3.0 h
disp = (mtbf / (mtbf + mttr)) * 100  # 99.17%`,
      },
      {
        title: 'Agrupamento Tabular por Setor e Geração de Relatório Técnico',
        content:
          'Tabelas CSV ou planilhas chegam em Python como listas de dicionários (linhas). Para gerar um resumo gerencial por setor, percorremos as linhas acumulando horas de parada e falhas em um dicionário indexado pelo setor, ordenamos os críticos e formatamos o relatório final.',
        benchAnalogy:
          'É exatamente o motor que gera o relatório mensal da diretoria clínica mostrando qual setor teve mais horas de equipamento parado.',
        codeExample: `por_setor = {}
for linha in tabela_os:
    s = linha["setor"]
    por_setor[s] = por_setor.get(s, 0.0) + linha["downtime_h"]`,
      },
    ],
    exercises: [
      {
        id: 'm7-e1',
        moduleId: 'm7',
        order: 1,
        type: 'A',
        title: 'Teste de Mesa: Cálculo de MTBF e MTTR',
        contextTag: 'Bancada & CMMS',
        xp: 55,
        prompt:
          'Dados `horas_operacao = 1000`, `falhas = 4` e `horas_reparo = 20`, preveja o que será impresso.',
        starterCode: `horas_operacao = 1000
falhas = 4
horas_reparo = 20

mtbf = horas_operacao / falhas
mttr = horas_reparo / falhas
print(int(mtbf), int(mttr))`,
        predictionOptions: ['250 5', '250 20', '1000 5', '50 250'],
        expectedOutput: '250 5',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: '1000 dividido por 4 = 250.',
        hint2: '20 dividido por 4 = 5.',
        referenceSolution: `# Saída prevista: 250 5`,
      },
      {
        id: 'm7-e2',
        moduleId: 'm7',
        order: 2,
        type: 'A',
        title: 'Teste de Mesa: Agrupamento Tabular por Setor',
        contextTag: 'Bancada & CMMS',
        xp: 55,
        prompt:
          'Analise a agregação das horas de parada por setor e preveja o valor impresso para `"UTI"`.',
        starterCode: `registros = [
    {"setor": "UTI", "downtime": 3.5},
    {"setor": "CC", "downtime": 2.0},
    {"setor": "UTI", "downtime": 1.5},
]
totais = {}
for r in registros:
    s = r["setor"]
    totais[s] = totais.get(s, 0.0) + r["downtime"]
print(totais["UTI"])`,
        predictionOptions: ['5.0', '3.5', '1.5', '7.0'],
        expectedOutput: '5.0',
        testCode: `assert __predicted_output__ is not None, "Selecione uma previsão."
assert __captured_stdout__.strip() == __predicted_output__.strip(), f"A saída real foi '{__captured_stdout__.strip()}'."`,
        hint1: 'O primeiro registro da UTI soma 3.5 e o terceiro soma 1.5.',
        hint2: '3.5 + 1.5 = 5.0.',
        referenceSolution: `# Saída prevista: 5.0`,
      },
      {
        id: 'm7-e3',
        moduleId: 'm7',
        order: 3,
        type: 'B',
        title: 'Lacunas: Disponibilidade Inerente de Tabela CMMS',
        contextTag: 'Bancada & CMMS',
        xp: 65,
        prompt:
          'Complete os cálculos de `mtbf`, `mttr` e `disponibilidade` considerando APENAS as OS do tipo `"Corretiva"` na tabela `ordens`.',
        starterCode: `horas_operacao_frota = 2000.0
ordens = [
    {"tipo": "Corretiva", "reparo_h": 4.0},
    {"tipo": "Preventiva", "reparo_h": 2.0},
    {"tipo": "Corretiva", "reparo_h": 6.0},
]

# TODO: filtre somente corretivas, conte falhas, calcule mtbf, mttr e disponibilidade (%)
corretivas = [o for o in ordens if o["tipo"] == "Corretiva"]
falhas = len(corretivas)
total_reparo = sum(o["reparo_h"] for o in corretivas)

mtbf = 0.0
mttr = 0.0
disponibilidade = 0.0

print(round(disponibilidade, 2))`,
        testCode: `assert falhas == 2, "Deve contar 2 falhas corretivas."
assert abs(mtbf - 1000.0) < 1e-4, f"Esperado MTBF 1000.0, obtido {mtbf}."
assert abs(mttr - 5.0) < 1e-4, f"Esperado MTTR 5.0, obtido {mttr}."
assert abs(disponibilidade - 99.502487) < 0.05, f"Esperado ~99.50%, obtido {disponibilidade}."`,
        hint1: '`mtbf = horas_operacao_frota / falhas` e `mttr = total_reparo / falhas`.',
        hint2: '`disponibilidade = (mtbf / (mtbf + mttr)) * 100`.',
        referenceSolution: `horas_operacao_frota = 2000.0
ordens = [
    {"tipo": "Corretiva", "reparo_h": 4.0},
    {"tipo": "Preventiva", "reparo_h": 2.0},
    {"tipo": "Corretiva", "reparo_h": 6.0},
]

corretivas = [o for o in ordens if o["tipo"] == "Corretiva"]
falhas = len(corretivas)
total_reparo = sum(o["reparo_h"] for o in corretivas)

mtbf = horas_operacao_frota / falhas
mttr = total_reparo / falhas
disponibilidade = (mtbf / (mtbf + mttr)) * 100

print(round(disponibilidade, 2))`,
      },
      {
        id: 'm7-e4',
        moduleId: 'm7',
        order: 4,
        type: 'B',
        title: 'Lacunas: Agrupamento de Custo por Setor',
        contextTag: 'Bancada & CMMS',
        xp: 65,
        prompt:
          'Complete o código para agrupar o total gasto em `custo_por_setor` e encontrar o setor com maior gasto na variável `setor_campeao`.',
        starterCode: `linhas = [
    {"setor": "UTI", "custo": 1200.0},
    {"setor": "IMG", "custo": 4500.0},
    {"setor": "UTI", "custo": 800.0},
    {"setor": "CC", "custo": 1500.0},
]

custo_por_setor = {}
for item in linhas:
    # TODO: acumule o custo por setor em custo_por_setor
    pass

# TODO: descubra a chave do setor com maior custo
setor_campeao = ""

print(setor_campeao, custo_por_setor)`,
        testCode: `assert custo_por_setor == {"UTI": 2000.0, "IMG": 4500.0, "CC": 1500.0}, f"Obtido {custo_por_setor}."
assert setor_campeao == "IMG", f"Esperado 'IMG', obtido '{setor_campeao}'."`,
        hint1: 'No loop: `s = item["setor"]` e `custo_por_setor[s] = custo_por_setor.get(s, 0.0) + item["custo"]`.',
        hint2: 'Para o maior: `setor_campeao = max(custo_por_setor, key=custo_por_setor.get)`.',
        referenceSolution: `linhas = [
    {"setor": "UTI", "custo": 1200.0},
    {"setor": "IMG", "custo": 4500.0},
    {"setor": "UTI", "custo": 800.0},
    {"setor": "CC", "custo": 1500.0},
]

custo_por_setor = {}
for item in linhas:
    s = item["setor"]
    custo_por_setor[s] = custo_por_setor.get(s, 0.0) + item["custo"]

setor_campeao = max(custo_por_setor, key=custo_por_setor.get)

print(setor_campeao, custo_por_setor)`,
      },
      {
        id: 'm7-e5',
        moduleId: 'm7',
        order: 5,
        type: 'C',
        title: 'Debug: Preventiva Contada como Falha no MTBF',
        contextTag: 'Bancada & CMMS',
        xp: 75,
        prompt:
          'Um bug grave no script de BI está incluindo manutenções `"Preventiva"` como falhas para o cálculo de MTBF! Corrija para contar somente `"Corretiva"`.',
        starterCode: `tempo_operacao = 1200.0
chamados = [
    {"tipo": "Preventiva", "horas": 2},
    {"tipo": "Corretiva", "horas": 4},
    {"tipo": "Preventiva", "horas": 2},
    {"tipo": "Corretiva", "horas": 6},
]

falhas = len(chamados)  # Bug: conta preventivas junto!
mtbf = tempo_operacao / falhas
print(mtbf)`,
        testCode: `assert falhas == 2, f"Apenas 2 corretivas deveriam ser contadas, mas contou {falhas}."
assert abs(mtbf - 600.0) < 1e-4, f"Esperado MTBF 600.0, obtido {mtbf}."`,
        hint1: 'Filtre `chamados` verificando `c["tipo"] == "Corretiva"`.',
        hint2: '`corretivas = [c for c in chamados if c["tipo"] == "Corretiva"]` e `falhas = len(corretivas)`.',
        referenceSolution: `tempo_operacao = 1200.0
chamados = [
    {"tipo": "Preventiva", "horas": 2},
    {"tipo": "Corretiva", "horas": 4},
    {"tipo": "Preventiva", "horas": 2},
    {"tipo": "Corretiva", "horas": 6},
]

corretivas = [c for c in chamados if c["tipo"] == "Corretiva"]
falhas = len(corretivas)
mtbf = tempo_operacao / falhas
print(mtbf)`,
      },
      {
        id: 'm7-e6',
        moduleId: 'm7',
        order: 6,
        type: 'C',
        title: 'Debug: Fórmula Invertida da Disponibilidade',
        contextTag: 'Bancada & CMMS',
        xp: 75,
        prompt:
          'Alguém inverteu o numerador da fórmula e está calculando a INDISPONIBILIDADE (`mttr / (mtbf + mttr)`) achando que é a Disponibilidade! Corrija.',
        starterCode: `mtbf = 480.0
mttr = 20.0

disponibilidade_pct = (mttr / (mtbf + mttr)) * 100
print(f"{disponibilidade_pct:.1f}%")`,
        testCode: `assert abs(disponibilidade_pct - 96.0) < 1e-4, f"Disponibilidade deve ser 96.0%, mas calculou {disponibilidade_pct}%."`,
        hint1: 'Disponibilidade é a fração do tempo em que o ativo está OPERANDO (`mtbf`), não em reparo (`mttr`).',
        hint2: 'Troque `mttr` no numerador por `mtbf`.',
        referenceSolution: `mtbf = 480.0
mttr = 20.0

disponibilidade_pct = (mtbf / (mtbf + mttr)) * 100
print(f"{disponibilidade_pct:.1f}%")`,
      },
      {
        id: 'm7-e7',
        moduleId: 'm7',
        order: 7,
        type: 'D',
        title: 'Desafio E-P-S: Função Completa `gerar_kpis_setor`',
        contextTag: 'Bancada & CMMS',
        xp: 110,
        prompt:
          'Implemente a função `gerar_kpis_setor(horas_operacao, ordens_setor)` que calcula e retorna um dicionário `{"falhas": int, "mtbf": float, "mttr": float, "disponibilidade": float}` (arredondado para 2 casas), considerando apenas OS `"Corretiva"` e tratando `falhas == 0` com `mtbf = float(horas_operacao)`, `mttr = 0.0` e `disponibilidade = 100.0`.',
        eps: {
          entrada: '`horas_operacao` (float/int) e `ordens_setor` (lista de dicts com `"tipo"` e `"reparo_h"`).',
          processamento: 'Filtre corretivas, trate caso 0 falhas defensivamente, calcule MTBF, MTTR e Disponibilidade.',
          saida: 'Retorne o dicionário com as 4 chaves exatas.',
        },
        starterCode: `# Defina gerar_kpis_setor abaixo
`,
        testCode: `assert "gerar_kpis_setor" in globals(), "Defina gerar_kpis_setor."
res1 = gerar_kpis_setor(720, [{"tipo": "Corretiva", "reparo_h": 4}, {"tipo": "Corretiva", "reparo_h": 8}, {"tipo": "Preventiva", "reparo_h": 3}])
assert res1["falhas"] == 2 and res1["mtbf"] == 360.0 and res1["mttr"] == 6.0
assert abs(res1["disponibilidade"] - 98.36) < 0.02
res0 = gerar_kpis_setor(720, [{"tipo": "Preventiva", "reparo_h": 2}])
assert res0 == {"falhas": 0, "mtbf": 720.0, "mttr": 0.0, "disponibilidade": 100.0}`,
        hint1: 'Filtre `corretivas = [o for o in ordens_setor if o["tipo"] == "Corretiva"]`.',
        hint2: 'Se `len(corretivas) == 0`, retorne imediatamente o dicionário de 100.0% de disponibilidade.',
        referenceSolution: `def gerar_kpis_setor(horas_operacao, ordens_setor):
    corretivas = [o for o in ordens_setor if o["tipo"] == "Corretiva"]
    falhas = len(corretivas)
    if falhas == 0:
        return {
            "falhas": 0,
            "mtbf": round(float(horas_operacao), 2),
            "mttr": 0.0,
            "disponibilidade": 100.0,
        }
    total_reparo = sum(o["reparo_h"] for o in corretivas)
    mtbf = horas_operacao / falhas
    mttr = total_reparo / falhas
    disp = (mtbf / (mtbf + mttr)) * 100
    return {
        "falhas": falhas,
        "mtbf": round(mtbf, 2),
        "mttr": round(mttr, 2),
        "disponibilidade": round(disp, 2),
    }`,
      },
      {
        id: 'm7-e8',
        moduleId: 'm7',
        order: 8,
        type: 'D',
        title: 'Desafio E-P-S: Gerador de Relatório Técnico Consolidado',
        contextTag: 'Bancada & CMMS',
        xp: 120,
        prompt:
          'Receba uma tabela CSV simulada (string multi-linha `tag;setor;tipo;downtime_h`) e gere `relatorio_setores` (dict `{setor: downtime_total}`) somando apenas linhas válidas, e `setores_criticos` (lista ordenada de setores com `downtime_total >= 10.0`).',
        eps: {
          entrada: 'String CSV `csv_bruto` com cabeçalho na primeira linha.',
          processamento: 'Use `.strip().splitlines()[1:]`, separe cada linha por `";"`, converta `downtime_h` para `float` com `try/except ValueError`, acumule por setor e filtre `>= 10.0`.',
          saida: 'Gere `relatorio_setores`, `setores_criticos` e imprima o relatório formatado.',
        },
        starterCode: `csv_bruto = """tag;setor;tipo;downtime_h
EC-01;UTI;Corretiva;6.5
EC-02;IMG;Corretiva;14.0
EC-03;UTI;Corretiva;4.5
EC-04;CME;Preventiva;2.0
EC-05;CC;Corretiva;ERRO"""

# Processe o CSV e gere relatorio_setores e setores_criticos
`,
        testCode: `assert globals().get("relatorio_setores") == {"UTI": 11.0, "IMG": 14.0, "CME": 2.0}, f"Obtido {globals().get('relatorio_setores')}."
assert sorted(globals().get("setores_criticos", [])) == ["IMG", "UTI"], f"Obtido {globals().get('setores_criticos')}."`,
        hint1: 'Pule o cabeçalho com `csv_bruto.strip().splitlines()[1:]`.',
        hint2: 'Dentro do loop, converta `float(partes[3])` dentro de `try/except ValueError: continue`.',
        referenceSolution: `csv_bruto = """tag;setor;tipo;downtime_h
EC-01;UTI;Corretiva;6.5
EC-02;IMG;Corretiva;14.0
EC-03;UTI;Corretiva;4.5
EC-04;CME;Preventiva;2.0
EC-05;CC;Corretiva;ERRO"""

relatorio_setores = {}
for linha in csv_bruto.strip().splitlines()[1:]:
    partes = linha.split(";")
    setor = partes[1].strip()
    try:
        horas = float(partes[3].strip())
    except ValueError:
        continue
    relatorio_setores[setor] = relatorio_setores.get(setor, 0.0) + horas

setores_criticos = sorted([s for s, h in relatorio_setores.items() if h >= 10.0])
print("Relatório:", relatorio_setores)
print("Críticos:", setores_criticos)`,
      },
    ],
  },
];
