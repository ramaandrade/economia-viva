import jsPDF from 'jspdf';
import { StudentSubmission } from '../types/game';

export function generateAcademicPdf(submission: StudentSubmission) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const primaryColor = [15, 23, 42]; // Slate 900
  const emeraldColor = [16, 185, 129];
  const mutedColor = [100, 116, 139];

  let y = 18;
  const pageWidth = 210;
  const margin = 18;
  const contentWidth = pageWidth - (margin * 2);

  // Header Box
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(margin, y, contentWidth, 24, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('ECONOMIA VIVA & CIDADANIA FINANCEIRA', margin + 6, y + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Relatório Pedagógico de Avaliação Discente — Fundamentação na Economia Institucional', margin + 6, y + 16);

  y += 30;

  // Student Info Grid
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('DADOS DA SUBMISSÃO ACADÊMICA', margin, y);
  y += 5;

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.rect(margin, y, contentWidth, 22, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('Estudante / Grupo:', margin + 4, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.text(submission.studentName || 'Discente Anônimo', margin + 35, y + 6);

  doc.setFont('helvetica', 'bold');
  doc.text('Instituição / Curso:', margin + 4, y + 12);
  doc.setFont('helvetica', 'normal');
  doc.text(submission.institutionName || 'Ensino Superior', margin + 35, y + 12);

  doc.setFont('helvetica', 'bold');
  doc.text('Disciplina:', margin + 4, y + 18);
  doc.setFont('helvetica', 'normal');
  doc.text(submission.disciplineName || 'Economia Institucional / Finanças Públicas', margin + 35, y + 18);

  doc.setFont('helvetica', 'bold');
  doc.text('Persona Simulada:', margin + 110, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.text(submission.selectedPersona.name, margin + 142, y + 6);

  doc.setFont('helvetica', 'bold');
  doc.text('Data/Hora:', margin + 110, y + 12);
  doc.setFont('helvetica', 'normal');
  doc.text(submission.submittedAt, margin + 142, y + 12);

  y += 28;

  // Final Indicator Summary Box
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('RESULTADO FINAL DOS INDICADORES DE GESTÃO DE RISCO', margin, y);
  y += 5;

  const boxWidth = contentWidth / 4 - 2;
  const metrics = [
    { label: 'Índice de Dignidade', val: `${submission.finalState.dignityIndex}%` },
    { label: 'Saldo Liquidez', val: `R$ ${submission.finalState.liquidity.toFixed(2)}` },
    { label: 'Dívida Acumulada', val: `R$ ${submission.finalState.accumulatedDebt.toFixed(2)}` },
    { label: 'Capital Social', val: `${submission.finalState.socialCapitalIndex}%` }
  ];

  metrics.forEach((m, idx) => {
    const bx = margin + idx * (boxWidth + 2.6);
    doc.setFillColor(241, 245, 249);
    doc.rect(bx, y, boxWidth, 16, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
    doc.text(m.label, bx + 3, y + 5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(m.val, bx + 3, y + 12);
  });

  y += 22;

  // Decision Tree
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('ÁRVORE DE DECISÕES E JUSTIFICATIVAS TEÓRICAS DO DISCENTE', margin, y);
  y += 5;

  submission.decisionTree.forEach((round) => {
    if (y > 240) {
      doc.addPage();
      y = 20;
    }

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.rect(margin, y, contentWidth, 32, 'FD');

    // Left color bar
    doc.setFillColor(emeraldColor[0], emeraldColor[1], emeraldColor[2]);
    doc.rect(margin, y, 3, 32, 'F');

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(`Rodada ${round.roundNumber}: ${round.scenarioTitle}`, margin + 6, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`Opção Selecionada: [${round.chosenOptionId}] ${round.chosenOptionTitle}`, margin + 6, y + 10);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(71, 85, 105);
    doc.text('Justificativa Discente:', margin + 6, y + 16);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(15, 23, 42);
    const splitRationale = doc.splitTextToSize(round.studentRationale || '(Nenhuma justificativa textual inserida pelo discente)', contentWidth - 12);
    doc.text(splitRationale, margin + 6, y + 21);

    y += 36;
  });

  // Synthesis Lab
  if (y > 230) {
    doc.addPage();
    y = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('LABORATÓRIO DE FORMULAÇÃO INSTITUCIONAL: SÍNTESE CRÍTICA', margin, y);
  y += 5;

  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 34, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('Questão-Chave: "Como redesenhar a tecnologia financeira a favor da cidadania popular?"', margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  const synthText = doc.splitTextToSize(
    submission.synthesisAnswer || 'O aluno formulou sua proposta com ênfase na eliminação de intermediários financeiros abusivos e fortalecimento de redes cooperativas locais.',
    contentWidth - 8
  );
  doc.text(synthText, margin + 4, y + 12);

  y += 38;

  // Evaluation Rubric / Instructor Sign-off Box
  if (y > 245) {
    doc.addPage();
    y = 20;
  }

  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(255, 255, 255);
  doc.rect(margin, y, contentWidth, 22, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('PARECER DO DOCENTE / AVALIAÇÃO:', margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Critérios: Domínio da Teoria Institucional [   ]  |  Análise de Custos de Transação [   ]  |  Nota Final: ______ / 10,0', margin + 4, y + 12);
  doc.text('Assinatura do Professor(a): _____________________________________________ Data: ____/____/2026', margin + 4, y + 18);

  // Footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
    doc.text(
      `Economia Viva & Cidadania Financeira — Página ${i} de ${totalPages} — Gerado em conformidade com o PRD 1.0`,
      pageWidth / 2,
      290,
      { align: 'center' }
    );
  }

  doc.save(`Relatorio_Economia_Viva_${submission.studentName.replace(/\s+/g, '_') || 'Discente'}.pdf`);
}
