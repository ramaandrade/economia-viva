import React from 'react';
import { StudentSubmission } from '../types/game';

interface PdfExportViewProps {
  submission: StudentSubmission;
}

export const PdfExportView: React.FC<PdfExportViewProps> = ({ submission }) => {
  return (
    <div className="hidden print:block p-8 bg-white text-slate-900 font-sans text-xs leading-relaxed max-w-4xl mx-auto">
      
      {/* Printable Header */}
      <div className="border-b-2 border-slate-900 pb-4 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-xl font-extrabold uppercase tracking-tight text-slate-900">
              Economia Viva & Cidadania Financeira
            </h1>
            <p className="text-xs font-semibold text-slate-600">
              Relatório Pedagógico de Avaliação Discente — Perspectiva da Economia Institucional
            </p>
          </div>
          <span className="text-[10px] font-bold border border-slate-900 px-2 py-1 uppercase">
            Documento de Avaliação
          </span>
        </div>
      </div>

      {/* Student Meta */}
      <div className="grid grid-cols-2 gap-4 p-4 border border-slate-300 rounded mb-6 bg-slate-50">
        <div>
          <p><strong>Estudante/Grupo:</strong> {submission.studentName}</p>
          <p><strong>Instituição:</strong> {submission.institutionName}</p>
          <p><strong>Disciplina:</strong> {submission.disciplineName}</p>
        </div>
        <div>
          <p><strong>Persona Simulada:</strong> {submission.selectedPersona.name} ({submission.selectedPersona.role})</p>
          <p><strong>Data de Emissão:</strong> {submission.submittedAt}</p>
        </div>
      </div>

      {/* Indicators */}
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase border-b border-slate-300 pb-1 mb-3">
          1. Balanço Final dos Indicadores de Risco
        </h2>
        <div className="grid grid-cols-4 gap-3 text-center">
          <div className="border border-slate-300 p-2 rounded">
            <span className="block text-[10px] text-slate-500 uppercase">Dignidade</span>
            <strong className="text-sm">{submission.finalState.dignityIndex}%</strong>
          </div>
          <div className="border border-slate-300 p-2 rounded">
            <span className="block text-[10px] text-slate-500 uppercase">Liquidez Final</span>
            <strong className="text-sm">R$ {submission.finalState.liquidity.toFixed(2)}</strong>
          </div>
          <div className="border border-slate-300 p-2 rounded">
            <span className="block text-[10px] text-slate-500 uppercase">Dívida Acumulada</span>
            <strong className="text-sm">R$ {submission.finalState.accumulatedDebt.toFixed(2)}</strong>
          </div>
          <div className="border border-slate-300 p-2 rounded">
            <span className="block text-[10px] text-slate-500 uppercase">Capital Social</span>
            <strong className="text-sm">{submission.finalState.socialCapitalIndex}%</strong>
          </div>
        </div>
      </div>

      {/* Decision Tree */}
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase border-b border-slate-300 pb-1 mb-3">
          2. Árvore de Decisões e Fundamentação do Estudante
        </h2>
        <div className="space-y-4">
          {submission.decisionTree.map((item, idx) => (
            <div key={idx} className="border border-slate-300 p-3 rounded bg-white">
              <div className="flex justify-between font-bold text-xs mb-1">
                <span>Rodada {item.roundNumber}: {item.scenarioTitle}</span>
                <span>Decisão: Opção [{item.chosenOptionId}]</span>
              </div>
              <p className="text-xs mb-2"><strong>Ação Escolhida:</strong> {item.chosenOptionTitle}</p>
              <div className="bg-slate-100 p-2 rounded text-[11px]">
                <strong>Justificativa do Aluno:</strong>
                <p className="italic">{item.studentRationale || '(Sem justificativa textual preenchida)'}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Synthesis */}
      <div className="mb-6 page-break">
        <h2 className="text-sm font-bold uppercase border-b border-slate-300 pb-1 mb-3">
          3. Laboratório Institucional: Síntese e Propostas
        </h2>
        <div className="border border-slate-300 p-3 rounded bg-slate-50 space-y-2">
          <p className="font-bold text-xs">
            Questão: "Como redesenhar a tecnologia financeira a favor da cidadania popular?"
          </p>
          <p className="italic text-xs">
            {submission.synthesisAnswer || 'Inovações propostas baseadas em moedas sociais e cooperativismo.'}
          </p>
        </div>
      </div>

      {/* Teacher Grading Block */}
      <div className="border border-slate-400 p-4 rounded mt-6">
        <h3 className="font-bold uppercase text-xs mb-2">Parecer e Avaliação do Professor(a):</h3>
        <p className="text-[11px] mb-6 text-slate-600">
          Critérios de avaliação: Consistência na análise de custos de transação, identificação de assimetrias regulatórias e formulação institucional emancipatória.
        </p>
        <div className="flex justify-between items-end pt-4 border-t border-slate-300 text-xs">
          <div>
            <p>Nota Atribuída: ________ / 10,0</p>
          </div>
          <div>
            <p>Assinatura: _________________________________________</p>
          </div>
        </div>
      </div>

    </div>
  );
};
