export type PersonaId = 'francisca' | 'marcos';

export interface PersonaBudget {
  monthlyIncome: number;
  incomeSources: { name: string; amount: number }[];
  inelasticExpenses: { name: string; amount: number }[];
  totalInelastic: number;
  inelasticPercentage: number;
  initialSavings: number;
  initialDebt: number;
  initialDignity: number; // 0 - 100
  initialSocialCapital: number; // 0 - 100
}

export interface Persona {
  id: PersonaId;
  name: string;
  role: string;
  avatar: string;
  description: string;
  budget: PersonaBudget;
  volatilityDescription: string;
  vulnerabilityFactors: string[];
  institutionalCritique: string;
}

export interface ChoiceImpact {
  liquidityChange: number; // immediate R$ delta
  debtChange: number; // additional debt R$
  interestRateMonthly: number; // % monthly
  dignityChange: number; // -100 to +100
  socialCapitalChange: number; // -100 to +100
  longTermRiskSummary: string;
}

export interface DecisionOption {
  id: 'A' | 'B' | 'C';
  title: string;
  actionText: string;
  badge: string;
  badgeColor: 'rose' | 'amber' | 'emerald' | 'blue' | 'purple';
  impact: ChoiceImpact;
  tooltipTitle: string;
  tooltipCategory: 'Institucional' | 'Assimetria Tecnológica' | 'Política Pública' | 'Custos de Transação';
  tooltipContent: string;
  theoreticalKeypoints: string[];
}

export interface ScenarioRound {
  roundNumber: number;
  title: string;
  subtitle: string;
  narrative: string;
  shockDetails: {
    eventTitle: string;
    immediateCost: number;
    description: string;
    affectedArea: string;
  };
  options: DecisionOption[];
  macroContextComparison: {
    corporateResponse: string;
    popularResponse: string;
    institutionalAsymmetry: string;
  };
}

export interface RoundHistoryItem {
  roundNumber: number;
  scenarioTitle: string;
  chosenOptionId: 'A' | 'B' | 'C';
  chosenOptionTitle: string;
  studentRationale: string;
  stateBefore: PlayerGameState;
  stateAfter: PlayerGameState;
  tooltipSummary: string;
}

export interface PlayerGameState {
  liquidity: number;
  accumulatedDebt: number;
  effectiveInterestRate: number;
  dignityIndex: number; // 0 - 100
  socialCapitalIndex: number; // 0 - 100
  stressLevel: number; // 0 - 100
  pathDependenceRisk: 'Baixo' | 'Moderado' | 'Crítico' | 'Armadilha Estrutural';
}

export interface InstitutionalProposal {
  id: string;
  title: string;
  category: string;
  iconName: string;
  shortDescription: string;
  fullMechanism: string;
  institutionalImpact: {
    transactionCosts: string;
    pathDependenceBreak: string;
    liquidityRetention: string;
    dignityBoost: string;
  };
  simulatedStats: {
    localRetentionRate: number; // %
    interestReduction: number; // %
    solidarityMultiplier: number; // x
  };
}

export interface StudentSubmission {
  studentName: string;
  institutionName: string;
  disciplineName: string;
  selectedPersona: Persona;
  decisionTree: RoundHistoryItem[];
  finalState: PlayerGameState;
  selectedProposals: string[];
  synthesisAnswer: string;
  submittedAt: string;
}
