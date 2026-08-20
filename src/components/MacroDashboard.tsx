import React, { useState } from 'react';
import { MACRO_COMPARISON_DATA } from '../data/macroComparison';
import { PlayerGameState, Persona } from '../types/game';
import { 
  BarChart3, 
  X, 
  Building2, 
  Home, 
  TrendingUp, 
  ShieldAlert, 
  Scale, 
  Zap, 
  ArrowRightLeft,
  PieChart as PieIcon,
  HelpCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  Cell 
} from 'recharts';

interface MacroDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  persona: Persona | null;
  currentState: PlayerGameState | null;
}

export const MacroDashboard: React.FC<MacroDashboardProps> = ({
  isOpen,
  onClose,
  persona,
  currentState
}) => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'spreads' | 'lender'>('comparison');

  if (!isOpen) return null;

  // Chart data: Interest rate spread comparison
  const spreadData = [
    { name: 'Crédito Corporativo AAA', taxa: 1.1, label: '1,1% a.m. (Debêntures / BNDES)' },
    { name: 'Crédito Imobiliário Médio', taxa: 1.8, label: '1,8% a.m. (Com Garantia Real)' },
    { name: 'Empréstimo Consignado', taxa: 2.2, label: '2,2% a.m. (Desconto em Folha)' },
    { name: 'Microcrédito FinTech', taxa: 25.0, label: '25,0% a.m. (App Predatório)' },
    { name: 'Cheque Especial / Rotativo', taxa: 14.0, label: '14,0% a.m. (Sem Garantias)' },
    { name: 'Agiotagem Informal Periférica', taxa: 30.0, label: '30,0% a.m. (Coação Física)' }
  ];

  // Chart data: Safety net buffer comparison
  const bufferData = [
    { name: 'Conglomerado Bancário', buffer: 95, color: '#3b82f6' },
    { name: 'Empresa de Médio Porte', buffer: 65, color: '#6366f1' },
    { name: 'Família Classe Média', buffer: 45, color: '#10b981' },
    { name: persona ? persona.name : 'Trabalhador Popular', buffer: currentState ? currentState.dignityIndex : 20, color: '#f43f5e' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="w-full max-w-5xl max-h-[90vh] glass-panel-glow-emerald rounded-2xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-950/80 border border-indigo-700/80 text-indigo-400">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                Dashboard de Comparação Macroeconômica & Risco
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                VaR Corporativo (Milhões) vs. Gestão de Risco Popular
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            title="Fechar Painel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-slate-800/80 bg-slate-950/40">
          <button
            onClick={() => setActiveTab('comparison')}
            className={`px-4 py-2 text-xs font-bold rounded-t-lg transition-all border-b-2 ${
              activeTab === 'comparison'
                ? 'border-emerald-500 text-emerald-400 bg-emerald-950/30'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Comparação Estrutural Lado a Lado
          </button>
          <button
            onClick={() => setActiveTab('spreads')}
            className={`px-4 py-2 text-xs font-bold rounded-t-lg transition-all border-b-2 ${
              activeTab === 'spreads'
                ? 'border-emerald-500 text-emerald-400 bg-emerald-950/30'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Assimetria de Spreads & Juros
          </button>
          <button
            onClick={() => setActiveTab('lender')}
            className={`px-4 py-2 text-xs font-bold rounded-t-lg transition-all border-b-2 ${
              activeTab === 'lender'
                ? 'border-emerald-500 text-emerald-400 bg-emerald-950/30'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Lender of Last Resort (Socorro Estatal)
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Tab 1: Structural Side-by-Side */}
          {activeTab === 'comparison' && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Corporate Side */}
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-indigo-900/50 space-y-4">
                  <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                    <div className="p-2 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-800">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Mundo Corporativo & Big Techs</h3>
                      <p className="text-xs text-indigo-400">Value at Risk (VaR) & Blindagem Patrimonial</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {MACRO_COMPARISON_DATA.map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-slate-200 flex items-center gap-1.5">
                            <span>{item.corporateAspect.icon}</span>
                            {item.corporateAspect.title}
                          </span>
                          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800">
                            {item.corporateAspect.metricValue}
                          </span>
                        </div>
                        <p className="text-slate-400">{item.corporateAspect.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Popular Side */}
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-rose-900/50 space-y-4">
                  <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                    <div className="p-2 rounded-lg bg-rose-950 text-rose-400 border border-rose-800">
                      <Home className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Economia Popular & Periferias</h3>
                      <p className="text-xs text-rose-400">Orçamento de Subsistência & Alta Vulnerabilidade</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {MACRO_COMPARISON_DATA.map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-slate-200 flex items-center gap-1.5">
                            <span>{item.popularAspect.icon}</span>
                            {item.popularAspect.title}
                          </span>
                          <span className="text-[10px] font-mono text-rose-400 bg-rose-950 px-2 py-0.5 rounded border border-rose-800">
                            {item.popularAspect.metricValue}
                          </span>
                        </div>
                        <p className="text-slate-400">{item.popularAspect.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Tab 2: Spread Chart */}
          {activeTab === 'spreads' && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800">
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  Comparativo de Taxa de Juros Mensal (% a.m.)
                </h3>
                <p className="text-xs text-slate-400 mb-6">
                  Demonstração empírica dos custos de transação: os menores rendimentos pagam as taxas mais elevadas da economia.
                </p>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={spreadData} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
                      <XAxis type="number" unit="%" stroke="#94a3b8" />
                      <YAxis type="category" dataKey="name" stroke="#cbd5e1" tick={{ fontSize: 11 }} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                        formatter={(val: number) => [`${val.toFixed(1)}% ao mês`, 'Taxa']}
                      />
                      <Bar dataKey="taxa" radius={[0, 6, 6, 0]}>
                        {spreadData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.taxa > 10 ? '#f43f5e' : entry.taxa > 2 ? '#f59e0b' : '#10b981'} 
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Lender of Last Resort */}
          {activeTab === 'lender' && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Scale className="w-5 h-5 text-indigo-400" />
                  Assimetria Institucional: "Lender of Last Resort"
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Na teoria monetária tradicional, o Banco Central atua como <strong>Emprestador de Última Instância (Lender of Last Resort)</strong> para prevenir o colapso bancário sistêmico, fornecendo liquidez imediata sem perdas patrimoniais.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-950 border border-indigo-900/60">
                    <span className="text-xs font-bold text-indigo-400 block mb-1">Para o Capital Corporativo:</span>
                    <p className="text-xs text-slate-300">
                      Garantia de liquidez com taxa Selic ou juros subsidiados. O risco de insolvência é socializado através de injeções estatais.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950 border border-rose-900/60">
                    <span className="text-xs font-bold text-rose-400 block mb-1">Para a Família Vulnerável:</span>
                    <p className="text-xs text-slate-300">
                      Sem um colchão de seguridade universal garantido, a crise vira corte calórico, endividamento no rotativo ou coação por agiotas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-all active:scale-95"
          >
            Fechar Painel
          </button>
        </div>

      </div>
    </div>
  );
};
