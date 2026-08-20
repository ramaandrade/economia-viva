import React from 'react';
import { DecisionOption } from '../types/game';
import { 
  BookOpen, 
  HelpCircle, 
  X, 
  Scale, 
  Cpu, 
  ShieldCheck, 
  GraduationCap, 
  CheckCircle2 
} from 'lucide-react';

interface TooltipGuideProps {
  option: DecisionOption;
  isOpen: boolean;
  onClose: () => void;
}

export const TooltipGuide: React.FC<TooltipGuideProps> = ({ option, isOpen, onClose }) => {
  if (!isOpen) return null;

  const getCategoryIcon = () => {
    switch (option.tooltipCategory) {
      case 'Institucional':
        return <Scale className="w-5 h-5 text-emerald-400" />;
      case 'Assimetria Tecnológica':
        return <Cpu className="w-5 h-5 text-indigo-400" />;
      case 'Política Pública':
        return <ShieldCheck className="w-5 h-5 text-blue-400" />;
      case 'Custos de Transação':
        return <GraduationCap className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div 
        className="w-full max-w-2xl glass-panel-glow-emerald rounded-2xl p-6 sm:p-7 border border-slate-700 shadow-2xl relative animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          title="Fechar Guia"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            {getCategoryIcon()}
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              {option.tooltipCategory} • Guia Crítico Pedagógico
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              {option.tooltipTitle}
            </h3>
          </div>
        </div>

        {/* Option Reminder */}
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 mb-5">
          <span className="text-[10px] text-slate-400 uppercase font-semibold block mb-0.5">
            Opção Analisada:
          </span>
          <p className="text-xs sm:text-sm font-semibold text-slate-200">
            [{option.id}] {option.title}
          </p>
        </div>

        {/* Theoretical Explanation */}
        <div className="space-y-4 mb-6">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-emerald-900/40 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-2">
            <p>{option.tooltipContent}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              Fundamentos da Economia Institucional
            </h4>
            <div className="space-y-2">
              {option.theoreticalKeypoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex justify-end pt-2 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-lg shadow-emerald-950 transition-all active:scale-95"
          >
            Entendido, Voltar à Decisão
          </button>
        </div>

      </div>
    </div>
  );
};
