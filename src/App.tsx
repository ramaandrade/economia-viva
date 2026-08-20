import React, { useState, useEffect } from 'react';
import { PERSONAS } from './data/personas';
import { SCENARIO_ROUNDS } from './data/scenarios';
import { 
  Persona, 
  PlayerGameState, 
  DecisionOption, 
  RoundHistoryItem, 
  StudentSubmission 
} from './types/game';
import { Header } from './components/Header';
import { PersonaSelector } from './components/PersonaSelector';
import { GameMetricsBar } from './components/GameMetricsBar';
import { DecisionRound } from './components/DecisionRound';
import { MacroDashboard } from './components/MacroDashboard';
import { InstitutionalLab } from './components/InstitutionalLab';
import { ReportModal } from './components/ReportModal';
import { PdfExportView } from './components/PdfExportView';
import { sounds } from './utils/soundEffects';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  FileText, 
  BarChart3, 
  RotateCcw, 
  CheckCircle2, 
  ArrowRight, 
  Lightbulb, 
  Scale, 
  Sparkles 
} from 'lucide-react';

export const App: React.FC = () => {
  // Navigation & Flow state
  const [currentStep, setCurrentStep] = useState<'persona' | 'playing' | 'lab' | 'finished'>('persona');
  const [currentRoundIndex, setCurrentRoundIndex] = useState<number>(0);
  
  // Game data state
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null);
  const [gameState, setGameState] = useState<PlayerGameState>({
    liquidity: 150.00,
    accumulatedDebt: 0.00,
    effectiveInterestRate: 0.0,
    dignityIndex: 85,
    socialCapitalIndex: 75,
    stressLevel: 20,
    pathDependenceRisk: 'Baixo'
  });
  const [previousGameState, setPreviousGameState] = useState<PlayerGameState | undefined>(undefined);
  const [decisionHistory, setDecisionHistory] = useState<RoundHistoryItem[]>([]);
  
  // Synthesis Lab state
  const [selectedProposals, setSelectedProposals] = useState<string[]>(['moedas-sociais', 'cooperativismo-plataforma']);
  const [synthesisAnswer, setSynthesisAnswer] = useState<string>('');

  // Modals & UI Controls
  const [isMacroOpen, setIsMacroOpen] = useState<boolean>(false);
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Toggle Mute
  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    sounds.setMuted(nextMute);
    if (!nextMute) sounds.playClick();
  };

  // Start game with selected persona
  const handleSelectPersona = (persona: Persona) => {
    sounds.playClick();
    setSelectedPersona(persona);
    const initialSt: PlayerGameState = {
      liquidity: persona.budget.initialSavings,
      accumulatedDebt: persona.budget.initialDebt,
      effectiveInterestRate: 0.0,
      dignityIndex: persona.budget.initialDignity,
      socialCapitalIndex: persona.budget.initialSocialCapital,
      stressLevel: 25,
      pathDependenceRisk: 'Baixo'
    };
    setGameState(initialSt);
    setPreviousGameState(undefined);
    setDecisionHistory([]);
    setCurrentRoundIndex(0);
    setCurrentStep('playing');
  };

  // Calculate Path Dependence Risk based on debt and interest rate
  const calculatePathDependence = (debt: number, interest: number, dignity: number): PlayerGameState['pathDependenceRisk'] => {
    if (debt > 1000 || interest >= 25 || dignity < 30) return 'Armadilha Estrutural';
    if (debt > 500 || interest >= 14 || dignity < 50) return 'Crítico';
    if (debt > 150 || interest > 0) return 'Moderado';
    return 'Baixo';
  };

  // Confirm a decision in a round
  const handleConfirmDecision = (option: DecisionOption, rationale: string) => {
    const currentRound = SCENARIO_ROUNDS[currentRoundIndex];
    setPreviousGameState({ ...gameState });

    // Apply financial and dignity deltas
    const newLiquidity = gameState.liquidity + option.impact.liquidityChange;
    const newDebt = gameState.accumulatedDebt + option.impact.debtChange;
    const newInterestRate = option.impact.interestRateMonthly > 0 ? option.impact.interestRateMonthly : gameState.effectiveInterestRate;
    const newDignity = Math.max(0, Math.min(100, gameState.dignityIndex + option.impact.dignityChange));
    const newSocialCapital = Math.max(0, Math.min(100, gameState.socialCapitalIndex + option.impact.socialCapitalChange));
    const newStress = Math.max(0, Math.min(100, 100 - newDignity + (newDebt > 0 ? 30 : 0)));
    const newPathRisk = calculatePathDependence(newDebt, newInterestRate, newDignity);

    const nextState: PlayerGameState = {
      liquidity: newLiquidity,
      accumulatedDebt: newDebt,
      effectiveInterestRate: newInterestRate,
      dignityIndex: newDignity,
      socialCapitalIndex: newSocialCapital,
      stressLevel: newStress,
      pathDependenceRisk: newPathRisk
    };

    setGameState(nextState);

    // Record decision history
    const historyItem: RoundHistoryItem = {
      roundNumber: currentRound.roundNumber,
      scenarioTitle: currentRound.title,
      chosenOptionId: option.id,
      chosenOptionTitle: option.title,
      studentRationale: rationale,
      stateBefore: { ...gameState },
      stateAfter: nextState,
      tooltipSummary: option.tooltipContent
    };

    setDecisionHistory(prev => [...prev, historyItem]);

    // Check if more rounds or advance to Lab
    if (currentRoundIndex + 1 < SCENARIO_ROUNDS.length) {
      setCurrentRoundIndex(prev => prev + 1);
    } else {
      sounds.playSuccess();
      setCurrentStep('lab');
    }
  };

  // Finish Synthesis Lab
  const handleFinishLab = (proposals: string[], answer: string) => {
    setSelectedProposals(proposals);
    setSynthesisAnswer(answer);
    setCurrentStep('finished');
    
    // Confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // Confetti fallback
    }
  };

  // Reset simulation
  const handleReset = () => {
    sounds.playClick();
    setSelectedPersona(null);
    setCurrentStep('persona');
    setCurrentRoundIndex(0);
    setDecisionHistory([]);
    setPreviousGameState(undefined);
  };

  const activeRound = SCENARIO_ROUNDS[currentRoundIndex];

  const currentSubmission: StudentSubmission = {
    studentName: 'Discente de Economia',
    institutionName: 'Ensino Superior',
    disciplineName: 'Economia Institucional',
    selectedPersona: selectedPersona || PERSONAS[0],
    decisionTree: decisionHistory,
    finalState: gameState,
    selectedProposals,
    synthesisAnswer,
    submittedAt: new Date().toLocaleString('pt-BR')
  };

  return (
    <div className="min-h-screen flex flex-col justify-between text-slate-100 selection:bg-emerald-500 selection:text-white">
      
      {/* Printable View (only visible when window.print() is called) */}
      <PdfExportView submission={currentSubmission} />

      {/* Main App Container */}
      <div className="no-print">
        <Header
          currentStep={currentStep}
          currentRound={currentRoundIndex + 1}
          totalRounds={SCENARIO_ROUNDS.length}
          selectedPersona={selectedPersona}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onOpenMacro={() => {
            sounds.playClick();
            setIsMacroOpen(true);
          }}
          onOpenReport={() => {
            sounds.playClick();
            setIsReportOpen(true);
          }}
          onResetGame={handleReset}
          onGoToLab={selectedPersona ? () => setCurrentStep('lab') : undefined}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          
          {/* STEP 1: Select Persona */}
          {currentStep === 'persona' && (
            <PersonaSelector onSelectPersona={handleSelectPersona} />
          )}

          {/* STEP 2: Playing Rounds */}
          {currentStep === 'playing' && selectedPersona && activeRound && (
            <div className="space-y-6 animate-fade-in">
              <GameMetricsBar state={gameState} previousState={previousGameState} />
              
              <DecisionRound
                round={activeRound}
                persona={selectedPersona}
                currentState={gameState}
                onConfirmDecision={handleConfirmDecision}
              />
            </div>
          )}

          {/* STEP 3: Institutional Lab */}
          {currentStep === 'lab' && selectedPersona && (
            <div className="space-y-6 animate-fade-in">
              <GameMetricsBar state={gameState} previousState={previousGameState} />
              <InstitutionalLab
                persona={selectedPersona}
                finalState={gameState}
                onFinishLab={handleFinishLab}
              />
            </div>
          )}

          {/* STEP 4: Finished Overview */}
          {currentStep === 'finished' && selectedPersona && (
            <div className="max-w-4xl mx-auto py-8 animate-fade-in space-y-8">
              
              <div className="glass-panel-glow-emerald rounded-3xl p-8 text-center space-y-4 border border-emerald-500/40">
                <div className="inline-flex p-4 rounded-2xl bg-emerald-950 text-emerald-400 border border-emerald-700 shadow-lg">
                  <Trophy className="w-10 h-10" />
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Simulação Concluída com Sucesso!
                </h1>

                <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
                  Você completou as 3 rodadas de choques socioeconômicos e formulou a síntese institucional para 
                  <strong className="text-emerald-400"> {selectedPersona.name}</strong>.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <button
                    onClick={() => {
                      sounds.playSuccess();
                      setIsReportOpen(true);
                    }}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-xl shadow-emerald-950 flex items-center gap-2 transition-all active:scale-95"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Gerar / Baixar Relatório em PDF</span>
                  </button>

                  <button
                    onClick={() => {
                      sounds.playClick();
                      setIsMacroOpen(true);
                    }}
                    className="px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-semibold flex items-center gap-2 transition-all active:scale-95"
                  >
                    <BarChart3 className="w-4 h-4 text-indigo-400" />
                    <span>Ver Painel Macro (VaR)</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white text-sm font-semibold flex items-center gap-2 transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Simular Outra Persona</span>
                  </button>
                </div>
              </div>

              {/* Final Indicators Review */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  Balanço Consolidado da Família
                </h3>
                <GameMetricsBar state={gameState} />
              </div>

            </div>
          )}

        </main>
      </div>

      {/* Footer */}
      <footer className="w-full border-t border-slate-900 bg-slate-950/80 py-4 text-center text-xs text-slate-500 no-print">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Economia Viva & Cidadania Financeira — Baseado no PRD v1.0</span>
          <span>Fundamentação: Nova Economia Institucional, Custos de Transação & Path Dependence</span>
        </div>
      </footer>

      {/* Global Modals */}
      {selectedPersona && (
        <>
          <MacroDashboard
            isOpen={isMacroOpen}
            onClose={() => setIsMacroOpen(false)}
            persona={selectedPersona}
            currentState={gameState}
          />

          <ReportModal
            isOpen={isReportOpen}
            onClose={() => setIsReportOpen(false)}
            persona={selectedPersona}
            decisionTree={decisionHistory}
            finalState={gameState}
            selectedProposals={selectedProposals}
            synthesisAnswer={synthesisAnswer}
          />
        </>
      )}

    </div>
  );
};

export default App;
