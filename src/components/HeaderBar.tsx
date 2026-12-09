import React, { useRef } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  Cpu,
  Download,
  Layers,
  RefreshCw,
  Terminal as TerminalIcon,
  Upload,
  Wrench,
} from 'lucide-react';
import type { PythonEngineStatus } from '../types';
import { getRankInfo } from '../utils/gamification';

export type ActiveTab = 'workspace' | 'trail' | 'flashcards' | 'cmms';

interface HeaderBarProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  xp: number;
  completedCount: number;
  totalExercises: number;
  pythonStatus: PythonEngineStatus;
  pythonStatusLabel: string;
  onReloadEngine: () => void;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  activeTab,
  onChangeTab,
  xp,
  completedCount,
  totalExercises,
  pythonStatus,
  pythonStatusLabel,
  onReloadEngine,
  onExportBackup,
  onImportBackup,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const rankInfo = getRankInfo(xp);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportBackup(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const statusColor =
    pythonStatus === 'ready'
      ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40'
      : pythonStatus === 'running'
        ? 'bg-[#06B6D4]/15 text-[#06B6D4] border-[#06B6D4]/40'
        : pythonStatus === 'error'
          ? 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/40'
          : 'bg-slate-800/80 text-slate-300 border-[#1E293B]';

  const statusDot =
    pythonStatus === 'ready'
      ? 'bg-[#10B981]'
      : pythonStatus === 'running'
        ? 'bg-[#06B6D4] animate-pulse'
        : pythonStatus === 'error'
          ? 'bg-[#F59E0B]'
          : 'bg-amber-400 animate-pulse';

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'workspace', label: 'Bancada', icon: <TerminalIcon className="w-4 h-4" /> },
    { id: 'trail', label: 'Trilha (8 Módulos)', icon: <Layers className="w-4 h-4" /> },
    { id: 'flashcards', label: 'Flashcards', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'cmms', label: 'Simulador CMMS', icon: <Wrench className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#1E293B] bg-[#0B1120]/95 backdrop-blur">
      <div className="max-w-[1600px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#06B6D4]/15 border border-[#06B6D4]/40 flex items-center justify-center text-[#06B6D4]">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-[#F1F5F9]">
                PyClinic Lab
              </h1>
              <span className="hidden md:inline-block text-[11px] px-2 py-0.5 rounded bg-[#111827] border border-[#1E293B] text-[#06B6D4] font-medium">
                Engenharia Clínica & Lógica
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              {completedCount}/{totalExercises} desafios validados em Python real
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-[#111827] p-1 rounded-lg border border-[#1E293B]">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#06B6D4]/20 text-[#06B6D4] border border-[#06B6D4]/40'
                    : 'text-slate-300 hover:text-[#F1F5F9] hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Pyodide Status, Rank/XP, Backup */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Pyodide Status */}
          <div className={`flex items-center gap-2 px-2.5 py-1 rounded-md border text-xs font-medium ${statusColor}`}>
            <span className={`w-2 h-2 rounded-full ${statusDot}`} />
            <Cpu className="w-3.5 h-3.5" />
            <span>{pythonStatusLabel}</span>
            {pythonStatus === 'error' && (
              <button
                onClick={onReloadEngine}
                title="Tentar recarregar Pyodide"
                className="ml-1 hover:text-white"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Gamification Pill */}
          <div
            className="flex items-center gap-2.5 px-3 py-1 rounded-md bg-[#111827] border border-[#1E293B]"
            title={
              rankInfo.next
                ? `Faltam ${rankInfo.xpToNext} XP para ${rankInfo.next.rank}`
                : 'Patente máxima alcançada!'
            }
          >
            <Award className="w-4 h-4" style={{ color: rankInfo.current.badgeColor }} />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-[#F1F5F9]">
                  {rankInfo.current.rank}
                </span>
                <span className="text-[11px] font-mono text-[#10B981] font-semibold">
                  {xp} XP
                </span>
              </div>
              <div className="w-28 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-0.5">
                <div
                  className="h-full bg-gradient-to-r from-[#06B6D4] to-[#10B981] transition-all duration-300"
                  style={{ width: `${rankInfo.progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Backup Controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={onExportBackup}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#111827] border border-[#1E293B] hover:border-[#06B6D4]/50 text-xs text-slate-300 hover:text-[#F1F5F9] transition-colors"
              title="Exportar Backup (.json)"
            >
              <Download className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span className="hidden xl:inline">Exportar</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#111827] border border-[#1E293B] hover:border-[#10B981]/50 text-xs text-slate-300 hover:text-[#F1F5F9] transition-colors"
              title="Importar Backup (.json)"
            >
              <Upload className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="hidden xl:inline">Importar</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
