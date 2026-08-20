import { ScenarioRound } from '../types/game';

export const SCENARIO_ROUNDS: ScenarioRound[] = [
  {
    roundNumber: 1,
    title: 'Rodada 1: Choque Inflacionário',
    subtitle: 'Aumento abrupto em itens inelásticos de subsistência',
    narrative: 'A disparada no preço internacional dos combustíveis e alimentos atinge violentamente a periferia. O botijão de gás atinge R$ 135,00 e os alimentos da cesta básica sofrem reajuste de +18%. O orçamento mensal entra imediatamente em déficit de R$ 220,00.',
    shockDetails: {
      eventTitle: 'Inflação de Alimentos (+18%) & Gás GLP a R$ 135',
      immediateCost: 220.00,
      description: 'Déficit imediato de R$ 220,00 nas contas essenciais do mês. A subsistência diária está ameaçada.',
      affectedArea: 'Nutrição, Energia e Gás de Cozinha'
    },
    options: [
      {
        id: 'A',
        title: 'Recorrer ao Cheque Especial / Rotativo do Cartão',
        actionText: 'Contratar crédito rotativo emergencial com taxa de 14,0% ao mês.',
        badge: 'Juros Predatórios (14% a.m.)',
        badgeColor: 'rose',
        impact: {
          liquidityChange: 0, // Coberto pela dívida
          debtChange: 220.00,
          interestRateMonthly: 14.0,
          dignityChange: -5,
          socialCapitalChange: 0,
          longTermRiskSummary: 'Início de dependência de trajetória (path dependence). Em 6 meses, a dívida dobra com juros compostos.'
        },
        tooltipTitle: 'Tooltip Institucional: A Armadilha do Rotativo',
        tooltipCategory: 'Institucional',
        tooltipContent: 'O crédito rotativo transfere a volatilidade sistêmica do mercado para a renda familiar via juros predatórios. Sem garantias reais, a família é precificada como de "altíssimo risco", pagando spreads abusivos que alimentam o lucro bancário enquanto drenam o consumo essencial.',
        theoreticalKeypoints: [
          'Custos de transação e spreads bancários abusivos aplicados desproporcionalmente a rendas baixas.',
          'Risco agudo de Path Dependence: aprisionamento no ciclo de juros compostos da dívida.',
          'Assimetria regulatória: o sistema financeiro é blindado enquanto a família assume todo o risco.'
        ]
      },
      {
        id: 'B',
        title: 'Cortar Itens Básicos de Nutrição e Remédios Contínuos',
        actionText: 'Reduzir consumo diário de proteínas, legumes e espaçar doses de medicamentos.',
        badge: 'Degradação da Subsistência',
        badgeColor: 'amber',
        impact: {
          liquidityChange: 0,
          debtChange: 0,
          interestRateMonthly: 0,
          dignityChange: -25,
          socialCapitalChange: -5,
          longTermRiskSummary: 'Impacto severo na saúde física, capacidade de trabalho e segurança alimentar das crianças.'
        },
        tooltipTitle: 'Tooltip Institucional: Austeridade Biológica Compulsória',
        tooltipCategory: 'Custos de Transação',
        tooltipContent: 'Quando famílias vulneráveis não possuem colchão de liquidez nem rede de proteção pública, o choque inflacionário é absorvido pelo próprio corpo humano (privação calórica e interrupção de tratamentos médicos). Isso reduz a produtividade futura e aprofunda a vulnerabilidade geracional.',
        theoreticalKeypoints: [
          'Inelasticidade das despesas biológicas: o corte orçamentário vira deterioração do capital humano.',
          'Falsa sensação de equilíbrio fiscal familiar à custa de danos irreversíveis à saúde.',
          'Ausência de mecanismos de indexação ou seguro de renda para trabalhadores informais.'
        ]
      },
      {
        id: 'C',
        title: 'Integrar Compras Coletivas e Rede de Solidariedade Vicinal',
        actionText: 'Mobilizar a associação de moradores para compra por atacado direto do produtor e partilha comunitária.',
        badge: 'Capital Social & Instituições Informais',
        badgeColor: 'emerald',
        impact: {
          liquidityChange: -120.00, // Economia de R$ 100 no déficit através de compra por atacado
          debtChange: 0,
          interestRateMonthly: 0,
          dignityChange: +10,
          socialCapitalChange: +25,
          longTermRiskSummary: 'Fortalecimento de redes de reciprocidade territorial e mitigação comunitária de custos.'
        },
        tooltipTitle: 'Tooltip Institucional: Instituições Informais e Reciprocidade',
        tooltipCategory: 'Institucional',
        tooltipContent: 'A Opção C mobiliza instituições informais de reciprocidade (Elinor Ostrom e Karl Polanyi), contendo o custo de transação da intermediação comercial e preservando o Índice de Dignidade. As redes vicinais operam como seguro mútuo não mercantil.',
        theoreticalKeypoints: [
          'Bens Comuns e Governança Local: compras em escala direta reduzem margens de intermediários.',
          'Preservação do Índice de Dignidade e aumento do Capital Social comunitário.',
          'Criação de infraestruturas populares resilientes contra choques exógenos.'
        ]
      }
    ],
    macroContextComparison: {
      corporateResponse: 'Grandes corporações repassam a inflação imediatamente aos preços de venda ou utilizam contratos futuros e swaps de commodities no mercado financeiro para travar seus custos de insumos.',
      popularResponse: 'Famílias de baixa renda não possuem instrumentos de hedge financeiro; a inflação corrói diretamente o prato de comida e os itens de sobrevivência diária.',
      institutionalAsymmetry: 'O mercado financeiro oferece hedge sofisticado para conglomerados, enquanto o trabalhador comum só tem acesso ao cartão de crédito predatório ou à solidariedade comunitária.'
    }
  },
  {
    roundNumber: 2,
    title: 'Rodada 2: Risco Algorítmico & Ativo Produtivo',
    subtitle: 'Falha mecânica no instrumento de geração de renda',
    narrative: 'O veículo / instrumento de trabalho sofre uma avaria mecânica grave em plena jornada. O conserto imediato custa R$ 480,00. Sem o conserto, a renda semanal é completamente paralisada pelo algoritmo da plataforma de trabalho.',
    shockDetails: {
      eventTitle: 'Quebra do Veículo / Instrumento Produtivo',
      immediateCost: 480.00,
      description: 'Orçamento da oficina mecânica: R$ 480,00. Renda paralisada até a conclusão do reparo.',
      affectedArea: 'Geração de Renda & Mobilidade'
    },
    options: [
      {
        id: 'A',
        title: 'Microcrédito Digital via Aplicativo com Taxa Oculta de 25% a.m.',
        actionText: 'Aprovação em 2 minutos pelo app da FinTech com desconto direto no saldo de recebíveis.',
        badge: 'Assimetria Algorítmica (25% a.m.)',
        badgeColor: 'rose',
        impact: {
          liquidityChange: 0,
          debtChange: 480.00,
          interestRateMonthly: 25.0,
          dignityChange: -10,
          socialCapitalChange: -5,
          longTermRiskSummary: 'Retenção automática de receitas pela FinTech. O trabalhador passa semanas trabalhando apenas para pagar juros.'
        },
        tooltipTitle: 'Tooltip de Assimetria: FinTechs Extrativas e Taxas Ocultas',
        tooltipCategory: 'Assimetria Tecnológica',
        tooltipContent: 'FinTechs predatórias operam sob algoritmos extrativos de alta margem. Usam facilidade de UX (crédito em 1 clique) para capturar o fluxo de caixa diário do trabalhador, mascarando o Custo Efetivo Total (CET) que ultrapassa 1.000% ao ano.',
        theoreticalKeypoints: [
          'Assimetria de Informação e Ilusão de Rapidez: interfaces projetadas para ocultar juros abusivos.',
          'Extração de mais-valor via tecnologia bancária sobre trabalhadores precarizados.',
          'Trava bancária algorítmica sobre a renda futura (servidão por dívida digital).'
        ]
      },
      {
        id: 'B',
        title: 'Acionar Fundo Comunitário / Cooperativa de Crédito Local',
        actionText: 'Solicitar microempréstimo solidário com taxa de 1,5% a.m. gerido pelo coletivo de bairro.',
        badge: 'Finanças Solidárias & Governança',
        badgeColor: 'emerald',
        impact: {
          liquidityChange: 0,
          debtChange: 480.00,
          interestRateMonthly: 1.5,
          dignityChange: +5,
          socialCapitalChange: +20,
          longTermRiskSummary: 'Taxa justa e suporte mútuo. Os juros pagos retornam em melhorias para o próprio território.'
        },
        tooltipTitle: 'Tooltip de Governança: Cooperativismo e Retenção de Liquidez',
        tooltipCategory: 'Institucional',
        tooltipContent: 'Cooperativas de crédito e bancos comunitários de desenvolvimento mantêm a poupança circulando no próprio território, fortalecendo a governança local e eliminando o spread financeiro especulativo dos bancos comerciais.',
        theoreticalKeypoints: [
          'Governança democrática: as regras do jogo são decididas pelos próprios cooperados.',
          'Combate à drenagem de liquidez periférica: a riqueza gerada permanece na comunidade.',
          'Custo de transação minimizado pela confiança e monitoramento mútuo (peer monitoring).'
        ]
      },
      {
        id: 'C',
        title: 'Vender Eletrodoméstico Essencial com 50% de Deságio',
        actionText: 'Vender rapidamente a geladeira ou televisão usada por R$ 480 (avaliada em R$ 960) para pagar a oficina.',
        badge: 'Descapitalização & Queima de Ativos',
        badgeColor: 'purple',
        impact: {
          liquidityChange: 0,
          debtChange: 0,
          interestRateMonthly: 0,
          dignityChange: -20,
          socialCapitalChange: 0,
          longTermRiskSummary: 'Perda patrimonial substancial e perda de qualidade de vida doméstica (conservação de comida).'
        },
        tooltipTitle: 'Tooltip de Mercado: Assimetria na Queima de Ativos',
        tooltipCategory: 'Custos de Transação',
        tooltipContent: 'Em momentos de liquidez zero, agentes vulneráveis são forçados a realizar "vendas forçadas de liquidação" (fire sales) com descontos punitivos. Trata-se de uma transferência patrimonial forçada para compradores oportunistas.',
        theoreticalKeypoints: [
          'Mercados imperfeitos e iliquidez forçada: perda de 50% do valor real do bem.',
          'Dano colateral ao bem-estar familiar (ex: sem geladeira, o custo de alimentação diária sobe).',
          'Demonstra a fragilidade da ausência de seguros patrimoniais populares.'
        ]
      }
    ],
    macroContextComparison: {
      corporateResponse: 'Empresas de frotas e logística possuem apólices de seguro corporativo de reposição imediata, frotas reservas e amortização contábil de depreciação de ativos dedutível do imposto de renda.',
      popularResponse: 'O entregador assume sozinho todo o custo de depreciação do veículo, risco de acidentes, perda de dias parados e penalidades de cancelamento pelo algoritmo.',
      institutionalAsymmetry: 'A plataforma terceiriza o risco do capital fixo para a mão de obra, capturando o lucro de intermediação com margem líquida elevada.'
    }
  },
  {
    roundNumber: 3,
    title: 'Rodada 3: Stress Test Socioeconômico',
    subtitle: 'Crise sistêmica local e contração súbita de 40% da renda',
    narrative: 'Uma recessão econômica regional atinge o comércio e os serviços do bairro. A renda mensal sofre uma queda abrupta de 40% (perda de diárias e retração de entregas). Ao mesmo tempo, vencem as faturas essenciais de energia, água e moradia.',
    shockDetails: {
      eventTitle: 'Queda de 40% na Renda Mensal & Vencimento de Contas',
      immediateCost: 740.00,
      description: 'Queda severa de arrecadação pessoal. Déficit acumulado atinge patamar crítico.',
      affectedArea: 'Segurança Habitacional, Renda e Serviços Públicos'
    },
    options: [
      {
        id: 'A',
        title: 'Recorrer à Agiotagem Informal com Coação Extrajudicial',
        actionText: 'Tomar empréstimo rápido com agiota local sob juros de 30% a.m. e penhora de documentos.',
        badge: 'Extrema Violência Institucional (30% a.m.)',
        badgeColor: 'rose',
        impact: {
          liquidityChange: 0,
          debtChange: 740.00,
          interestRateMonthly: 30.0,
          dignityChange: -35,
          socialCapitalChange: -20,
          longTermRiskSummary: 'Ameaça direta à integridade física da família e risco de desapropriação violenta de bens.'
        },
        tooltipTitle: 'Tooltip Institucional: A Falha do Estado e a Lei do Mais Forte',
        tooltipCategory: 'Custos de Transação',
        tooltipContent: 'A agiotagem prospera nos vazios institucionais onde o Estado não provê crédito justo nem segurança pública. Os "contratos" são executados via coerção física extrajudicial, destruindo o tecido social e a cidadania.',
        theoreticalKeypoints: [
          'Contratos incompletos e execução por violência privada (fora do monopólio estatal da força).',
          'Colapso total da dignidade e segurança jurídica pessoal.',
          'Path Dependence irreversível: o tomador se torna refém perpétuo de cobranças extorsivas.'
        ]
      },
      {
        id: 'B',
        title: 'Acesso a Programas de Proteção Social e Advocacia Comunitária',
        actionText: 'Acionar defensoria pública, CadÚnico/CRAS para tarifa social e auxílios de emergência.',
        badge: 'Garantias Públicas & Cidadania',
        badgeColor: 'emerald',
        impact: {
          liquidityChange: -200.00, // Redução de contas via tarifa social + cesta emergencial
          debtChange: 0,
          interestRateMonthly: 0,
          dignityChange: +15,
          socialCapitalChange: +30,
          longTermRiskSummary: 'Inclusão em redes públicas de seguridade, renegociação protegida de débitos e tarifa social.'
        },
        tooltipTitle: 'Tooltip de Política Pública: O Estado como Provedor de Última Instância Social',
        tooltipCategory: 'Política Pública',
        tooltipContent: 'Em crises, o sistema financeiro corporativo recebe liquidez irrestrita do Banco Central (Lender of Last Resort). Famílias vulneráveis dependem de garantias institucionais públicas, seguridade social universal e acesso à justiça gratuita.',
        theoreticalKeypoints: [
          'Direitos constitucionais e cidadania: proteção social como piso inegociável de subsistência.',
          'Redução das despesas fixas via tarifa social de energia e água.',
          'O papel do Estado social como mitigador de choques macroeconômicos sistêmicos.'
        ]
      },
      {
        id: 'C',
        title: 'Inadimplência Forçada de Contas Públicas (Água / Luz / Aluguel)',
        actionText: 'Priorizar comida e deixar de pagar energia elétrica e água, acumulando juros e risco de corte.',
        badge: 'Insegurança Sanitária e Habitacional',
        badgeColor: 'amber',
        impact: {
          liquidityChange: 0,
          debtChange: 520.00,
          interestRateMonthly: 5.0,
          dignityChange: -15,
          socialCapitalChange: -10,
          longTermRiskSummary: 'Risco de corte no fornecimento de água e luz, negativação no SPC/Serasa e despejo.'
        },
        tooltipTitle: 'Tooltip de Direitos Fundamentais: A Escolha de Sofia do Orçamento',
        tooltipCategory: 'Política Pública',
        tooltipContent: 'A inadimplência forçada não decorre de "irresponsabilidade individual", mas da contradição entre preços de monopólios de utilidades públicas privatizadas e rendimentos informais em colapso. O corte de serviços básicos viola preceitos fundamentais de dignidade humana.',
        theoreticalKeypoints: [
          'Tarifas de serviços públicos essenciais tratadas como mercadoria comum.',
          'Restrição de crédito formal (negativação em birôs) marginaliza ainda mais o trabalhador.',
          'Necessidade de salvaguardas regulatórias contra corte de água/luz em domicílios vulneráveis.'
        ]
      }
    ],
    macroContextComparison: {
      corporateResponse: 'Bancos e corporações em crise de liquidez recebem pacotes de socorro governamental, moratórias fiscais, renegociação de dívidas com desconto e linhas de redesconto bancário.',
      popularResponse: 'O cidadão vulnerável sem apoio institucional enfrenta corte de serviços básicos, coerção por agiotas ou abandono social.',
      institutionalAsymmetry: 'Socialização das perdas para o grande capital financeiro vs individualização punitiva da pobreza para as famílias trabalhadoras.'
    }
  }
];
