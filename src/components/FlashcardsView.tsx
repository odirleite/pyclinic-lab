import React, { useMemo, useState } from 'react';
import { BookOpen, Check, RotateCw, X } from 'lucide-react';
import type { Flashcard, FlashcardReviewState } from '../types';

interface FlashcardsViewProps {
  cards: Flashcard[];
  reviewStates: Record<string, FlashcardReviewState>;
  onReviewCard: (cardId: string, mastered: boolean) => void;
}

type CategoryFilter = 'Todas' | Flashcard['category'];

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  cards,
  reviewStates,
  onReviewCard,
}) => {
  const [category, setCategory] = useState<CategoryFilter>('Todas');
  const [onlyDue, setOnlyDue] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [cursor, setCursor] = useState(0);

  const now = Date.now();

  const filteredCards = useMemo(() => {
    return cards.filter((c) => {
      if (category !== 'Todas' && c.category !== category) return false;
      if (onlyDue) {
        const st = reviewStates[c.id];
        if (st && st.nextReviewAt > now) return false;
      }
      return true;
    });
  }, [cards, category, onlyDue, reviewStates, now]);

  const safeIndex = filteredCards.length > 0 ? cursor % filteredCards.length : 0;
  const currentCard = filteredCards[safeIndex];

  const masteredTotal = cards.filter((c) => reviewStates[c.id]?.status === 'mastered').length;
  const dueTotal = cards.filter((c) => {
    const st = reviewStates[c.id];
    return !st || st.nextReviewAt <= now;
  }).length;

  const handleAnswer = (mastered: boolean) => {
    if (!currentCard) return;
    onReviewCard(currentCard.id, mastered);
    setFlipped(false);
    setCursor((c) => c + 1);
  };

  const categories: CategoryFilter[] = ['Todas', 'Lógica', 'Sintaxe Python', 'Indicadores CMMS'];

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 space-y-5">
      {/* Summary Header */}
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#F1F5F9] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#06B6D4]" />
            Flashcards com Repetição Espaçada
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Revise conceitos-chave de Lógica, Sintaxe Python e KPIs CMMS para fixar na memória de longo prazo.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B]">
            <span className="text-slate-400">Para revisar agora: </span>
            <span className="font-mono font-bold text-[#F59E0B]">{dueTotal}</span>
          </div>
          <div className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B]">
            <span className="text-slate-400">Dominados: </span>
            <span className="font-mono font-bold text-[#10B981]">
              {masteredTotal}/{cards.length}
            </span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setCursor(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                category === cat
                  ? 'bg-[#06B6D4]/20 border-[#06B6D4] text-[#06B6D4]'
                  : 'bg-[#111827] border-[#1E293B] text-slate-300 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyDue}
            onChange={(e) => {
              setOnlyDue(e.target.checked);
              setCursor(0);
              setFlipped(false);
            }}
            className="rounded border-[#1E293B] bg-[#0B1120] accent-[#06B6D4]"
          />
          Mostrar apenas pendentes de revisão
        </label>
      </div>

      {/* Card Stage */}
      {currentCard ? (
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between text-xs">
            <span className="px-2.5 py-0.5 rounded bg-[#06B6D4]/15 text-[#06B6D4] border border-[#06B6D4]/30 font-medium">
              {currentCard.category}
            </span>
            <span className="font-mono text-slate-400">
              Cartão {safeIndex + 1} de {filteredCards.length}
            </span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[220px] rounded-xl border border-[#1E293B] bg-[#0B1120] p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#06B6D4]/50 transition-colors select-none"
          >
            {!flipped ? (
              <div className="space-y-3 max-w-xl">
                <div className="text-[11px] uppercase tracking-wider text-slate-500">
                  Pergunta (clique para revelar)
                </div>
                <p className="text-base sm:text-lg font-semibold text-[#F1F5F9] leading-relaxed">
                  {currentCard.front}
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-w-xl">
                <div className="text-[11px] uppercase tracking-wider text-[#10B981]">
                  Resposta Técnica
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {currentCard.back}
                </p>
                {currentCard.codeSnippet && (
                  <pre className="p-3 rounded-lg bg-[#111827] border border-[#1E293B] font-mono text-xs text-cyan-200 text-left overflow-x-auto">
                    {currentCard.codeSnippet}
                  </pre>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setFlipped((f) => !f)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1E293B] bg-[#0B1120] hover:border-[#06B6D4]/50 text-xs font-medium text-slate-200"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>{flipped ? 'Ver Pergunta' : 'Virar Cartão'}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => handleAnswer(false)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/15 hover:bg-[#F59E0B]/25 text-xs font-semibold text-[#F59E0B] transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Errei / Revisar em breve (+5 XP)</span>
              </button>
              <button
                onClick={() => handleAnswer(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#10B981] hover:bg-emerald-400 text-xs font-bold text-[#0B1120] transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>Dominei (+15 XP)</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-[#10B981]/40 bg-[#111827] p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-[#10B981]">
            Parabéns! Todos os cartões desta seleção estão em dia.
          </p>
          <p className="text-xs text-slate-400">
            Desmarque &quot;Mostrar apenas pendentes&quot; se quiser revisar novamente livremente.
          </p>
        </div>
      )}
    </div>
  );
};
