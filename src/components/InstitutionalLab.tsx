import React, { useState } from 'react';
import { INSTITUTIONAL_PROPOSALS } from '../data/institutionalProposals';
import { InstitutionalProposal, PlayerGameState, Persona } from '../types/game';
import { 
  Lightbulb, 
  Sparkles, 
  Coins, 
  ShieldAlert, 
  Share2, 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  Scale, 
  Send,
  Sliders,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface InstitutionalLabProps {
  persona: Persona;
  finalState: PlayerGameState;
  onFinishLab: (selectedProposals: string[], synthesisAnswer: string) => void;
}

export const InstitutionalLab: React.FC<InstitutionalLabProps> = ({
  persona,
  finalState,
  onFinishLab
}) => {
  const [selectedProposalIds, setSelectedProposalIds] = useState<string[]>(['moedas-sociais', 'cooperativismo-plataforma']);
  const [synthesisAnswer, setSynthesisAnswer] = useState<string>('');
  const [activeDetailProposal, setActiveDetailProposal] = useState<InstitutionalProposal | null>(INSTITUTIONAL_PROPOSALS[0]);

  const toggleProposal = (id: string) => {
    sounds.playDecisionSelect();
    if (selectedProposalIds.includes(id)) {
      if (selectedProposalIds.length > 1) {
        setSelectedProposalIds(selectedProposalIds.filter(item => item !== id));
      }
    } else {
      setSelectedProposalIds([...selectedProposalIds, id]);
    }
  };

  // Calculate aggregated simulated projection
  const activeProposals = INSTITUTIONAL_PROPOSALS.filter(p => selectedProposalIds.includes(p.id));
  const avgRetention = Math.round(activeProposals.reduce((acc, p) => acc + p.simulatedStats.localRetentionRate, 0) / activeProposals.length);
  const avgInterestReduction = Math.round(activeProposals.reduce((acc, p) => acc + p.simulatedStats.interestReduction, 0) / activeProposals.length);
  const totalMultiplier = (activeProposals.reduce((acc, p) => acc + p.simulatedStats.solidarityMultiplier, 0) / activeProposals.length).toFixed(1);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Coins': return <Coins className="w-5 h-5 text-amber-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-blue-400" />;
      case 'Share2': return <Share2 className="w-5 h-5 text-emerald-400" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-indigo-400" />;
      default: return <Lightbulb className="w-5 h-5 text-amber-400" />;
    }
  };

  const handleComplete = () => {
    sounds.playSuccess();
    onFinishLab(selectedProposalIds, synthesisAnswer);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      
      {/* Top Banner */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 mb-8 border-l-4 border-l-amber-500 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-3 relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800/80 text-amber-400 text-xs font-semibold">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Módulo de Síntese Crítica • Laboratório de Formulação Institucional</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Como redesenhar a tecnologia financeira a favor da cidadania popular?
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Após vivenciar os choques e custos de transação enfrentados por <strong>{persona.name}</strong>, 
            formule alternativas institucionais para substituir algoritmos predatórios e juros usurários por infraestruturas públicas, moedas sociais e cooperativas de dados.
          </p>
        </div>
      </div>

      {/* Main Grid: Proposals on Left, Simulation/Detail on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* Left 7 cols: 4 Institutional Proposals */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-400" />
            Selecione as Inovações Institucionais do seu Pacote de Políticas:
          </h3>

          <div className="space-y-3">
            {INSTITUTIONAL_PROPOSALS.map((proposal) => {
              const isChecked = selectedProposalIds.includes(proposal.id);
              const isDetail = activeDetailProposal?.id === proposal.id;

              return (
                <div
                  key={proposal.id}
                  onClick={() => {
                    setActiveDetailProposal(proposal);
                    sounds.playClick();
                  }}
                  className={`cursor-pointer rounded-xl p-4 transition-all duration-200 border relative ${
                    isDetail 
                      ? 'bg-slate-900 border-emerald-500 ring-1 ring-emerald-500/40' 
                      : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    
                    {/* Checkbox trigger */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleProposal(proposal.id);
                      }}
                      className={`p-1.5 rounded-lg border flex-shrink-0 transition-colors mt-0.5 ${
                        isChecked 
                          ? 'bg-emerald-600 border-emerald-500 text-white shadow-md' 
                          : 'bg-slate-900 border-slate-700 text-transparent hover:border-slate-500'
                      }`}
                      title={isChecked ? 'Remover do Pacote' : 'Incluir no Pacote'}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>

                    {/* Icon */}
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex-shrink-0">
                      {getIcon(proposal.iconName)}
                    </div>

                    {/* Content */}
                    <div className="flex-grow space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                          {proposal.category}
                        </span>
                        {isChecked && (
                          <span className="text-[10px] bg-emerald-950 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-800">
                            Ativo na Simulação
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-white">{proposal.title}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {proposal.shortDescription}
                      </p>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 5 cols: Projected Impact Engine & Detail */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Simulated Impact Box */}
          <div className="glass-panel-glow-emerald rounded-2xl p-5 border border-emerald-900/60 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white">
                Projeção Sistêmica do Pacote Selecionado
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Retenção de Riqueza</span>
                <span className="text-xl font-mono font-extrabold text-emerald-400">+{avgRetention}%</span>
                <span className="text-[9px] text-slate-500 block">no comércio local</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Queda de Juros</span>
                <span className="text-xl font-mono font-extrabold text-indigo-400">-{avgInterestReduction}%</span>
                <span className="text-[9px] text-slate-500 block">spreads abusivos</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Multiplicador</span>
                <span className="text-xl font-mono font-extrabold text-amber-400">{totalMultiplier}x</span>
                <span className="text-[9px] text-slate-500 block">capital solidário</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-tight">
              A combinação das políticas institucionais rompe o <em>path dependence</em> e estabelece soberania monetária e tecnológica para as famílias da periferia.
            </p>
          </div>

          {/* Detailed Selected Proposal Mechanics */}
          {activeDetailProposal && (
            <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-3 animate-fade-in">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 border-b border-slate-800 pb-2">
                <Scale className="w-4 h-4" />
                <span>Mecanismo Institucional: {activeDetailProposal.title}</span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {activeDetailProposal.fullMechanism}
              </p>

              <div className="space-y-2 pt-1">
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300">
                  <strong className="text-emerald-400">Custos de Transação:</strong> {activeDetailProposal.institutionalImpact.transactionCosts}
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300">
                  <strong className="text-amber-400">Ruptura de Path Dependence:</strong> {activeDetailProposal.institutionalImpact.pathDependenceBreak}
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Synthesis Formulation Area */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 mb-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <FileCheck className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="text-base font-bold text-white">
              Formulações de Intervenção do Estudante
            </h3>
            <p className="text-xs text-slate-400">
              Redija a sua síntese conceitual articulando os aprendizados da simulação com a Economia Institucional.
            </p>
          </div>
        </div>

        <textarea
          value={synthesisAnswer}
          onChange={(e) => setSynthesisAnswer(e.target.value)}
          placeholder="Ex: Para redesenhar a tecnologia financeira a favor da cidadania popular, é imperativo instituir moedas sociais digitais integradas a cooperativas de plataforma, reduzindo a assimetria algorítmica e garantindo microcobertura paramétrica contra choques de renda..."
          rows={4}
          className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-xs sm:text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors leading-relaxed"
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-xs text-slate-400">
            <span>Propostas Selecionadas: <strong className="text-emerald-400 font-mono">{selectedProposalIds.length}</strong> de {INSTITUTIONAL_PROPOSALS.length}</span>
          </div>

          <button
            onClick={handleComplete}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-emerald-950 transition-all transform hover:-translate-y-0.5 active:scale-95"
          >
            <span>Concluir Simulação & Gerar Relatório</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
