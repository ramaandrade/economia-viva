import React from 'react';
import { 
  Building2, 
  Volume2, 
  VolumeX, 
  BookOpen, 
  RotateCcw, 
  FileText, 
  BarChart3, 
  Lightbulb, 
  Sparkles 
} from 'lucide-react';
import { Persona } from '../types/game';

interface HeaderProps {
  currentStep: 'intro' | 'persona' | 'playing' | 'lab' | 'finished';
  currentRound: number;
  totalRounds: number;
  selectedPersona: Persona | null;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenMacro: () => void;
  onOpenReport: () => void;
  onResetGame: () => void;
  onGoToLab?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentStep,
  currentRound,
  totalRounds,
  selectedPersona,
  isMuted,
  onToggleMute,
  onOpenMacro,
  onOpenReport,
  onResetGame,
  onGoToLab
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-lg bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent">
                Economia Viva
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/60">
                PRD v1.0
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Simulador sob a Perspectiva da Economia Institucional
            </p>
          </div>
        </div>

        {/* Center Progress / Persona Pill */}
        <div className="hidden md:flex items-center gap-4">
          {selectedPersona && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300 shadow-inner">
              <span className="text-base">{selectedPersona.avatar}</span>
              <span className="font-semibold text-slate-200">{selectedPersona.name}</span>
              <span className="text-slate-500">•</span>
              <span className="text-emerald-400 font-mono">
                R$ {selectedPersona.budget.monthlyIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}/mês
              </span>
            </div>
          )}

          {currentStep === 'playing' && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-xs text-indigo-300">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Rodada <strong>{currentRound}</strong> de {totalRounds}</span>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Macro Dashboard Button */}
          <button
            onClick={onOpenMacro}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white transition-all shadow-sm active:scale-95"
            title="Comparativo Macro: VaR Corporativo vs Gestão Popular"
          >
            <BarChart3 className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Painel Macro (VaR)</span>
          </button>

          {/* Synthesis Lab Shortcut if playing or finished */}
          {(currentStep === 'playing' || currentStep === 'lab' || currentStep === 'finished') && onGoToLab && (
            <button
              onClick={onGoToLab}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all active:scale-95 ${
                currentStep === 'lab'
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : 'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-slate-200'
              }`}
              title="Laboratório de Inovação Institucional"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Laboratório</span>
            </button>
          )}

          {/* Academic Report Modal / PDF */}
          {(currentStep === 'playing' || currentStep === 'lab' || currentStep === 'finished') && (
            <button
              onClick={onOpenReport}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 transition-all active:scale-95"
              title="Exportar Relatório Pedagógico para Avaliação"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Relatório PDF</span>
            </button>
          )}

          {/* Mute Toggle */}
          <button
            onClick={onToggleMute}
            className="p-2 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-900 transition-colors"
            title={isMuted ? 'Ativar Efeitos Sonoros' : 'Silenciar'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          {/* Reset / Restart */}
          {currentStep !== 'intro' && currentStep !== 'persona' && (
            <button
              onClick={onResetGame}
              className="p-2 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-900 transition-colors"
              title="Reiniciar Simulação"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
