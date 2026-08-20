import { Persona } from '../types/game';

export const PERSONAS: Persona[] = [
  {
    id: 'francisca',
    name: 'Dona Francisca',
    role: 'Trabalhadora Autônoma de Limpeza & Beneficiária Social',
    avatar: '👩🏾‍🦱',
    description: 'Mãe solo de dois filhos em idade escolar. Divide seu tempo entre diárias informais de limpeza em diferentes bairros e o cuidado da casa.',
    budget: {
      monthlyIncome: 1850.00,
      incomeSources: [
        { name: 'Diárias de Limpeza Autônoma', amount: 1250.00 },
        { name: 'Bolsa Família & Benefícios', amount: 600.00 }
      ],
      inelasticExpenses: [
        { name: 'Alimentação & Cesta Básica', amount: 820.00 },
        { name: 'Energia Elétrica & Água', amount: 280.00 },
        { name: 'Gás de Cozinha (GLP)', amount: 135.00 },
        { name: 'Medicamentos Contínuos & Higiene', amount: 215.00 },
        { name: 'Transporte Urbano / Ônibus', amount: 178.00 }
      ],
      totalInelastic: 1628.00,
      inelasticPercentage: 88.0, // 88% do PRD
      initialSavings: 150.00,
      initialDebt: 0.00,
      initialDignity: 85,
      initialSocialCapital: 75
    },
    volatilityDescription: 'Risco iminente de déficit estrutural frente a choques de preços locais (inflação de alimentos e tarifas públicas).',
    vulnerabilityFactors: [
      '88% da renda consumida por despesas biológicas inelásticas (não adiáveis)',
      'Ausência total de garantias reais (sem imóvel próprio ou colateral bancário)',
      'Dependência de transporte público precário e custos crescentes de mobilidade',
      'Vulnerabilidade a juros compostos em caso de emergência médica familiar'
    ],
    institutionalCritique: 'Sob a ótica da Nova Economia Institucional, Dona Francisca enfrenta custos de transação desproporcionais: sem acesso a crédito corporativo subsidiado, qualquer desvio de R$ 100 pode empurrá-la para a espiral de path dependence da dívida rotativa.'
  },
  {
    id: 'marcos',
    name: 'Seu Marcos',
    role: 'Microempreendedor Informal (Entregador de App & Reformas)',
    avatar: '🛵',
    description: 'Entregador de duas plataformas de delivery e prestador de serviços esporádicos de manutenção residencial e elétrica.',
    budget: {
      monthlyIncome: 2400.00,
      incomeSources: [
        { name: 'Entregas por Aplicativo (iFood/Loggi)', amount: 1750.00 },
        { name: 'Pequenas Reformas e Bicos', amount: 650.00 }
      ],
      inelasticExpenses: [
        { name: 'Combustível & Manutenção Moto Básica', amount: 620.00 },
        { name: 'Alimentação & Aluguel do Quarto', amount: 980.00 },
        { name: 'Plano de Dados / Celular de Trabalho', amount: 120.00 },
        { name: 'Água, Luz e Gás Compartilhado', amount: 240.00 },
        { name: 'Medicamentos para Dores / Ergonomia', amount: 90.00 }
      ],
      totalInelastic: 2050.00,
      inelasticPercentage: 85.4,
      initialSavings: 280.00,
      initialDebt: 350.00,
      initialDignity: 80,
      initialSocialCapital: 60
    },
    volatilityDescription: 'Alta oscilação semanal de faturamento devido ao risco algorítmico da plataforma e vulnerabilidade física.',
    vulnerabilityFactors: [
      'Subordinação a algoritmos opacos de distribuição de corridas e bloqueios imprevistos',
      'Ativo produtivo (motocicleta) com desgaste acelerado e sem seguro formal acessível',
      'Sem cobertura do INSS / Previdência Social em caso de acidente de trânsito',
      'Alvo preferencial de FinTechs com juros embutidos e microcrédito opaco'
    ],
    institutionalCritique: 'A assimetria de poder entre o trabalhador plataformizado e as Big Techs transfere todos os riscos operacionais, climáticos e mecânicos para o entregador, enquanto os lucros de intermediação são centralizados em paraísos fiscais.'
  }
];
