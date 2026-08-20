import React, { useState } from 'react';
import { ScenarioRound, DecisionOption, PlayerGameState, Persona } from '../types/game';
import { TooltipGuide } from './TooltipGuide';
import { 
  AlertTriangle, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles, 
  Zap, 
  TrendingDown, 
  TrendingUp, 
  ShieldAlert,
  Flame
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface DecisionRoundProps {
  round: ScenarioRound;
  persona: Persona;
  currentState: PlayerGameState;
  onConfirmDecision: (option: DecisionOption, rationale: string) => void;
}

export const DecisionRound: React.FC<DecisionRoundProps> = ({
  round,
  persona,
  currentState,
  onConfirmDecision
}) => {
  const [selectedOption, setSelectedOption] = useState<DecisionOption | null>(null);
  const [studentRationale, setStudentRationale] = useState<string>('');
  const [activeTooltipOption, setActiveTooltipOption] = useState<DecisionOption | null>(null);
  const [showWarning, setShowWarning] = useState<boolean>(false);

  const handleSelectOption = (option: DecisionOption) => {
    setSelectedOption(option);
    sounds.playDecisionSelect();
    setShowWarning(false);
  };

  const handleConfirm = () => {
    if (!selectedOption) {
      setShowWarning(true);
      sounds.playWarning();
      return;
    }
    sounds.playClick();
    onConfirmDecision(selectedOption, studentRationale);
  };

  const getOptionBorderClass = (option: DecisionOption) => {
    if (selectedOption?.id === option.id) {
      if (option.badgeColor === 'rose') return 'glass-panel-glow-rose border-rose-500 ring-2 ring-rose-500/50';
      if (option.badgeColor === 'amber') return 'glass-panel-glow-amber border-amber-500 ring-2 ring-amber-500/50';
      if (option.badgeColor === 'purple') return 'border-purple-500 bg-purple-950/40 ring-2 ring-purple-500/50';
      return 'glass-panel-glow-emerald border-emerald-500 ring-2 ring-emerald-500/50';
    }
    return 'glass-panel hover:border-slate-700 hover:bg-slate-900/60';
  };

  const getBadgeClass = (color: DecisionOption['badgeColor']) => {
    switch (color) {
      case 'rose':
        return 'bg-rose-950/80 text-rose-300 border-rose-800/80';
      case 'amber':
        return 'bg-amber-950/80 text-amber-300 border-amber-800/80';
      case 'emerald':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-800/80';
      case 'purple':
        return 'bg-purple-950/80 text-purple-300 border-purple-800/80';
      default:
        return 'bg-indigo-950/80 text-indigo-300 border-indigo-800/80';
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 animate-fade-in">
      
      {/* Shock Banner */}
      <div className="glass-panel rounded-2xl p-6 mb-8 border-l-4 border-l-rose-500 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-rose-950 text-rose-400 text-[10px] font-bold uppercase tracking-wider border border-rose-800/60 flex items-center gap-1">
                <Flame className="w-3 h-3 text-rose-400" />
                Choque Exógeno do Mercado
              </span>
              <span className="text-xs text-slate-400 font-medium">{round.subtitle}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {round.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed pt-1">
              {round.narrative}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-right flex-shrink-0 min-w-[200px]">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Déficit / Custo Imediato</span>
            <span className="text-2xl font-extrabold text-rose-400 font-mono">
              - R$ {round.shockDetails.immediateCost.toFixed(2)}
            </span>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              Área: <strong className="text-slate-300">{round.shockDetails.affectedArea}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Decision Section Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Dilemas Decisórios do Aluno
          </h3>
          <p className="text-xs text-slate-400">
            Analise cada alternativa e consulte os <span className="text-emerald-400 font-semibold">Tooltips Didáticos</span> para compreender as implicações institucionais.
          </p>
        </div>
      </div>

      {/* Decision Options Grid */}
      <div className="grid grid-cols-1 gap-4 mb-8">
        {round.options.map((option) => {
          const isSelected = selectedOption?.id === option.id;
          return (
            <div
              key={option.id}
              onClick={() => handleSelectOption(option)}
              className={`cursor-pointer rounded-2xl p-5 transition-all duration-200 border relative ${getOptionBorderClass(
                option
              )}`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                
                {/* Left info */}
                <div className="space-y-2 flex-grow">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="h-7 w-7 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center font-mono font-bold text-sm text-white">
                      {option.id}
                    </span>
                    <h4 className="text-base font-bold text-white">{option.title}</h4>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getBadgeClass(option.badgeColor)}`}>
                      {option.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 pl-0 sm:pl-9">
                    {option.actionText}
                  </p>

                  {/* Impact preview pill */}
                  <div className="flex flex-wrap items-center gap-3 pl-0 sm:pl-9 pt-1 text-xs">
                    {option.impact.dignityChange !== 0 && (
                      <span className={`inline-flex items-center gap-1 font-mono font-medium ${
                        option.impact.dignityChange > 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {option.impact.dignityChange > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        Dignidade {option.impact.dignityChange > 0 ? `+${option.impact.dignityChange}` : option.impact.dignityChange}%
                      </span>
                    )}

                    {option.impact.debtChange > 0 && (
                      <span className="text-rose-400 font-mono font-medium">
                        Dívida +R$ {option.impact.debtChange.toFixed(2)} ({option.impact.interestRateMonthly}% a.m.)
                      </span>
                    )}

                    {option.impact.socialCapitalChange !== 0 && (
                      <span className="text-indigo-400 font-mono font-medium">
                        Capital Social {option.impact.socialCapitalChange > 0 ? `+${option.impact.socialCapitalChange}` : option.impact.socialCapitalChange}%
                      </span>
                    )}
                  </div>
                </div>

                {/* Right controls */}
                <div className="flex sm:flex-col items-center sm:items-end gap-2 w-full sm:w-auto justify-between sm:justify-center flex-shrink-0">
                  
                  {/* Tooltip trigger button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      sounds.playClick();
                      setActiveTooltipOption(option);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-700/80 text-indigo-300 text-xs font-semibold shadow-sm hover:text-white transition-all active:scale-95"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Tooltip Didático</span>
                  </button>

                  {/* Selected Indicator */}
                  {isSelected && (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-950 px-2 py-1 rounded-md border border-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Selecionada
                    </span>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Rationale Input Box */}
      <div className="glass-panel rounded-2xl p-5 border border-slate-800 mb-8">
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare className="w-4 h-4 text-emerald-400" />
          <h4 className="text-sm font-bold text-white">
            Justificativa Teórica do Aluno (Avaliação Docente)
          </h4>
          <span className="text-[10px] text-slate-400 font-medium">(Opcional, mas constará no relatório final)</span>
        </div>
        <p className="text-xs text-slate-400 mb-3">
          Explique como a sua escolha se relaciona com conceitos como <em>Custos de Transação, Path Dependence, Spreads Bancários ou Bens Comuns</em>.
        </p>
        <textarea
          value={studentRationale}
          onChange={(e) => setStudentRationale(e.target.value)}
          placeholder="Ex: Optei pela opção C pois fortalece as instituições informais de reciprocidade vicinal descritas por Elinor Ostrom, evitando a armadilha de juros do rotativo bancário..."
          rows={3}
          className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs sm:text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
        />
      </div>

      {/* Warning if no option selected */}
      {showWarning && (
        <div className="p-3.5 rounded-xl bg-rose-950/80 border border-rose-700 text-rose-300 text-xs mb-4 flex items-center gap-2 animate-shake">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 text-rose-400" />
          <span>Por favor, selecione uma das 3 opções de decisão acima antes de avançar a rodada.</span>
        </div>
      )}

      {/* Confirm Button */}
      <div className="flex justify-end">
        <button
          onClick={handleConfirm}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-xl shadow-emerald-950 transition-all transform hover:-translate-y-0.5 active:scale-95"
        >
          <span>Confirmar Decisão & Ver Impactos</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Pedagogical Tooltip Modal */}
      {activeTooltipOption && (
        <TooltipGuide
          option={activeTooltipOption}
          isOpen={!!activeTooltipOption}
          onClose={() => setActiveTooltipOption(null)}
        />
      )}

    </div>
  );
};
