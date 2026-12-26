// Projetos do BUILD LOG. Para adicionar um novo: coloque os prints em public/projects/
// e acrescente um item nesta lista. A ordem da lista é a ordem na página.

export type Shot = { src: string; alt: string };

export type Project = {
  id: string;
  name: string;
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
    purpose: 'A rotina hora por hora: mostra o que fazer agora e como a semana está indo.',
    stack: ['React', 'Node', 'Express', 'PostgreSQL', 'Prisma', 'Vitest'],
    kind: 'web',
    what: 'Planejamento por horário, ações que se repetem, visão semanal, progresso e sequência de dias.',
    why: 'Agendas guardam compromissos, mas não mostram o dia inteiro como uma lista de ações.',
    how: 'Regras de negócio num pacote próprio, usado pelo front e pela API, com contas e banco PostgreSQL.',
    result: 'Mais de 300 testes automatizados, das regras às telas.',
    links: [{ label: 'SOURCE', href: 'https://github.com/kaua698/plannio' }],
    shots: [
      { src: img('plannio-hoje.webp'), alt: 'Tela Hoje com a próxima atividade, a rotina do dia e a sequência' },
      { src: img('plannio-semana.webp'), alt: 'Semana com as atividades por horário e o cumprido de cada dia' },
      { src: img('plannio-mobile.webp'), alt: 'Tela Hoje no celular' },
    ],
  },
  {
    id: '002',
    name: 'HARVESTPOINT',
    purpose: 'Projeto em equipe: monitoramento de lotes de manga e uva no Vale do São Francisco.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Leaflet', 'Rails', 'PostgreSQL'],
    kind: 'web',
    what: 'Leituras de sensores, alertas por cultura, mapa das fazendas e janela de colheita.',
    why: 'Acompanhar o clima do próprio lote, e não só a previsão da região.',
    how: 'Minha parte: redesign do front, landing, mapa com contorno e sensores, telas de aspersores e revisão de segurança na API.',
    result: 'Site no ar, integrado à API que a equipe construiu em Rails.',
    links: [
      { label: 'SITE', href: 'https://harvestpoint69.vercel.app' },
      { label: 'SOURCE', href: 'https://github.com/harvestPoint/Frontend' },
    ],
    shots: [
      { src: img('harvestpoint-landing.webp'), alt: 'Página inicial do HarvestPoint' },
      { src: img('harvestpoint-fazenda.webp'), alt: 'Fazenda de demonstração com o contorno dos lotes e os sensores no mapa' },
      { src: img('harvestpoint-mobile.webp'), alt: 'Página inicial no celular' },
    ],
  },
  {
    id: '003',
    name: 'VISE',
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
      { src: img('vise-inicio.webp'), alt: 'Início do Vise com saldo total, receitas, despesas e saúde financeira' },
      { src: img('vise-visao.webp'), alt: 'Visão geral com distribuição de gastos da semana' },
      { src: img('vise-investimentos.webp'), alt: 'Investimentos com patrimônio investido, evolução e rentabilidade contra o CDI' },
    ],
  },
  {
    id: '004',
    name: 'SIGES-PIN',
    purpose: 'Projeto em equipe: gestão do portfólio de inovação da BBTS, da ideia à entrega.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Vite', 'Axios'],
    kind: 'web',
    what: 'Registro de demandas, triagem, pareceres, maturidade em TRL e decisões de governança.',
    why: 'Reunir num só lugar iniciativas que passam por vários perfis e etapas.',
    how: 'Minha parte: landing, login, cadastro, fluxo do demandante e recomendações, com a integração dessas telas à API.',
    result: 'Protótipo navegável com modo demonstração e integração com a API da equipe.',
    links: [
      { label: 'SITE', href: 'https://sigespin-frontend.vercel.app' },
      { label: 'SOURCE', href: 'https://github.com/Squad-36-BBTS/SIGESPIN---FRONTEND' },
    ],
    shots: [
      { src: img('sigespin-landing.webp'), alt: 'Página inicial do SIGES-PIN' },
      { src: img('sigespin-demanda.webp'), alt: 'Cadastro de uma nova demanda de inovação' },
      { src: img('sigespin-mobile.webp'), alt: 'Recomendações no celular, com dados simulados' },
    ],
  },
  {
    id: '005',
    name: 'REGISTRO ALIMENTAR',
    purpose: 'PWA fullstack para acompanhar a alimentação dos pets: metas, plano de refeições e estoque de ração.',
    stack: ['React', 'Vite', 'Node', 'Express', 'MongoDB', 'PWA'],
    kind: 'mobile',
    what: 'Dashboard do dia com metas por pet, registro em um toque, histórico em calendário e relatórios com CSV.',
    why: 'Saber quem já comeu, quando é a próxima refeição e quando a ração vai acabar, com mais de um pet em casa.',
    how: 'API REST com Express e Mongoose, meta sugerida pelo peso, clima do Open-Meteo e tema escuro e claro.',
    result: 'Instala no celular e abre offline com os últimos dados (Workbox).',
    links: [{ label: 'SOURCE', href: 'https://github.com/kaua698/registroalimentar' }],
    shots: [
      { src: img('pet-hoje.webp'), alt: 'Tela Hoje com anéis de meta por pet, próxima refeição, água e dias de ração' },
      { src: img('pet-registrar.webp'), alt: 'Registrar refeição em um toque com a quantidade que falta para a meta' },
      { src: img('pet-relatorios.webp'), alt: 'Relatório semanal com consumo diário contra a meta' },
    ],
  },
  {
    id: '006',
    name: 'APPCLIMA',
    purpose: 'A previsão do tempo como a capa de um jornal, com manchete gerada a partir dos dados.',
    stack: ['Expo SDK 57', 'TypeScript', 'Reanimated', 'Open-Meteo'],
    kind: 'mobile',
    what: '48 horas, 7 dias e o mesmo dia nos últimos 5 anos.',
    why: 'Ler o tempo em 3 segundos, sem ícone para decifrar.',
    how: 'Manchete montada a partir da previsão, GPS com reserva por IP, tema claro e escuro.',
    result: 'Funciona sem internet mostrando a última edição salva.',
    links: [{ label: 'SOURCE', href: 'https://github.com/kaua698/App-Clima' }],
    shots: [
      { src: img('appclima-capa.webp'), alt: 'Capa com temperatura gigante e manchete do dia' },
      { src: img('appclima-48h.webp'), alt: 'Faixa de 48 horas e linha do tempo do que muda' },
      { src: img('appclima-arquivo.webp'), alt: 'Arquivo comparando hoje com os últimos 5 anos' },
    ],
  },
  {
    id: '007',
    name: 'CONSELHO DO DIA',
    purpose: 'Uma ideia estoica para refletir e uma ação para praticar, todo dia.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    kind: 'web',
    what: 'Conselho diário com fonte verificada, prática e reflexões salvas.',
    why: 'Filosofia aplicada em 2 minutos, sem cadastro.',
    how: 'Sem framework: dados em JS, progresso guardado no navegador.',
    result: 'Site leve, acessível e responsivo.',
    links: [{ label: 'SOURCE', href: 'https://github.com/kaua698/Conselhos-Estoicismo' }],
    shots: [
      { src: img('conselho-hoje.webp'), alt: 'Página Hoje com a citação de Marco Aurélio e a prática do dia' },
      { src: img('conselho-pratica.webp'), alt: 'Página Prática' },
      { src: img('conselho-mobile.webp'), alt: 'Versão celular' },
    ],
  },
];

export const teamProjects = ['COMPLEMENTA+ (HORAS COMPLEMENTARES SENAC)'];
