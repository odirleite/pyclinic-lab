import { useMemo, useState } from "react";
import { FLASHCARDS } from "../data/flashcards";

interface Props {
  mastered: string[];
  reviews: Record<string, number>;
  onMastered: (id: string) => void;
  onMissed: (id: string) => void;
}

const DECKS = ["Todos", "Lógica", "Sintaxe Python", "Indicadores CMMS"] as const;

export default function Flashcards({ mastered, reviews, onMastered, onMissed }: Props) {
  const [deck, setDeck] = useState<(typeof DECKS)[number]>("Todos");
  const [order, setOrder] = useState<string[]>(() => FLASHCARDS.map((c) => c.id));
  const [flipped, setFlipped] = useState(false);
  const [reviewAll, setReviewAll] = useState(false);

  const filtered = useMemo(() => FLASHCARDS.filter((c) => deck === "Todos" || c.deck === deck), [deck]);
  const pool = useMemo(() => {
    const ids = order.filter((id) => filtered.some((c) => c.id === id));
    const visible = reviewAll ? filtered : filtered.filter((c) => !mastered.includes(c.id));
    return ids.map((id) => visible.find((c) => c.id === id)).filter(Boolean) as typeof filtered;
  }, [order, filtered, mastered, reviewAll]);

  const current = pool[0];
  const doneCount = filtered.filter((c) => mastered.includes(c.id)).length;

  const resetOrder = (d: (typeof DECKS)[number]) => {
    setDeck(d);
    setOrder(FLASHCARDS.map((c) => c.id));
    setFlipped(false);
    setReviewAll(false);
  };

  const moveToEnd = (id: string) => setOrder((o) => [...o.filter((x) => x !== id), id]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h2 className="text-2xl font-black text-[#14497A]">🗂️🐍 Flashcards · Repetição Espaçada simples</h2>
      <p className="mt-1 text-sm text-slate-400">
        Vire a carta, responda em voz alta e classifique. <b className="text-red-600">Errei</b> volta para revisar em breve;{" "}
        <b className="text-emerald-700">Dominei</b> sai da fila e rende <b>+10 XP</b> (uma vez por carta). Progresso salvo localmente.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Decks">
        {DECKS.map((d) => (
          <button key={d} onClick={() => resetOrder(d)} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${deck === d ? "bg-[#3776AB] text-white" : "border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] text-slate-600"}`}>
            {d} ({d === "Todos" ? FLASHCARDS.length : FLASHCARDS.filter((c) => c.deck === d).length})
          </button>
        ))}
        <span className="ml-auto self-center text-xs text-slate-400">Dominadas: {doneCount}/{filtered.length}</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#DCE9F5]">
        <div className="h-full bg-[#10B981] transition-all" style={{ width: `${filtered.length ? (doneCount / filtered.length) * 100 : 0}%` }} />
      </div>

      {!current ? (
        <div className="mt-8 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-8 text-center">
          <p className="text-2xl">🎉</p>
          <h3 className="mt-2 font-bold text-emerald-800">🎉 Fila concluída neste deck!</h3>
          <p className="mt-1 text-sm text-slate-600">Todas as cartas foram marcadas como dominadas.</p>
          <button onClick={() => { setReviewAll(true); setOrder(FLASHCARDS.map((c) => c.id)); setFlipped(false); }} className="mt-4 rounded-lg bg-[#10B981] px-4 py-2 text-sm font-bold text-white">
            🔁 Revisar tudo mesmo assim
          </button>
        </div>
      ) : (
        <>
          <button
            onClick={() => setFlipped((f) => !f)}
            className="mt-6 flex min-h-[240px] w-full flex-col items-center justify-center rounded-2xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] p-8 text-center hover:border-[#3776AB]/70"
            aria-label={flipped ? "Verso do flashcard" : "Frente do flashcard — clique para virar"}
          >
            <span className="rounded bg-[#3776AB]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#3776AB]">{current.deck}</span>
            {reviews[current.id] ? <span className="mt-2 text-[11px] text-slate-500">revisado {reviews[current.id]}×</span> : null}
            <span className={`mt-4 max-w-xl ${flipped ? "text-base leading-7 text-emerald-800" : "text-xl font-bold leading-8 text-slate-50"}`}>
              {flipped ? current.back : current.front}
            </span>
            <span className="mt-6 text-xs text-slate-500">{flipped ? "Clique para voltar à pergunta" : "Clique para virar e conferir"}</span>
          </button>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              disabled={!flipped}
              onClick={() => { onMissed(current.id); moveToEnd(current.id); setFlipped(false); }}
              className="rounded-xl border border-red-500/50 bg-red-500/10 py-3 text-sm font-bold text-red-700 disabled:opacity-40"
            >
              ↩ Errei · revisar em breve
            </button>
            <button
              disabled={!flipped}
              onClick={() => { onMastered(current.id); moveToEnd(current.id); setFlipped(false); }}
              className="rounded-xl bg-[#10B981] py-3 text-sm font-bold text-white disabled:opacity-40"
            >
              ✓ Dominei {mastered.includes(current.id) ? "(revisão)" : "(+10 XP)"}
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-slate-500">
            Restam {pool.length} na fila {reviewAll ? "· modo revisão total" : ""}. Virar a carta é obrigatório antes de se autoavaliar — nada de XP sem responder.
          </p>
        </>
      )}
    </div>
  );
}
