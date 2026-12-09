import { useMemo, useRef } from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onRunShortcut?: () => void;
  disabled?: boolean;
}

export default function CodeEditor({ value, onChange, onRunShortcut, disabled }: Props) {
  const taRef = useRef<HTMLTextAreaElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const lineCount = useMemo(() => value.split("\n").length, [value]);

  const syncScroll = () => {
    if (taRef.current && linesRef.current) linesRef.current.scrollTop = taRef.current.scrollTop;
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      onRunShortcut?.();
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.currentTarget;
      const { selectionStart: s, selectionEnd: en } = ta;
      const next = value.slice(0, s) + "    " + value.slice(en);
      onChange(next);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = s + 4;
      });
    }
  };

  return (
    <div className="flex overflow-hidden rounded-xl border-2 border-[#3776AB] bg-[#0E2A47] shadow-[0_2px_10px_rgba(11,46,79,0.18)]">
      <div
        ref={linesRef}
        aria-hidden
        className="select-none overflow-hidden border-r border-[#1D4E79] bg-[#0B2E4F] py-3 pr-2 pl-3 text-right font-mono text-[12px] leading-6 text-[#7FB3D9]"
        style={{ minWidth: 44 }}
      >
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <textarea
        ref={taRef}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onScroll={syncScroll}
        onKeyDown={onKeyDown}
        spellCheck={false}
        aria-label="Editor de código Python"
        className="min-h-[280px] w-full flex-1 resize-y bg-transparent p-3 font-mono text-[13px] leading-6 text-[#FFF6D6] caret-[#FFD43B] placeholder:text-[#7FB3D9]"
        placeholder="# 🐍 Escreva seu código Python aqui…  (Ctrl+Enter valida)"
      />
    </div>
  );
}
