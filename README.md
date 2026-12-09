# PyClinic Lab — Engenharia Clínica & Lógica de Programação

Aplicação web educacional **offline-first** (progresso 100% local) com **Python 3 real no navegador via Pyodide** (CDN oficial do Pyodide), construída com Vite + React + TypeScript + Tailwind CSS v4. **Design inspirado no python.org** 🐍💙💛: azul `#3776AB`, azul-marinho `#0B2E4F/#14497A`, amarelo `#FFD43B`, fundo claro `#EEF3F8` com cards brancos, tipografia Source Sans/Helvetica, hero e feature-boxes com emojis 🐍🏥📊🎓 — editor e terminal em navy escuro estilo console.

## Rodar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc + vite build → dist/
npm run preview    # serve o build (com headers COOP/COEP)
```

> **Primeira abertura:** o Pyodide (~pacote wasm + stdlib) baixa do CDN oficial (`cdn.jsdelivr.net/pyodide/v0.26.4/full/`) e fica em cache HTTP do navegador; depois disso o laboratório funciona offline. Sem internet na primeira vez, a UI mostra “Recarregar motor”.

## O que tem dentro

| Bloco | Conteúdo |
|---|---|
| **8 módulos · 64 exercícios** | M0 E-P-S/variáveis · M1 decisões e risco ANVISA · M2 laços · M3 strings/tags · M4 estruturas da frota · M5 funções defensivas (MTBF/MTTR) · M6 POO (`EquipamentoMedico`, `OrdemServico`, `VentiladorPulmonar`) · M7 KPIs CMMS |
| **4 degraus anti-trava** | **A** Previsão/teste de mesa (opções) · **B** Completar `# TODO` · **C** Debug de bug real · **D** Desafio do zero em **E-P-S** com Dica 1 (lógica) → Dica 2 (Python); referência só após **2 validações falhas** |
| **Validação real** | Código do aluno + `assert`s ocultos executam no CPython/WASM do Pyodide (`src/hooks/usePythonRunner.ts`). Nada é concluído à mão; XP só na primeira aprovação |
| **Erros didáticos** | `IndentationError`, `SyntaxError`, `NameError`, `ZeroDivisionError`, `TypeError`, `KeyError` etc. traduzidos para português de bancada no Terminal |
| **Loop infinito** | Interrupt buffer do Pyodide com timeout de 5 s (requer `SharedArrayBuffer`). Dev/preview já servem `Cross-Origin-Opener-Policy: same-origin` + `Cross-Origin-Embedder-Policy: credentialless`; em hospedagem estática, configure os mesmos headers. Sem isolamento, o Pyodide ainda roda — só o corte automático fica desligado |
| **Gamificação** | XP por exercício (A=10, B=15, C=20, D=25) e flashcard dominado (+10). Patentes: Estagiário → Técnico I (200) → Técnico II (450) → Especialista CMMS (800) → Engenheiro de Software Clínico (1200) |
| **Flashcards SRS simples** | 18 cartas (Lógica, Sintaxe, Indicadores CMMS). “Errei → revisar em breve” volta ao fim da fila; “Dominei” sai da fila. Virar a carta antes de se autoavaliar |
| **Simulador CMMS** | Ativos (tag, setor, classe de risco, horas de operação), OS corretivas/preventivas com abrir/fechar, **MTBF/MTTR/Disponibilidade recalculados em tempo real** (preventiva não conta no MTBF), agrupamento por setor e exportação CSV (ativos e OS+KPIs) |
| **Persistência** | Tudo no `localStorage` (`pyclinic-lab-v1`): XP, concluídos, código por exercício, tentativas, dicas, flashcards, frota/OS. Botões **Exportar/Importar backup (.json)** no cabeçalho |

## Estrutura

```
src/
  types.ts                  Exercise, ModuleInfo, Flashcard, CMMS, PersistedState
  data/
    modules.ts              teoria dos 8 módulos (analogia de bancada, erros comuns)
    exercises1.ts           M0–M3 (32 exercícios: starter, solução, testes assert, dicas)
    exercises2.ts           M4–M7 (32 exercícios)
    content.ts              agregador + TYPE_META (A/B/C/D)
    flashcards.ts           18 flashcards
    cmmsSeed.ts             frota/OS iniciais do simulador
  hooks/
    usePythonRunner.ts      Pyodide (CDN), stdout/stderr, timeout, tradução de erros
    useProgress.ts          estado persistido, ranks, XP, backup
  components/
    Header.tsx  Trilha.tsx  TheoryPanel.tsx  ExercisePanel.tsx
    CodeEditor.tsx (nº de linhas, Tab=4 espaços, Ctrl+Enter)  TerminalPanel.tsx
    Flashcards.tsx  CmmsSimulator.tsx
  App.tsx                   workspace Teoria+Exercício | Editor+Terminal
```

## Verificação feita

- **64/64 soluções de referência passam** nos seus testes `assert` ocultos rodando em CPython real (script local sobre `src/data/exercises1.ts` + `exercises2.ts`): 8 por módulo, 16 de cada tipo A/B/C/D, 1120 XP de exercícios.
- **No navegador (dev server):** Pyodide carregou do CDN, exercício A validado pela UI → `localStorage` com XP=10 e `m0-a1` concluído; exercício de debug com `TypeError` mostrou a explicação didática; Flashcards e Simulador CMMS renderizaram com KPIs coerentes (MTBF 1015,0 h · MTTR 3,8 h · 99,6%).
- `npm run build` limpo (tsc + vite).
