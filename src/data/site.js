// Textos em { pt, en }; os componentes escolhem o idioma com tr() (src/i18n.js).
export const experience = [
  {
    date: { pt: '09/2025 — atual', en: 'Sep 2025 — present' },
    title: { pt: 'Estágio em Data Analytics', en: 'Data Analytics Intern' },
    org: 'XP Inc. · People Analytics',
    bullets: [
      {
        pt: 'Biblioteca de 16 visuais para Power BI e dashboards entre os 1% mais usados da XP.',
        en: 'Library of 16 custom Power BI visuals, and dashboards among the top 1% most used at XP.'
      },
      {
        pt: 'Ranqueamento de 40 mil currículos com IA no programa Future.',
        en: 'AI ranking of 40,000 résumés for the Future program.'
      },
      {
        pt: 'Fluxo multiagente em WSL com OMP e MCP, integrado a Databricks, Azure DevOps, Power BI, Greenhouse e SAP.',
        en: 'Multi-agent workflow on WSL with OMP and MCP, integrated with Databricks, Azure DevOps, Power BI, Greenhouse and SAP.'
      },
      {
        pt: 'Relatórios diários e semanais ao CHRO e KPIs de recrutamento: NPS, D90 e Aderência ao Método.',
        en: 'Daily and weekly reports to the CHRO and recruiting KPIs: NPS, D90 and process adherence.'
      }
    ],
    chips: []
  },
  {
    date: { pt: '10/2024 — 09/2025', en: 'Oct 2024 — Sep 2025' },
    title: { pt: 'Estágio em Desenvolvimento Full Stack', en: 'Full Stack Development Intern' },
    org: { pt: 'Secretaria Municipal de Direitos Humanos e Cidadania · SP', en: 'São Paulo City Department of Human Rights and Citizenship' },
    bullets: [
      {
        pt: 'SIAD: sistema web oficial de atendimentos e concessão de benefícios da rede municipal, no back-end e no front-end.',
        en: 'SIAD: the official web system for citizen services and benefit grants across the city network, on back end and front end.'
      },
      {
        pt: 'Liderei o módulo de gestão de projetos da secretaria e criei formulários públicos de coleta de dados.',
        en: 'Led the department’s project management module and built public data collection forms.'
      }
    ],
    chips: ['PHP', 'Laravel', 'Filament']
  },
  {
    date: { pt: '02/2024 — 11/2024', en: 'Feb 2024 — Nov 2024' },
    title: { pt: 'Residência em Engenharia de Software', en: 'Software Engineering Residency' },
    org: 'MackLeaps',
    bullets: [
      {
        pt: 'Protótipo de marketplace B2B validado com o cliente, com economia demonstrada de até 30% no tempo de aquisição de plantas. Virou a base da versão final.',
        en: 'B2B marketplace prototype validated with the client, showing up to 30% less time to source plants. It became the base of the final version.'
      }
    ],
    chips: ['React', 'TypeScript', 'Node.js', 'Prisma']
  },
  {
    date: '2023 — 2026',
    title: { pt: 'Ciência da Computação', en: 'Computer Science (BSc)' },
    org: { pt: 'Universidade Presbiteriana Mackenzie · conclusão em dez/2026', en: 'Mackenzie Presbyterian University · graduating Dec 2026' },
    bullets: [
      {
        pt: 'Inglês fluente (EF SET C2), espanhol intermediário.',
        en: 'Fluent English (EF SET C2), intermediate Spanish.'
      }
    ],
    chips: []
  }
]

export const stack = [
  { title: { pt: 'BI e visualização', en: 'BI and visualization' }, items: ['Power BI', 'DAX', 'PBIP', { pt: 'Visuais em TypeScript', en: 'TypeScript visuals' }, 'Figma', 'Excel'] },
  { title: { pt: 'Dados', en: 'Data' }, items: ['SQL', 'PostgreSQL', 'SQL Server', 'Databricks', 'PySpark', 'ETL', { pt: 'Modelagem dimensional', en: 'Dimensional modeling' }, 'Data quality'] },
  { title: { pt: 'Programação', en: 'Programming' }, items: ['Python', 'Pandas', 'TypeScript', 'HTML'] },
  { title: { pt: 'IA e ML', en: 'AI and ML' }, items: [{ pt: 'Multiagentes', en: 'Multi-agent systems' }, 'MCP', 'LLM', { pt: 'Engenharia de prompt', en: 'Prompt engineering' }, 'PyTorch', { pt: 'Modelagem preditiva', en: 'Predictive modeling' }] },
  { title: 'People Analytics', items: [{ pt: 'Funil de recrutamento', en: 'Recruiting funnel' }, 'NPS', 'D90', 'SLA', 'Greenhouse', 'SAP'] },
  { title: { pt: 'Ferramentas', en: 'Tools' }, items: ['Linux (WSL)', 'Git', 'GitHub', 'Copilot', 'Azure DevOps', 'Scrum', 'Kanban'] }
]

export const contacts = [
  { label: 'E-MAIL →', href: 'mailto:hondadanilo6@gmail.com', primary: true },
  { label: 'LINKEDIN ↗', href: 'https://www.linkedin.com/in/danilohonda' },
  { label: 'GITHUB ↗', href: 'https://github.com/DaniloHonda' }
]
