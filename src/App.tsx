import { useCallback, useMemo, useState } from "react";
import Header, { type View } from "./components/Header";
import Trilha from "./components/Trilha";
import TheoryPanel from "./components/TheoryPanel";
import ExercisePanel from "./components/ExercisePanel";
import CodeEditor from "./components/CodeEditor";
import TerminalPanel from "./components/TerminalPanel";
import Flashcards from "./components/Flashcards";
import CmmsSimulator from "./components/CmmsSimulator";
import { EXERCISES, EXERCISE_BY_ID, MODULE_BY_ID, exercisesOfModule } from "./data/content";
import { usePythonRunner, type RunResult } from "./hooks/usePythonRunner";
import { useProgress, STORAGE_KEY } from "./hooks/useProgress";
import type { Exercise } from "./types";

export default function App() {
  const progress = useProgress();
  const { state, patch } = progress;
  const py = usePythonRunner();
  const [view, setView] = useState<View>("lab");
  const [termResult, setTermResult] = useState<RunResult | null>(null);
  const [termMode, setTermMode] = useState<"run" | "validate" | null>(null);
  const [busy, setBusy] = useState(false);
  const [passedNow, setPassedNow] = useState(false);
  const [solutionVisibleFor, setSolutionVisibleFor] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const exercise: Exercise | undefined =
    EXERCISE_BY_ID.get(state.selectedExerciseId) ??
    exercisesOfModule(state.selectedModuleId)[0] ??
    EXERCISE_BY_ID.get("m0-a1");

  const moduleInfo = exercise ? MODULE_BY_ID.get(exercise.moduleId)! : undefined;
  const code = exercise ? (state.codeByExercise[exercise.id] ?? exercise.starterCode) : "";
  const completedSet = useMemo(() => new Set(state.completed), [state.completed]);
  const isCompleted = exercise ? completedSet.has(exercise.id) : false;
  const attempts = exercise ? (state.attemptsByExercise[exercise.id] ?? 0) : 0;
  const hintsRevealed = exercise ? (state.hintsByExercise[exercise.id] ?? 0) : 0;

  const selectExercise = useCallback(
    (moduleId: string, exerciseId: string) => {
      patch({ selectedModuleId: moduleId, selectedExerciseId: exerciseId });
      setTermResult(null);
      setTermMode(null);
      setPassedNow(false);
      setSolutionVisibleFor(null);
      setNotice("");
    },
    [patch],
  );

  const setCode = useCallback(
    (v: string) => {
      if (!exercise) return;
      patch({ codeByExercise: { ...state.codeByExercise, [exercise.id]: v } });
    },
    [exercise, patch, state.codeByExercise],
  );

  const pickOption = useCallback(
    (option: string) => {
      if (!exercise) return;
      const literal = JSON.stringify(option);
      const next = /resposta\s*=.*/.test(code)
        ? code.replace(/resposta\s*=.*/, `resposta = ${literal}`)
        : `${code}\nresposta = ${literal}\n`;
      setCode(next);
    },
    [exercise, code, setCode],
  );

  const runOnly = useCallback(async () => {
    if (!exercise || busy) return;
    setBusy(true);
    setTermMode("run");
    setPassedNow(false);
    try {
      setTermResult(await py.run(code));
    } finally {
      setBusy(false);
    }
  }, [exercise, busy, code, py]);

  /** Validation = student code + hidden asserts in Pyodide. Only this marks completion / awards XP. */
  const validate = useCallback(async () => {
    if (!exercise || busy) return;
    setBusy(true);
    setTermMode("validate");
    setPassedNow(false);
    try {
      const result = await py.run(code, exercise.testCode);
      setTermResult(result);
      const wasCompleted = completedSet.has(exercise.id);
      if (result.ok) {
        setPassedNow(!wasCompleted);
        progress.completeExercise(exercise.id, exercise.xp);
        if (!wasCompleted) setNotice(`+${exercise.xp} XP — "${exercise.title}" concluído pelos testes do Pyodide.`);
      } else {
        const nextAttempts = attempts + 1;
        patch({
          attemptsByExercise: { ...state.attemptsByExercise, [exercise.id]: nextAttempts },
        });
        setNotice(
          nextAttempts >= 2
            ? "2 tentativas registradas: a Dica 2 e o código de referência já estão liberados."
            : "Tentativa registrada. Revele a Dica 1 se travou — na próxima falha libera a referência.",
        );
      }
    } finally {
      setBusy(false);
    }
  }, [exercise, busy, code, py, completedSet, progress, attempts, patch, state.attemptsByExercise]);

  const showSolution = useCallback(() => {
    if (!exercise) return;
    if (attempts < 2 && !isCompleted) return;
    setCode(exercise.solutionCode);
    setSolutionVisibleFor(exercise.id);
    setNotice("Código de referência carregado no editor. Estude, rode e valide para concluir.");
  }, [exercise, attempts, isCompleted, setCode]);

  const revealHint = useCallback(
    (n: number) => {
      if (!exercise) return;
      const next = Math.max(hintsRevealed, n);
      patch({ hintsByExercise: { ...state.hintsByExercise, [exercise.id]: next } });
    },
    [exercise, hintsRevealed, patch, state.hintsByExercise],
  );

  const resetStarter = useCallback(() => {
    if (!exercise) return;
    if (!window.confirm("Voltar ao código inicial deste exercício? Seu código atual será substituído.")) return;
    setCode(exercise.starterCode);
    setTermResult(null);
    setSolutionVisibleFor(null);
  }, [exercise, setCode]);

  const exportBackup = useCallback(() => {
    const payload = { app: "pyclinic-lab", version: 1, exportedAt: new Date().toISOString(), state };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pyclinic-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importBackupFile = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as { state?: unknown } & Record<string, unknown>;
        const incoming = (parsed.state ?? parsed) as typeof state;
        if (typeof incoming !== "object" || incoming === null || !("xp" in incoming)) {
          throw new Error("formato inválido");
        }
        progress.importBackup(incoming);
        setNotice("Backup importado com sucesso. Progresso, códigos, flashcards e CMMS restaurados.");
      } catch {
        setNotice("⚠ Não consegui importar esse arquivo. Use um backup .json exportado pelo PyClinic Lab.");
      }
    },
    [progress, state],
  );

  void STORAGE_KEY; // key documented for debugging in DevTools (localStorage)

  /** Header search (python.org-style 🔍): jump to the first matching exercise. */
  const searchExercises = useCallback(
    (query: string) => {
      const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
      const q = norm(query);
      const hit = EXERCISES.find(
        (e) => norm(e.title).includes(q) || norm(e.id).includes(q) || norm(e.prompt).includes(q),
      );
      if (hit) {
        setView("lab");
        selectExercise(hit.moduleId, hit.id);
        setNotice(`🔍 ${hit.id} · ${hit.title} — ${MODULE_BY_ID.get(hit.moduleId)?.title ?? ""}`);
        requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
      } else {
        setNotice(`🔍 Nenhum exercício para “${query}”. Tente: MTBF, bateria, autoclave, tag…`);
      }
    },
    [selectExercise],
  );

  /** Hero CTA: jump to the first not-yet-approved exercise. */
  const jumpToNextExercise = useCallback(() => {
    const next = EXERCISES.find((e) => !state.completed.includes(e.id)) ?? EXERCISES[0];
    if (next) selectExercise(next.moduleId, next.id);
    document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" });
  }, [selectExercise, state.completed]);

  return (
    <div className="min-h-screen bg-transparent text-[#253443]">
      <Header
        xp={state.xp}
        view={view}
        onView={setView}
        onSearch={searchExercises}
        pyStatus={py.status}
        pyMsg={py.statusMsg}
        onReloadPy={() => void py.reload().catch(() => undefined)}
        onExport={exportBackup}
        onImportFile={(f) => void importBackupFile(f)}
        onReset={progress.resetAll}
      />

      {view === "flashcards" && (
        <Flashcards mastered={state.masteredFlashcards} reviews={state.flashcardReviews} onMastered={progress.awardFlashcardXp} onMissed={progress.reviewFlashcardMiss} />
      )}

      {view === "cmms" && <CmmsSimulator assets={state.assets} orders={state.orders} onChange={patch} />}

      {view === "lab" && exercise && moduleInfo && (
        <main className="mx-auto max-w-[1600px] px-4 py-5">
          {notice && (
            <p className="mb-4 rounded-lg border border-[#3776AB]/40 bg-[#3776AB]/10 px-4 py-2.5 text-sm font-semibold text-[#14497A]" role="status">
              {notice}
            </p>
          )}

          {/* ── Hero estilo python.org 🐍💙💛 ─────────────────────────────── */}
          <section className="relative mb-5 overflow-hidden rounded-3xl shadow-lg shadow-[#0B2E4F]/20" style={{ background: "linear-gradient(120deg,#082743 0%,#14497A 52%,#3776AB 100%)" }} aria-label="Apresentação">
            <span aria-hidden className="absolute -top-8 -right-6 text-[150px] leading-none opacity-15 select-none">🐍</span>
            <span aria-hidden className="absolute right-40 -bottom-10 text-[90px] leading-none opacity-10 select-none">💛</span>
            <div className="relative grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.35fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD43B] px-3 py-1 text-[11px] font-black tracking-wide text-[#0B2E4F]">🐍 PYTHON NO NAVEGADOR · SEM INSTALAR NADA</span>
                <h2 className="mt-4 text-3xl leading-tight font-black text-white sm:text-4xl">
                  Tudo o que você precisa para programar em <span className="text-[#FFD43B]">Python</span> 🏥
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-6 font-medium text-blue-100">
                  Da bancada clínica ao relatório CMMS: escreva código de verdade, rode no Pyodide e só conclua quando os testes <b>assert</b> passarem. 🧪🔧📊
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-[12px] font-bold text-white">
                  <span className="rounded-full bg-white/15 px-3 py-1">📚 8 módulos</span>
                  <span className="rounded-full bg-white/15 px-3 py-1">🎯 64 exercícios</span>
                  <span className="rounded-full bg-white/15 px-3 py-1">🗂️ 18 flashcards</span>
                  <span className="rounded-full bg-white/15 px-3 py-1">🏥 CMMS ao vivo</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button onClick={jumpToNextExercise} className="rounded-full bg-[#FFD43B] px-5 py-2.5 text-sm font-black text-[#0B2E4F] shadow hover:bg-[#ffe066]">▶ Começar / continuar na bancada</button>
                  <button onClick={() => setView("flashcards")} className="rounded-full border-2 border-white/50 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10">🗂️ Flashcards</button>
                  <button onClick={() => setView("cmms")} className="rounded-full border-2 border-white/50 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10">🏥 Simulador CMMS</button>
                </div>
              </div>
              <pre aria-hidden className="hidden overflow-hidden rounded-2xl border border-white/25 bg-[#0B2E4F]/80 p-4 font-mono text-[13px] leading-6 text-blue-50 shadow-xl lg:block">
                <span className="text-[#FFD43B]">{"# 💙💛 MTBF em 3 linhas 🐍"}</span>{"\n"}
                {"mtbf = 720 / 3\n"}
                {"print(f\"MTBF = {mtbf:.0f}h\")  # ✅ 240h\n"}
                <span className="text-emerald-300">{"# valide com assert no Pyodide ✓"}</span>
              </pre>
            </div>
          </section>

          {/* feature boxes estilo python.org */}
          <section className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Destaques">
            {[
              ["🐍", "Python real no navegador", "Pyodide (CPython/WASM) executa seu código e os testes ocultos, com erros traduzidos em português didático."],
              ["🏥", "Engenharia Clínica de verdade", "Tags, autoclave, sensores, risco ANVISA e OS — cada exercício nasce de um problema de bancada."],
              ["📊", "KPIs CMMS que você calcula", "MTBF, MTTR e Disponibilidade no curso e no simulador, com agrupamento por setor e exportação CSV."],
              ["🎓", "Anti-trava em 4 degraus", "Preveja → complete → depure → crie do zero (E-P-S). Dicas progressivas; referência só após 2 falhas."],
            ].map(([icon, title, desc], i) => (
              <article key={title} className={`rounded-2xl border border-[#D3E0EE] border-t-4 bg-white p-4 shadow-[0_1px_4px_rgba(11,46,79,0.08)] ${i % 2 ? "border-t-[#FFD43B]" : "border-t-[#3776AB]"}`}>
                <p className="text-2xl" aria-hidden>{icon}</p>
                <h3 className="mt-1.5 text-[15px] font-black text-[#14497A]">{title}</h3>
                <p className="mt-1 text-[13px] leading-5 text-slate-600">{desc}</p>
              </article>
            ))}
          </section>

          <div id="workspace" className="grid scroll-mt-32 items-start gap-5 xl:grid-cols-[320px_minmax(0,1fr)]">
            {/* LEFT: trilha */}
            <div className="xl:sticky xl:top-[92px]">
              <Trilha
                selectedModuleId={exercise.moduleId}
                selectedExerciseId={exercise.id}
                completed={state.completed}
                attempts={state.attemptsByExercise}
                onSelect={selectExercise}
              />
              <section className="mt-3 rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] p-4 text-[12px] leading-5 text-slate-400">
                <h3 className="text-xs font-bold tracking-wider text-slate-700">💾 OFFLINE-FIRST</h3>
                <p className="mt-1">
                  XP, códigos, tentativas, flashcards e frota CMMS salvam automaticamente no <code className="text-[#3776AB]">localStorage</code> a cada edição.
                  O motor Python (Pyodide) baixa do CDN oficial só na primeira abertura e depois fica em cache do navegador.
                </p>
                <div className="mt-3 flex gap-2">
                  <button onClick={exportBackup} className="rounded-lg bg-[#3776AB] px-3 py-1.5 text-xs font-bold text-white">Exportar .json</button>
                </div>
              </section>
            </div>

            {/* Workspace: theory left / editor+terminal right */}
            <div className="grid items-start gap-5 2xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <div className="space-y-5">
                <TheoryPanel module={moduleInfo} />
                <ExercisePanel
                  exercise={exercise}
                  completed={isCompleted}
                  attempts={attempts}
                  hintsRevealed={hintsRevealed}
                  onRevealHint={revealHint}
                  onPickOption={pickOption}
                  onShowSolution={showSolution}
                  solutionVisible={solutionVisibleFor === exercise.id}
                />
              </div>

              <div className="space-y-3 2xl:sticky 2xl:top-[92px]">
                <section className="rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] p-4" aria-label="Editor e validação">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <h2 className="mr-auto font-mono text-xs tracking-wider text-slate-400">
                      EDITOR · <span className="text-[#3776AB]">{exercise.id}.py</span>
                      {isCompleted && <span className="ml-2 text-emerald-400">· aprovado ✓</span>}
                    </h2>
                    <button onClick={resetStarter} disabled={busy} className="rounded-lg border border-[#D3E0EE] bg-[#F7FAFD] px-3 py-2 text-xs font-semibold disabled:opacity-40">
                      ↺ Código inicial
                    </button>
                    <button onClick={() => void runOnly()} disabled={busy || py.status !== "ready"} className="rounded-lg border border-[#3776AB]/60 bg-[#3776AB]/15 px-4 py-2 text-sm font-bold text-[#14497A] disabled:opacity-40">
                      ▶ Executar
                    </button>
                    <button onClick={() => void validate()} disabled={busy || py.status !== "ready"} className="rounded-lg bg-[#10B981] px-4 py-2 text-sm font-bold text-white disabled:opacity-40" title="Executa seu código + testes assert ocultos no Pyodide">
                      ✅ Validar com Pyodide
                    </button>
                  </div>
                  <CodeEditor value={code} onChange={setCode} onRunShortcut={() => void validate()} disabled={busy} />
                  <p className="mt-2 text-[11px] text-slate-500">
                    Tab insere 4 espaços · <b>Ctrl+Enter</b> valida · código salvo automaticamente. {py.status !== "ready" && "Aguardando o motor Python carregar para habilitar a execução."}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-slate-500">
                    <span className="rounded bg-[#EAF2FA] px-2 py-1">Limite anti-loop: 5 s</span>
                    <span className="rounded bg-[#EAF2FA] px-2 py-1">Testes ocultos: assert</span>
                    <span className="rounded bg-[#EAF2FA] px-2 py-1">Referência: só após 2 falhas</span>
                  </div>
                </section>

                <TerminalPanel result={termResult} mode={termMode} busy={busy} passedNow={passedNow} alreadyCompleted={isCompleted && !passedNow && termMode === "validate"} />
              </div>
            </div>
          </div>

          <footer className="mt-8 overflow-hidden rounded-3xl border-t-4 border-[#FFD43B] px-6 py-6 text-white shadow-lg shadow-[#0B2E4F]/20" style={{ background: "linear-gradient(120deg,#082743,#14497A 60%,#3776AB)" }}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-lg font-black">🐍 PyClinic <span className="text-[#FFD43B]">Lab</span> 💙💛</p>
                <p className="mt-1 max-w-md text-[13px] leading-5 text-blue-100">
                  8 módulos · 64 exercícios validados por asserts no Pyodide · MTBF/MTTR/Disponibilidade · progresso 100% no seu navegador 💾
                </p>
              </div>
              <nav className="flex flex-wrap gap-2 text-[13px] font-bold" aria-label="Rodapé">
                <button onClick={() => setView("lab")} className="rounded-full bg-[#FFD43B] px-3 py-1.5 text-[#0B2E4F]">🧪 Bancada</button>
                <button onClick={() => setView("flashcards")} className="rounded-full border border-white/40 px-3 py-1.5 text-white hover:bg-white/10">🗂️ Flashcards</button>
                <button onClick={() => setView("cmms")} className="rounded-full border border-white/40 px-3 py-1.5 text-white hover:bg-white/10">🏥 CMMS</button>
                <button onClick={exportBackup} className="rounded-full border border-white/40 px-3 py-1.5 text-white hover:bg-white/10">⬇️ Backup .json</button>
              </nav>
            </div>
            <p className="mt-4 border-t border-white/15 pt-3 text-[12px] text-blue-200">Feito com 🐍 Python + Pyodide · inspiração visual: python.org (azul #3776AB 💙 e amarelo #FFD43B 💛) — projeto educacional independente.</p>
          </footer>
        </main>
      )}
    </div>
  );
}
