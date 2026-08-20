# Economia Viva & Cidadania Financeira
> **Simulador Web Gamificado sob a Perspectiva da Economia Institucional**  
> *Especificação de Requisitos: PRD Versão 1.0 • Ensino Superior*

---

## 🎯 Visão Geral do Produto

O **Economia Viva & Cidadania Financeira** é uma aplicação web interativa e gamificada projetada para salas de aula do ensino superior em Economia, Finanças Públicas, Administração e Ciências Sociais.

O seu propósito pedagógico central é transpor o rigor quantitativo da gestão de riscos corporativos (**Value at Risk - VaR**) para o contexto de famílias de baixa renda e trabalhadores vulneráveis, fundamentando a análise na **Nova Economia Institucional (NEI)**.

---

## 📚 Fundamentação Teórica

1. **Custos de Transação e Spreads Abusivos (NEI)**:
   - Agentes de menor renda pagam proporcionalmente os maiores custos de transação e spreads do sistema financeiro (14% a 30% a.m. vs 1% a.m. no crédito corporativo).
2. **Dependência de Trajetória (*Path Dependence*)**:
   - A ausência de garantias reais e a informalidade aprisionam famílias em armadilhas de juros do rotativo e agiotagem informal.
3. **Assimetria Tecnológica Corporativa**:
   - Algoritmos e plataformas de Big Techs e FinTechs operam para extração de valor e blindagem de risco patrimonial de conglomerados, enquanto as periferias carecem de infraestruturas públicas e cooperativas.

---

## 👥 Personas Didáticas

- **Persona 1: Família de Dona Francisca**:
  - Renda Mensal: R$ 1.850,00 (Limpeza autônoma + Bolsa Família).
  - Estrutura de Gastos: **88% comprometido em despesas inelásticas** (alimentação, energia, gás de cozinha e remédios).
  - Vulnerabilidade: Risco iminente de déficit frente a choques inflacionários.
- **Persona 2: Seu Marcos (Microempreendedor Informal)**:
  - Renda Mensal: R$ 2.400,00 (Entregador de app + pequenas reformas).
  - Volatilidade: Alta oscilação semanal por risco algorítmico da plataforma.
  - Vulnerabilidade: Sem cobertura previdenciária e dependente da integridade do veículo.

---

## 🎲 Mecânica das Rodadas e Choques

1. **Rodada 1: Choque Inflacionário**:
   - Inflação de 18% na cesta básica e gás GLP a R$ 135 (Déficit de R$ 220).
   - Dilema: Cheque Especial (14% a.m.) vs Corte em Nutrição/Remédios vs Compras Coletivas e Solidariedade Vicinal.
2. **Rodada 2: Risco Algorítmico & Ativo Produtivo**:
   - Quebra do veículo de trabalho (Custo R$ 480).
   - Dilema: Microcrédito digital FinTech (25% a.m.) vs Fundo Comunitário Cooperativo vs Venda com 50% de deságio.
3. **Rodada 3: Stress Test Socioeconômico**:
   - Perda de 40% da renda mensal e vencimento de contas públicas essenciais (Déficit de R$ 740).
   - Dilema: Agiotagem informal (30% a.m.) vs CadÚnico/CRAS e Advocacia Comunitária vs Inadimplência forçada de água/luz.

---

## 🔬 Laboratório de Formulação Institucional
Módulo de síntese crítica para responder à questão-chave:
> *"Como redesenhar a tecnologia financeira a favor da cidadania popular?"*

Simulação interativa com 4 inovações:
1. **Moedas Sociais Digitais & Bancos Comunitários de Desenvolvimento**
2. **Seguros Paramétricos Sociais**
3. **Cooperativismo de Plataforma**
4. **Educação Financeira Emancipatória**

---

## 📄 Exportação de Relatórios Pedagógicos em PDF
- Geração automática de dossiê acadêmico para avaliação docente em formato A4 padronizado, contendo a árvore de decisões, evolução de métricas e síntese reflexiva do aluno.

---

## 🚀 Como Executar Localmente

### Opção 1: Navegador Direto (Sem dependências)
Basta abrir o arquivo `index.html` em qualquer navegador moderno (Chrome, Firefox, Edge, Safari).

### Opção 2: Servidor Local Python
```bash
cd scratch/economia-viva
python -m http.server 3000
```
Acesse em: `http://localhost:3000`
