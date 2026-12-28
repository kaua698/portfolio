// Dados pessoais e textos fixos do portfólio. Edite aqui, não nos componentes.

export const profile = {
  name: 'KAUÃ',
  fullName: 'Kauã Oliveira Matos Borba',
  role: 'SOFTWARE DEVELOPER',
  course: 'ADS',
  tagline: 'Eu transformo problemas em sistemas que funcionam, no celular e na web.',
  statement: 'Começo pelo problema, desenho a interface e só paro quando funciona no aparelho de verdade.',
  about:
    'Estudante de Análise e Desenvolvimento de Sistemas no SENAC, com foco em web e mobile. Gosto de app que funciona offline, abre rápido e não precisa de manual: finanças, rotina, clima.',
  facts: [
    { label: 'FORMAÇÃO', value: 'ADS · SENAC (TADS49)' },
    { label: 'FOCO', value: 'React Native · React · JavaScript' },
    { label: 'BUSCANDO', value: 'Estágio em desenvolvimento', signal: true },
  ],
  // Deixe vazio para esconder o botão de e-mail
  email: '',
  // Deixe vazio para esconder o botão de currículo. Com o PDF em public/, use `${import.meta.env.BASE_URL}curriculo.pdf`
  cv: '',
  github: 'https://github.com/kaua698',
  linkedin: 'https://www.linkedin.com/in/kau%C3%A3-oliveira-9212153a9/',
};

export const evolution = [
  { year: '2025', state: 'INITIALIZING', text: 'Início da formação em ADS no SENAC. Lógica, HTML, CSS e JavaScript.' },
  { year: '2026', state: 'BUILDING', text: 'React, Node/Express e Firebase em projetos de equipe e próprios.' },
  { year: '2026', state: 'SHIPPING', text: 'Plannio, HarvestPoint e SIGES-PIN na web; Vise e APPCLIMA no celular.' },
  { year: 'NEXT', state: 'INTERNSHIP', text: 'Primeira experiência profissional em um time de produto.', next: true },
];

export const capabilities = [
  { area: 'MOBILE', tech: 'React Native · Expo · TypeScript', text: 'Apps com GPS, mapas, cache offline e animação.', seen: 'VISE · APPCLIMA' },
  { area: 'FRONT', tech: 'React · Vite · Tailwind', text: 'Interfaces de produto, dashboards e mapas.', seen: 'PLANNIO · HARVESTPOINT · SIGES-PIN' },
  { area: 'CORE', tech: 'JavaScript · HTML · CSS', text: 'A base: DOM, eventos, APIs e sites sem framework.', seen: 'CONSELHO DO DIA' },
  { area: 'BACK', tech: 'Node · Express · PostgreSQL', text: 'APIs REST com login JWT, histórico e CRUD. Firebase quando o projeto pede.', seen: 'PLANNIO' },
  { area: 'SOURCE', tech: 'Git · GitHub', text: 'Versionamento, README de verdade e histórico limpo.', seen: 'TODOS OS PROJETOS' },
  { area: 'LEARNING', tech: 'GSAP · Python', text: 'Motion na web e ciência de dados nas aulas.', seen: 'ESTE PORTFÓLIO' },
];

export const marquee = ['REACT NATIVE', 'EXPO', 'TYPESCRIPT', 'REACT', 'NODE', 'EXPRESS', 'POSTGRESQL', 'FIREBASE', 'GSAP', 'GIT'];
