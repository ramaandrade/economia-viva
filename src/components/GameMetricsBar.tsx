import React from 'react';
import { PlayerGameState } from '../types/game';
import { 
  HeartHandshake, 
  Wallet, 
  CreditCard, 
  Users, 
  AlertOctagon, 
  ShieldAlert, 
  TrendingUp, 
  TrendingDown 
} from 'lucide-react';

interface GameMetricsBarProps {
  state: PlayerGameState;
  previousState?: PlayerGameState;
}

export const GameMetricsBar: React.FC<GameMetricsBarProps> = ({ state, previousState }) => {
  // Helper to render delta indicator
  const renderDelta = (current: number, prev: number | undefined, isGoodWhenHigher = true, prefix = '', suffix = '') => {
    if (prev === undefined) return null;
    const diff = current - prev;
    if (Math.abs(diff) < 0.01) return null;

    const isPositive = diff > 0;
    const isGood = isGoodWhenHigher ? isPositive : !isPositive;

    return (
      <span className={`inline-flex items-center text-[10px] font-mono font-bold ml-1.5 ${isGood ? 'text-emerald-400' : 'text-rose-400'}`}>
        {isPositive ? '+' : ''}{prefix}{diff.toFixed(0)}{suffix}
      </span>
    );
  };

  const getDignityColor = (val: number) => {
    if (val >= 70) return 'text-emerald-400 border-emerald-500/40 bg-emerald-950/30';
    if (val >= 40) return 'text-amber-400 border-amber-500/40 bg-amber-950/30';
    return 'text-rose-400 border-rose-500/40 bg-rose-950/30 animate-pulse';
  };

  const getPathDependenceBadge = () => {
    switch (state.pathDependenceRisk) {
      case 'Baixo':
        return { label: 'Risco Baixo', bg: 'bg-emerald-950/70 border-emerald-700 text-emerald-400' };
      case 'Moderado':
        return { label: 'Risco Moderado', bg: 'bg-amber-950/70 border-amber-700 text-amber-400' };
      case 'Crítico':
        return { label: 'Risco Crítico', bg: 'bg-rose-950/70 border-rose-700 text-rose-400 animate-pulse' };
      case 'Armadilha Estrutural':
        return { label: 'Armadilha da Dívida', bg: 'bg-red-950 border-red-600 text-red-300 font-extrabold animate-bounce' };
    }
  };

  const pathBadge = getPathDependenceBadge();

  return (
    <div className="w-full glass-panel rounded-2xl p-4 sm:p-5 border border-slate-800 shadow-xl mb-6">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        
        {/* 1. Dignity Index */}
        <div className={`p-3 rounded-xl border transition-all ${getDignityColor(state.dignityIndex)}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
              <HeartHandshake className="w-3.5 h-3.5" />
              Índice de Dignidade
            </span>
            {renderDelta(state.dignityIndex, previousState?.dignityIndex, true, '', '%')}
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xl sm:text-2xl font-extrabold font-mono tracking-tight">
              {state.dignityIndex}%
            </span>
            <span className="text-[10px] text-slate-400">
              {state.dignityIndex >= 70 ? 'Preservada' : state.dignityIndex >= 40 ? 'Sob Risco' : 'Vulnerabilidade Extrema'}
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                state.dignityIndex >= 70 ? 'bg-emerald-500' : state.dignityIndex >= 40 ? 'bg-amber-500' : 'bg-rose-500'
              }`}
              style={{ width: `${Math.max(5, state.dignityIndex)}%` }}
            />
          </div>
        </div>

        {/* 2. Net Liquidity */}
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-900/60">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5 text-emerald-400" />
              Saldo de Liquidez
            </span>
            {renderDelta(state.liquidity, previousState?.liquidity, true, 'R$ ')}
          </div>
          <div className="flex items-baseline justify-between">
            <span className={`text-xl sm:text-2xl font-extrabold font-mono tracking-tight ${
              state.liquidity < 0 ? 'text-rose-400' : 'text-emerald-400'
            }`}>
              R$ {state.liquidity.toFixed(2)}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1 truncate">
            {state.liquidity > 0 ? 'Reserva imediata de caixa' : 'Déficit no fluxo mensal'}
          </p>
        </div>

        {/* 3. Accumulated Debt & Interest Rate */}
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-900/60">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-rose-400" />
              Endividamento
            </span>
            {renderDelta(state.accumulatedDebt, previousState?.accumulatedDebt, false, 'R$ ')}
          </div>
          <div className="flex items-baseline justify-between">
            <span className={`text-xl sm:text-2xl font-extrabold font-mono tracking-tight ${
              state.accumulatedDebt > 0 ? 'text-rose-400' : 'text-slate-200'
            }`}>
              R$ {state.accumulatedDebt.toFixed(2)}
            </span>
            {state.effectiveInterestRate > 0 && (
              <span className="text-[10px] text-rose-400 font-mono font-bold">
                {state.effectiveInterestRate}% a.m.
              </span>
            )}
          </div>
          <p className="text-[10px] text-slate-400 mt-1 truncate">
            {state.accumulatedDebt > 0 ? `Custo financeiro ativo` : 'Sem dívidas onerosas'}
          </p>
        </div>

        {/* 4. Social Capital */}
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-900/60">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-indigo-400" />
              Capital Social Vicinal
            </span>
            {renderDelta(state.socialCapitalIndex, previousState?.socialCapitalIndex, true, '', '%')}
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xl sm:text-2xl font-extrabold font-mono text-indigo-300 tracking-tight">
              {state.socialCapitalIndex}%
            </span>
            <span className="text-[10px] text-slate-400">
              Rede de Apoio
            </span>
          </div>
          <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
            <div 
              className="bg-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.max(5, state.socialCapitalIndex)}%` }}
            />
          </div>
        </div>

        {/* 5. Path Dependence Risk */}
        <div className="col-span-2 lg:col-span-1 p-3 rounded-xl border border-slate-800 bg-slate-900/60 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              Path Dependence
            </span>
          </div>
          <div className="my-auto">
            <span className={`inline-block text-xs px-2.5 py-1 rounded-md border font-semibold ${pathBadge.bg}`}>
              {pathBadge.label}
            </span>
          </div>
          <p className="text-[10px] text-slate-500 truncate">
            Dependência de trajetória
          </p>
        </div>

      </div>
    </div>
  );
};
