export interface MacroComparisonMetric {
  category: string;
  corporateAspect: {
    title: string;
    description: string;
    metricValue: string;
    icon: string;
    institutionalMechanism: string;
  };
  popularAspect: {
    title: string;
    description: string;
    metricValue: string;
    icon: string;
    institutionalMechanism: string;
  };
}

export const MACRO_COMPARISON_DATA: MacroComparisonMetric[] = [
  {
    category: 'Mecanismos de Gestão de Risco e Salvaguardas',
    corporateAspect: {
      title: 'Value at Risk (VaR) & Hedges Derivativos',
      description: 'Modelagem estocástica (VaR 99%), swaps cambiais, travas de juros e contratos futuros em bolsa.',
      metricValue: 'VaR Corporativo: R$ 50M+',
      icon: '🏛️',
      institutionalMechanism: 'Instrumentos contratuais de mercado secundário e seguros com resseguro internacional.'
    },
    popularAspect: {
      title: 'Orçamento Inelástico de Subsistência',
      description: 'Gestão de risco baseada em cortes alimentares diários, solidariedade de vizinhos e adiamento de remédios.',
      metricValue: 'Margem de Segurança: R$ 0,00',
      icon: '🥘',
      institutionalMechanism: 'Ausência total de instrumentos financeiros formais de hedge para a vida cotidiana.'
    }
  },
  {
    category: 'Socorro de Liquidez em Crises Sistêmicas',
    corporateAspect: {
      title: 'Banco Central (Lender of Last Resort)',
      description: 'Linhas de redesconto ilimitadas, injeção de liquidez por compra de títulos públicos e salvamentos bancários.',
      metricValue: 'Linhas de Redesconto / Socorro Ilimitadas',
      icon: '🏦',
      institutionalMechanism: 'O Estado opera como garantidor de solvência do sistema financeiro (Too Big to Fail).'
    },
    popularAspect: {
      title: 'Crédito Rotativo ou Agiotagem',
      description: 'Spreads de 14% a 30% a.m., coação de cobrança, negativação no SPC e perda do ativo de trabalho.',
      metricValue: 'Juros de até 1.000% ao ano',
      icon: '⛓️',
      institutionalMechanism: 'A falta de liquidez é penalizada com taxas usurárias e exclusão patrimonial.'
    }
  },
  {
    category: 'Custos de Transação e Assimetria de Informação',
    corporateAspect: {
      title: 'Spreads Reduzidos & Garantias Reais',
      description: 'Empréstimos corporativos atrelados a debêntures, CDI + 1% ao ano e títulos com garantias fiduciárias.',
      metricValue: 'Spread Efetivo: ~2% a 5% a.a.',
      icon: '📊',
      institutionalMechanism: 'Instituições formais estruturadas para blindar o grande capital e conceder subsídios fiscais.'
    },
    popularAspect: {
      title: 'Cobrança Desproporcional de Risco',
      description: 'Famílias pobres pagam os maiores juros nominais e reais do planeta sob justificativa de "risco de inadimplência".',
      metricValue: 'Spread Efetivo: 200% a 400% a.a.',
      icon: '💸',
      institutionalMechanism: 'Assimetria regulatória: quem tem menos renda transfere proporcionalmente mais riqueza para o setor bancário.'
    }
  },
  {
    category: 'Proteção Algorítmica vs. Precarização Digital',
    corporateAspect: {
      title: 'Big Data para Extração & Blindagem',
      description: 'Algoritmos proprietários de alta frequência, monitoramento de risco e precificação dinâmica para maximizar lucros.',
      metricValue: 'Margens Líquidas de Big Techs: 25-40%',
      icon: '💻',
      institutionalMechanism: 'Monopólios de plataforma capturam a renda e descentralizam os riscos para prestadores.'
    },
    popularAspect: {
      title: 'Subordinação Algorítmica e Desamparo',
      description: 'Trabalhador recebe ordens de sistemas opacos de despacho, arca com depreciação de veículos e ausência de previdência.',
      metricValue: 'Taxa de Intermediação: até 30% retida',
      icon: '📱',
      institutionalMechanism: 'Inexistência de proteções celetistas e cooperativas tecnológicas acessíveis.'
    }
  }
];
