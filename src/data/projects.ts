// Projetos do BUILD LOG. Para adicionar um novo: coloque os prints em public/projects/
// e acrescente um item nesta lista. A ordem da lista é a ordem na página.

export type Shot = { src: string; alt: string };

export type Project = {
  id: string;
  name: string;
  // Autoria, como aparece no site
  role: string;
  // Em equipe: a cena mostra a sua parte (how) no lugar do resultado
  team?: boolean;
  // Fica em "Outros arquivos", sem cena própria
  secondary?: boolean;
  purpose: string;
  stack: string[];
  kind: 'mobile' | 'web';
  what: string;
  why: string;
  how: string;
  result: string;
  links: { label: string; href: string }[];
  // true quando o código não é público
  restricted?: boolean;
  shots: Shot[];
};

const img = (file: string) => `${import.meta.env.BASE_URL}projects/${file}`;

export const projects: Project[] = [
  {
    id: '001',
    name: 'PLANNIO',
    role: 'PROJETO INDIVIDUAL',
    purpose: 'A rotina hora por hora: mostra o que fazer agora e como a semana está indo.',
    stack: ['React', 'Node', 'Express', 'PostgreSQL', 'Prisma', 'Vitest'],
    kind: 'web',
    what: 'Planejamento por horário, ações que se repetem, visão semanal, progresso e sequência de dias.',
    why: 'Agendas guardam compromissos, mas não mostram o dia inteiro como uma lista de ações.',
    how: 'Regras de negócio num pacote próprio, usado pelo front e pela API, com contas e banco PostgreSQL.',
    result: 'Mais de 300 testes automatizados, das regras às telas.',
    links: [
      { label: 'SITE', href: 'https://planniopv.vercel.app' },
      { label: 'CÓDIGO', href: 'https://github.com/kaua698/plannio' },
    ],
    shots: [
      { src: img('plannio-hoje.webp'), alt: 'Tela Hoje com a atividade de agora, a rotina do dia, as prioridades e a sequência' },
      { src: img('plannio-semana.webp'), alt: 'Semana com as atividades por horário e o cumprido de cada dia' },
      { src: img('plannio-estudos.webp'), alt: 'Estudos com as revisões do dia, o horário de estudo e as matérias' },
      { src: img('plannio-progresso.webp'), alt: 'Progresso da semana, tempo por categoria e mapa de constância' },
      { src: img('plannio-mobile.webp'), alt: 'Tela Hoje no celular' },
    ],
  },
  {
    id: '002',
    name: 'HARVESTPOINT',
    role: 'EM EQUIPE',
    team: true,
    purpose: 'Monitoramento de lotes de manga e uva no Vale do São Francisco.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Leaflet', 'Rails', 'PostgreSQL'],
    kind: 'web',
    what: 'Leituras de sensores, alertas por cultura, mapa das fazendas e janela de colheita.',
    why: 'Acompanhar o clima do próprio lote, e não só a previsão da região.',
    how: 'Redesign do front, landing, mapa com contorno e sensores, telas de aspersores e revisão de segurança na API.',
    result: 'Site no ar, integrado à API que a equipe construiu em Rails.',
    links: [
      { label: 'SITE', href: 'https://harvestpoint69.vercel.app' },
      { label: 'CÓDIGO', href: 'https://github.com/harvestPoint/Frontend' },
    ],
    shots: [
      { src: img('harvestpoint-fazenda.webp'), alt: 'Fazenda de demonstração com o contorno dos lotes e os sensores no mapa' },
      { src: img('harvestpoint-landing.webp'), alt: 'Página inicial do HarvestPoint' },
      { src: img('harvestpoint-colheita.webp'), alt: 'Janela de colheita de cada lote na linha do tempo' },
      { src: img('harvestpoint-exportacao.webp'), alt: 'Meses de exportação comparados com a colheita prevista' },
      { src: img('harvestpoint-mobile.webp'), alt: 'Página inicial no celular' },
    ],
  },
  {
    id: '003',
    name: 'VISE',
    role: 'PROJETO INDIVIDUAL',
    purpose: 'Finanças pessoais que funcionam offline: investimentos, dívidas, metas, orçamento e patrimônio.',
    stack: ['React Native', 'Expo', 'JavaScript', 'SVG'],
    kind: 'mobile',
    what: 'Transações, metas, dívidas com Snowball e Avalanche, carteira e cotações.',
    why: 'Controle financeiro no próprio celular. Conta e sincronização são opcionais.',
    how: 'AsyncStorage e SecureStore, gráficos próprios em SVG, cotações com cache e fonte reserva.',
    result: 'Mais de 1.500 testes de regressão e APK gerado com EAS.',
    links: [],
    restricted: true,
    shots: [
      { src: img('vise-inicio.webp'), alt: 'Início com saldo acumulado, receitas e despesas do mês' },
      { src: img('vise-analise.webp'), alt: 'Análise do mês com as despesas por categoria' },
      { src: img('vise-patrimonio.webp'), alt: 'Patrimônio com saldo, investimentos, dívidas e evolução' },
      { src: img('vise-metas.webp'), alt: 'Metas com o valor guardado e o ritmo de cada prazo' },
    ],
  },
  {
    id: '004',
    name: 'SIGES-PIN',
    role: 'EM EQUIPE',
    team: true,
    purpose: 'Gestão do portfólio de inovação da BBTS, da ideia à entrega.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Vite', 'Axios'],
    kind: 'web',
    what: 'Registro de demandas, triagem, pareceres, maturidade em TRL e decisões de governança.',
    why: 'Reunir num só lugar iniciativas que passam por vários perfis e etapas.',
    how: 'Landing, login, cadastro, fluxo do demandante e recomendações, com a integração dessas telas à API.',
    result: 'Protótipo navegável com modo demonstração e integração com a API da equipe.',
    links: [
      { label: 'SITE', href: 'https://sigespin-frontend.vercel.app' },
      { label: 'CÓDIGO', href: 'https://github.com/Squad-36-BBTS/SIGESPIN---FRONTEND' },
    ],
    shots: [
      { src: img('sigespin-demanda.webp'), alt: 'Cadastro de uma nova demanda de inovação' },
      { src: img('sigespin-ia.webp'), alt: 'Sugestão simulada de hipótese, TRL e arena no cadastro da demanda' },
      { src: img('sigespin-recomendacoes.webp'), alt: 'Recomendações recebidas pelo demandante, com a decisão registrada' },
      { src: img('sigespin-landing.webp'), alt: 'Página inicial do SIGES-PIN' },
      { src: img('sigespin-mobile.webp'), alt: 'Página inicial no celular' },
    ],
  },
  {
    id: '005',
    name: 'NUBLO',
    role: 'PROJETO INDIVIDUAL',
    purpose: 'A previsão do tempo em uma manchete, sobre um céu que muda com o clima e a hora.',
    stack: ['Expo SDK 57', 'TypeScript', 'Reanimated', 'Open-Meteo'],
    kind: 'mobile',
    what: '48 horas, 7 dias e o mesmo dia nos últimos 5 anos.',
    why: 'Ler o tempo em 3 segundos, numa frase.',
    how: 'Manchete montada a partir da previsão, GPS com reserva por IP, céu animado de dia e de noite.',
    result: 'Funciona sem internet mostrando a última edição salva.',
    links: [{ label: 'CÓDIGO', href: 'https://github.com/kaua698/App-Clima' }],
    shots: [
      { src: img('nublo-capa.webp'), alt: 'Capa com temperatura gigante e manchete do dia' },
      { src: img('nublo-48h.webp'), alt: 'Gráfico de 48 horas e linha do tempo do que muda' },
      { src: img('nublo-arquivo.webp'), alt: 'Arquivo comparando hoje com os últimos 5 anos' },
      { src: img('nublo-cidades.webp'), alt: 'Busca e cidades salvas com a temperatura de agora' },
    ],
  },
  {
    id: '006',
    name: 'CONSELHO DO DIA',
    role: 'PROJETO INDIVIDUAL',
    secondary: true,
    purpose: 'Uma ideia estoica para refletir e uma ação para praticar, todo dia.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    kind: 'web',
    what: 'Conselho diário com fonte verificada, prática e reflexões salvas.',
    why: 'Filosofia aplicada em 2 minutos, sem cadastro.',
    how: 'Sem framework: dados em JS, progresso guardado no navegador.',
    result: 'Site leve, acessível e responsivo.',
    links: [{ label: 'CÓDIGO', href: 'https://github.com/kaua698/Conselhos-Estoicismo' }],
    shots: [
      { src: img('conselho-hoje.webp'), alt: 'Página Hoje com a citação de Marco Aurélio e o ritmo do mês' },
      { src: img('conselho-explorar.webp'), alt: 'Explorar por situação ou por tema' },
      { src: img('conselho-reflexoes.webp'), alt: 'Reflexões salvas com as respostas de cada dia' },
      { src: img('conselho-pratica.webp'), alt: 'Página Prática com o exercício de perspectiva' },
      { src: img('conselho-mobile.webp'), alt: 'Versão celular' },
    ],
  },
];
