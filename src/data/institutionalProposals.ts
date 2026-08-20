import { InstitutionalProposal } from '../types/game';

export const INSTITUTIONAL_PROPOSALS: InstitutionalProposal[] = [
  {
    id: 'moedas-sociais',
    title: 'Moedas Sociais Digitais & Bancos Comunitários de Desenvolvimento',
    category: 'Soberania Monetária & Território',
    iconName: 'Coins',
    shortDescription: 'Plataformas monetárias abertas e descentralizadas que retêm a liquidez nas periferias e estimulam o comércio de proximidade.',
    fullMechanism: 'Emissão de moeda social com paridade ao Real (ex: Banco Palmas / Moeda Mumbuca), gerenciada por aplicativo público e sem cobrança de taxas de maquininha aos microcomerciantes locais. A moeda não pode ser transferida para especulação financeira fora do território.',
    institutionalImpact: {
      transactionCosts: 'Elimina intermediários financeiros e taxas de antecipação de cartão (economia de 3% a 5% por venda).',
      pathDependenceBreak: 'Evita a drenagem de liquidez local para os grandes conglomerados bancários da Faria Lima.',
      liquidityRetention: 'Multiplicador bancário comunitário: cada R$ 1,00 circula em média 5x a 7x mais no comércio local.',
      dignityBoost: 'Microcrédito produtivo a juros zero ou simbólicos concedido sob aval solidário da comunidade.'
    },
    simulatedStats: {
      localRetentionRate: 85,
      interestReduction: 90,
      solidarityMultiplier: 5.2
    }
  },
  {
    id: 'seguros-parametricos',
    title: 'Seguros Paramétricos Sociais',
    category: 'Seguridade & Choques Exógenos',
    iconName: 'ShieldAlert',
    shortDescription: 'Mecanismos públicos de microcobertura instantânea contra choques climáticos, enchentes e quebra de instrumentos de trabalho.',
    fullMechanism: 'Apólices públicas subsidiadas por fundos estatais de desenvolvimento onde o pagamento do sinistro ocorre automaticamente quando um parâmetro objetivo é atingido (ex: milímetros de chuva acima do limite, bloqueio de via, quebra mecânica atestada em oficina credenciada) sem burocracia ou perícia judicial morosa.',
    institutionalImpact: {
      transactionCosts: 'Custos de liquidação de sinistro próximos de zero graças a gatilhos paramétricos automatizados.',
      pathDependenceBreak: 'Impede que um único acidente ou tempestade jogue a família na insolvência e agiotagem.',
      liquidityRetention: 'Reposição imediata do fluxo de renda antes do vencimento das contas básicas.',
      dignityBoost: 'Tratamento do trabalhador vulnerável com a mesma proteção de risco garantida a grandes exportadores agrícolas.'
    },
    simulatedStats: {
      localRetentionRate: 70,
      interestReduction: 75,
      solidarityMultiplier: 3.8
    }
  },
  {
    id: 'cooperativismo-plataforma',
    title: 'Cooperativismo de Plataforma',
    category: 'Tecnologia & Trabalho Decente',
    iconName: 'Share2',
    shortDescription: 'Softwares de entrega, transporte e serviços geridos e co-propriedade dos próprios trabalhadores, eliminando o extrativismo corporativo.',
    fullMechanism: 'Código aberto, governança democrática (um trabalhador = um voto) e taxa de intermediação de apenas 3% a 5% (estritamente para custear servidores e suporte), substituindo as taxas de 25% a 30% cobradas por multinacionais de entrega.',
    institutionalImpact: {
      transactionCosts: 'Transparência algorítmica total nos critérios de despacho de corridas e divisão de receitas.',
      pathDependenceBreak: 'Fim dos bloqueios arbitrários e da precificação algorítmica abusiva.',
      liquidityRetention: 'Aumento imediato de 25% a 30% na renda líquida direta no bolso do entregador.',
      dignityBoost: 'Participação ativa nas decisões operacionais e criação de fundos de socorro mútuo auto-geridos.'
    },
    simulatedStats: {
      localRetentionRate: 92,
      interestReduction: 85,
      solidarityMultiplier: 6.0
    }
  },
  {
    id: 'educacao-emancipatoria',
    title: 'Educação Financeira Emancipatória',
    category: 'Cidadania & Defesa Coletiva',
    iconName: 'GraduationCap',
    shortDescription: 'Superação do modelo culpabilizador individualista ("corte o cafezinho") através do letramento crítico em direitos e ação coletiva.',
    fullMechanism: 'Capacitação comunitária em direito do consumidor, proteção contra juros abusivos, organização de compras coletivas, auditoria cidadã de tarifas e letramento algorítmico popular. Foco na organização coletiva e não na moralização da pobreza.',
    institutionalImpact: {
      transactionCosts: 'Capacidade de negociação coletiva de tarifas de serviços públicos e combate a cláusulas contratuais leoninas.',
      pathDependenceBreak: 'Desmistificação do mito do "mau pagador": compreensão de que os juros são uma escolha institucional e política.',
      liquidityRetention: 'Empoderamento comunitário para formação de fundos rotativos e compras conjuntas de insumos.',
      dignityBoost: 'Restauração da autoestima cidadã e fortalecimento do capital social territorial.'
    },
    simulatedStats: {
      localRetentionRate: 80,
      interestReduction: 60,
      solidarityMultiplier: 4.5
    }
  }
];
