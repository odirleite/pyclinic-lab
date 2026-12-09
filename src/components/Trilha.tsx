import { EXERCISES, MODULES, MODULE_EMOJI, TYPE_META, exercisesOfModule } from "../data/content";

interface Props {
  selectedModuleId: string;
  selectedExerciseId: string;
  completed: string[];
  attempts: Record<string, number>;
  onSelect: (moduleId: string, exerciseId: string) => void;
}

/** Learning trail. Completion is NEVER manual: only a passing Pyodide validation checks an item. */
export default function Trilha({ selectedModuleId, selectedExerciseId, completed, attempts, onSelect }: Props) {
  const totalDone = EXERCISES.filter((e) => completed.includes(e.id)).length;
  return (
    <nav aria-label="Trilha de módulos" className="space-y-3">
      <div className="rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] p-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-black tracking-wide text-[#14497A]">🗺️ TRILHA DE BANCADA 🐍</h2>
          <span className="text-xs text-slate-400">{totalDone}/{EXERCISES.length} exercícios</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#DCE9F5]">
          <div className="h-full bg-[#3776AB] transition-all" style={{ width: `${(totalDone / EXERCISES.length) * 100}%` }} />
        </div>
        <p className="mt-2 text-[11px] leading-4 text-slate-500">
          Nada é marcado à mão: só o <span className="font-semibold text-emerald-700">assert no Pyodide</span> conclui um exercício. ✅
        </p>
      </div>

      {MODULES.map((m) => {
        const exs = exercisesOfModule(m.id);
        const done = exs.filter((e) => completed.includes(e.id)).length;
        const open = m.id === selectedModuleId;
        return (
          <section key={m.id} className={`rounded-xl border bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] ${open ? "border-[#3776AB]/60" : "border-[#D3E0EE]"}`}>
            <button
              className="flex w-full items-center gap-3 px-4 py-3 text-left"
              onClick={() => {
                const target = exs.find((e) => e.id === selectedExerciseId && e.moduleId === m.id) ?? exs.find((e) => !completed.includes(e.id)) ?? exs[0];
                if (target) onSelect(m.id, target.id);
              }}
              aria-expanded={open}
            >
              <span className="flex h-9 shrink-0 items-center justify-center gap-1 rounded-lg px-2 font-mono text-xs font-black" style={{ background: `${m.accent}1F`, color: m.accent }}>
                <span aria-hidden>{MODULE_EMOJI[m.id] ?? "🐍"}</span> {m.code}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{m.title}</span>
                <span className="block truncate text-[11px] text-slate-500">{m.subtitle}</span>
              </span>
              <span className={`shrink-0 text-xs font-semibold ${done === exs.length ? "text-emerald-400" : "text-slate-400"}`}>
                {done === exs.length ? "✓ módulo" : `${done}/${exs.length}`}
              </span>
            </button>
            {open && (
              <ul className="space-y-1 border-t border-[#D3E0EE] px-3 py-3">
                {exs.map((e) => {
                  const isDone = completed.includes(e.id);
                  const active = e.id === selectedExerciseId;
                  return (
                    <li key={e.id}>
                      <button
                        onClick={() => onSelect(m.id, e.id)}
                        className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] ${active ? "bg-[#3776AB]/15 text-[#14497A]" : "text-slate-600 hover:bg-[#EAF2FA]"}`}
                      >
                        <span className="w-4 text-center">{isDone ? "✅" : "▢"}</span>
                        <span
                          className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
                          style={{ background: `${TYPE_META[e.type].color}26`, color: TYPE_META[e.type].color }}
                          title={TYPE_META[e.type].label}
                        >
                          {e.type}
                        </span>
                        <span className="min-w-0 flex-1 truncate">{e.title}</span>
                        <span className="shrink-0 text-[10px] text-slate-500">
                          {attempts[e.id] ? `${attempts[e.id]} tent.` : ""} +{e.xp} XP
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </nav>
  );
}
