import React, { useState } from 'react';
import { StudentSubmission, Persona, RoundHistoryItem, PlayerGameState } from '../types/game';
import { generateAcademicPdf } from '../utils/pdfGenerator';
import { 
  FileText, 
  Download, 
  Printer, 
  X, 
  CheckCircle2, 
  Sparkles, 
  GraduationCap, 
  Building2, 
  User, 
  Calendar, 
  Scale,
  Award
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  persona: Persona;
  decisionTree: RoundHistoryItem[];
  finalState: PlayerGameState;
  selectedProposals: string[];
  synthesisAnswer: string;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  persona,
  decisionTree,
  finalState,
  selectedProposals,
  synthesisAnswer
}) => {
  const [studentName, setStudentName] = useState<string>('');
  const [institutionName, setInstitutionName] = useState<string>('Universidade Federal / Faculdade de Economia');
  const [disciplineName, setDisciplineName] = useState<string>('Economia Institucional & Gestão de Riscos');
  const [isExporting, setIsExporting] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentSubmission: StudentSubmission = {
    studentName: studentName.trim() || 'Discente / Grupo Acadêmico',
    institutionName: institutionName.trim() || 'Ensino Superior',
    disciplineName: disciplineName.trim() || 'Economia Institucional',
    selectedPersona: persona,
    decisionTree,
    finalState,
    selectedProposals,
    synthesisAnswer,
    submittedAt: new Date().toLocaleString('pt-BR')
  };

  const handleDownloadPdf = () => {
    try {
      setIsExporting(true);
      sounds.playSuccess();
      generateAcademicPdf(currentSubmission);
    } catch (err) {
      console.error(err);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    sounds.playClick();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in no-print">
      <div 
        className="w-full max-w-4xl max-h-[92vh] glass-panel-glow-emerald rounded-2xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-700/80 text-emerald-400">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Avaliação Docente & Exportação Acadêmica
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Dossiê Pedagógico: Economia Viva
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-200 text-xs sm:text-sm">
          
          {/* Student Identifiers Form */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4 text-emerald-400" />
              Identificação do Estudante / Grupo
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Nome Completo / Grupo</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Ex: Maria Silva / Grupo 3"
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Instituição de Ensino</label>
                <input
                  type="text"
                  value={institutionName}
                  onChange={(e) => setInstitutionName(e.target.value)}
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Disciplina / Turma</label>
                <input
                  type="text"
                  value={disciplineName}
                  onChange={(e) => setDisciplineName(e.target.value)}
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Indicators Summary */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              Desempenho Final dos Indicadores (Persona: {persona.name})
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Dignidade</span>
                <strong className="text-emerald-400 font-mono text-base">{finalState.dignityIndex}%</strong>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Saldo Liquidez</span>
                <strong className="text-emerald-400 font-mono text-base">R$ {finalState.liquidity.toFixed(2)}</strong>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Dívida Acumulada</span>
                <strong className="text-rose-400 font-mono text-base">R$ {finalState.accumulatedDebt.toFixed(2)}</strong>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Capital Social</span>
                <strong className="text-indigo-400 font-mono text-base">{finalState.socialCapitalIndex}%</strong>
              </div>
            </div>
          </div>

          {/* Decision Tree Breakdown */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Scale className="w-4 h-4 text-indigo-400" />
              Árvore de Decisões do Aluno
            </h3>

            {decisionTree.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-emerald-400">
                    Rodada {item.roundNumber}: {item.scenarioTitle}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold">
                    Opção [{item.chosenOptionId}]
                  </span>
                </div>
                <p className="text-xs text-white font-medium">
                  {item.chosenOptionTitle}
                </p>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
                  <span className="font-bold text-slate-400 block mb-0.5">Justificativa Teórica Registrada:</span>
                  <p className="italic">{item.studentRationale || '(Nenhuma justificativa digitada)'}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Synthesis Lab Recap */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Resposta à Questão-Chave de Inovação Institucional
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              "{synthesisAnswer || 'Inovações estruturadas através de moedas sociais comunitárias e cooperativas de plataforma.'}"
            </p>
          </div>

        </div>

        {/* Action Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-all active:scale-95"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Página</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs font-semibold transition-all"
            >
              Voltar
            </button>
            <button
              onClick={handleDownloadPdf}
              disabled={isExporting}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-950 flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting ? 'Gerando PDF...' : 'Baixar Relatório em PDF'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
