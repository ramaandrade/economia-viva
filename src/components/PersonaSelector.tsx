import React, { useState } from 'react';
import { PERSONAS } from '../data/personas';
import { Persona } from '../types/game';
import { 
  Users, 
  ArrowRight, 
  ShieldAlert, 
  Scale, 
  Cpu, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2,
  PieChart as PieIcon,
  Info
} from 'lucide-react';

interface PersonaSelectorProps {
  onSelectPersona: (persona: Persona) => void;
}

export const PersonaSelector: React.FC<PersonaSelectorProps> = ({ onSelectPersona }) => {
  const [selectedId, setSelectedId] = useState<'francisca' | 'marcos'>('francisca');
  const [activeTab, setActiveTab] = useState<'overview' | 'inelastic' | 'institutional'>('overview');

  const selectedPersona = PERSONAS.find(p => p.id === selectedId)!;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      
      {/* Intro Theoretical Banner */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 mb-10 border-l-4 border-l-emerald-500 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-xs font-semibold">
              <Scale className="w-3.5 h-3.5" />
              <span>Fundamentação na Economia Institucional e Crítica Tecnológica</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Gestão de Risco na Vulnerabilidade Social
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Enquanto o mundo corporativo gerencia volatilidade com modelos estocásticos de 
              <span className="text-emerald-400 font-medium"> Value at Risk (VaR)</span> e garantias do Banco Central, 
              famílias vulneráveis operam na fronteira biológica da subsistência, sujeitas a custos de transação desproporcionais e armadilhas de juros.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto text-xs">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                <Scale className="w-3.5 h-3.5" />
                <span>Custos de Transação</span>
              </div>
              <p className="text-[11px] text-slate-400">Pobres pagam proporcionalmente os maiores spreads bancários.</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold mb-1">
                <TrendingDown className="w-3.5 h-3.5" />
                <span>Path Dependence</span>
              </div>
              <p className="text-[11px] text-slate-400">Falta de garantias aprisiona famílias em juros compostos.</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300">
              <div className="flex items-center gap-1.5 text-indigo-400 font-bold mb-1">
                <Cpu className="w-3.5 h-3.5" />
                <span>Assimetria Algorítmica</span>
              </div>
              <p className="text-[11px] text-slate-400">FinTechs e Big Techs transferem riscos e extraem valor.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Step Heading */}
      <div className="text-center mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
          Selecione a Persona Didática para Simulação
        </h2>
        <p className="text-sm text-slate-400">
          Você assumirá a gestão financeira e as decisões institucionais da família ao longo das rodadas de choques.
        </p>
      </div>

      {/* Persona Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {PERSONAS.map((persona) => {
          const isSelected = persona.id === selectedId;
          return (
            <div
              key={persona.id}
              onClick={() => setSelectedId(persona.id)}
              className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 relative border ${
                isSelected
                  ? 'glass-panel-glow-emerald border-emerald-500 scale-[1.01]'
                  : 'glass-panel hover:border-slate-700 opacity-80 hover:opacity-100'
              }`}
            >
              {isSelected && (
                <div className="absolute top-4 right-4 flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-600/60">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Selecionado</span>
                </div>
              )}

              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl p-3 bg-slate-900 rounded-2xl border border-slate-800 shadow-inner">
                  {persona.avatar}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{persona.name}</h3>
                  <p className="text-xs text-emerald-400 font-medium">{persona.role}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Renda Mensal: <strong className="text-white font-mono">R$ {persona.budget.monthlyIncome.toFixed(2)}</strong>
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 mb-4 line-clamp-2">
                {persona.description}
              </p>

              {/* Progress Inelastic Bar */}
              <div className="space-y-1.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-400">Comprometimento Inelástico:</span>
                  <span className="text-rose-400 font-bold font-mono">
                    {persona.budget.inelasticPercentage}% (R$ {persona.budget.totalInelastic.toFixed(2)})
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-amber-500 to-rose-500 h-full rounded-full"
                    style={{ width: `${persona.budget.inelasticPercentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Margem Livre: R$ {(persona.budget.monthlyIncome - persona.budget.totalInelastic).toFixed(2)}</span>
                  <span>Reserva: R$ {persona.budget.initialSavings.toFixed(2)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Persona Deep Dive Drawer / Tabs */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 mb-8">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-5">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'overview'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Visão Geral e Vulnerabilidades
          </button>
          <button
            onClick={() => setActiveTab('inelastic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'inelastic'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Estrutura Orçamentária Detalhada
          </button>
          <button
            onClick={() => setActiveTab('institutional')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'institutional'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Diagnóstico Institucional
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                Fatores Críticos de Vulnerabilidade
              </h4>
              <ul className="space-y-2">
                {selectedPersona.vulnerabilityFactors.map((factor, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400 mt-1.5 flex-shrink-0" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-indigo-400" />
                Risco de Volatilidade & Choques
              </h4>
              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                {selectedPersona.volatilityDescription}
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 block text-[11px]">Dignidade Inicial</span>
                  <strong className="text-emerald-400 font-mono text-sm">{selectedPersona.budget.initialDignity}%</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 block text-[11px]">Capital Social Vicinal</span>
                  <strong className="text-indigo-400 font-mono text-sm">{selectedPersona.budget.initialSocialCapital}%</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Inelastic budget */}
        {activeTab === 'inelastic' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            <div>
              <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-emerald-400" />
                Composição de Receitas
              </h4>
              <div className="space-y-2">
                {selectedPersona.budget.incomeSources.map((source, i) => (
                  <div key={i} className="flex justify-between items-center p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                    <span className="text-slate-300">{source.name}</span>
                    <span className="font-mono font-bold text-emerald-400">R$ {source.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-rose-400" />
                Despesas Inelásticas (Custos de Vida Biológicos)
              </h4>
              <div className="space-y-2">
                {selectedPersona.budget.inelasticExpenses.map((expense, i) => (
                  <div key={i} className="flex justify-between items-center p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                    <span className="text-slate-300">{expense.name}</span>
                    <span className="font-mono font-bold text-rose-400">R$ {expense.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Institutional critique */}
        {activeTab === 'institutional' && (
          <div className="animate-fade-in p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-3">
            <div className="flex items-center gap-2 text-indigo-400 font-bold">
              <Info className="w-4 h-4" />
              <span>Análise sob a Perspectiva da Nova Economia Institucional (NEI)</span>
            </div>
            <p>{selectedPersona.institutionalCritique}</p>
          </div>
        )}

      </div>

      {/* Start Button */}
      <div className="flex justify-center">
        <button
          onClick={() => onSelectPersona(selectedPersona)}
          className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold text-base shadow-xl shadow-emerald-950/50 hover:shadow-emerald-900/80 transition-all transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
        >
          <span>Iniciar Simulação com {selectedPersona.name}</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  );
};
