export const OFFICIAL_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBBMERz4X4VgAl27OJjqfd6hEXVAHasyeVUhfbGEwxW8SWPZ1CuIl1YMu-XcvZkpBm_NVAtGGx9pH9VsUAg2BwbLZAQXcYhojrkhKWM7y158ZMq-jFfXn70n9d0Xjmr5kfMR6pW1bYpNTzxVKdMy81erzKKok_MN9yS4QqmEZj6Q7o_Dx3kZgciJ8funTvehYAE8XjZnVJ4njLPQhPqCnKgs1wdPJ7d4Kk4RFAarySmPDytFd5Omu6wZeA';

export const ORIGINAL_HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBADv9J8YgnT-6YIUUL4YTC8cbd1ROtmuQi5sfMvYwgXbfZmVbhw3pOeSpLuprV2pbOQQm47HKZsddF534NzGNi_h1Fz1SLwrrb02TK7eSaOaXuvn05vE-vLsU74gGITpt25kV01B-Lp4DubZgIjsayb0ptnKSrgflneO2PyS7eIbO3HVkYhwgdGLD0bhubDLCHR2YhN1GkNkQbNrOjwyTGbz7WSJUYpSBaUs58kJlbG3dJuenA3UHkCA';

export interface CoursePillar {
  number: string;
  title: string;
  plainSubtitle: string;
  description: string;
  bullets: string[];
  badge: string;
  highlight?: boolean;
}

export interface LabArea {
  code: string;
  title: string;
  plainHint: string;
  description: string;
  iconName: 'image' | 'book' | 'film' | 'pen' | 'terminal' | 'star';
  accent: 'orange' | 'purple';
}

export interface LessonItem {
  code: string;
  date: string;
  weekday: string;
  title: string;
}

export interface ScheduleModule {
  id: number;
  tabLabel: string;
  period: string;
  title: string;
  description: string;
  teacher: string;
  lessons: LessonItem[];
}

export interface PioneerMember {
  initial: string;
  nickname: string;
  roleLabel?: string;
  projectTitle: string;
  projectSummary: string;
  projectImage: string;
  imagePosition?: string;
  badgeBg: string;
  badgeText: string;
}

export interface OdsItem {
  number: string;
  title: string;
  description: string;
  color: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// 3 Grandes Pilares da Formação (desdobrados nos 8 módulos do cronograma)
export const COURSE_PILLARS: CoursePillar[] = [
  {
    number: '01',
    title: 'Fundamentos de IA',
    plainSubtitle: 'Para começar do zero sem medo da tecnologia',
    description:
      'Base conceitual prática sobre como a inteligência artificial funciona, como pedir resultados claros (prompts) e como usar essas ferramentas com ética no dia a dia.',
    bullets: [
      'Como funcionam os modelos de texto e imagem',
      'Comunicação clara com a IA (Engenharia de Prompts)',
      'Uso consciente, ético e acessível para iniciantes',
    ],
    badge: 'Pilar 1 · Módulos 1 a 3',
  },
  {
    number: '02',
    title: 'Agentes Autônomos',
    plainSubtitle: 'Assistentes que executam tarefas em sequência',
    description:
      'Criação de assistentes capazes de pesquisar informações, responder dúvidas, organizar documentos e tomar decisões passo a passo com supervisão humana.',
    bullets: [
      'Assistentes inteligentes em múltiplas etapas',
      'Memória com seus próprios documentos (RAG)',
      'Raciocínio estruturado com revisão humana',
    ],
    badge: 'Pilar 2 · Módulos 4 a 6',
    highlight: true,
  },
  {
    number: '03',
    title: 'Workflows & Automação',
    plainSubtitle: 'Sites, automações e projetos no ar sem programar',
    description:
      'Integração prática dos seus agentes com sites criados sem código, canais de atendimento e rotinas reais para apresentar na Mostra Cultural carioca.',
    bullets: [
      'Criação de plataformas sem código (No-Code)',
      'Conexão automática entre ferramentas e mensagens',
      'Publicação e exibição na Mostra Cultural',
    ],
    badge: 'Pilar 3 · Módulos 7 e 8',
  },
];

// Cronograma Oficial (2026–2027) em ordem cronológica corrigida e dias da semana verificados
export const SCHEDULE_MODULES: ScheduleModule[] = [
  {
    id: 1,
    tabLabel: 'Módulo 1 • Fundamentos',
    period: '03 a 12 Nov 2026 • Módulo 1',
    title: 'Fundamentos da IA',
    description:
      'Introdução ao universo da inteligência artificial, seus conceitos, aplicações práticas e ferramentas essenciais para começar do zero.',
    teacher: 'Prof. Tiago Taurian',
    lessons: [
      { code: 'Aula 1.1', date: '03/11/2026', weekday: 'TER', title: 'O Mundo da Inteligência Artificial' },
      { code: 'Aula 1.2', date: '05/11/2026', weekday: 'QUI', title: 'Como as Máquinas Aprendem a Falar' },
      { code: 'Aula 1.3', date: '10/11/2026', weekday: 'TER', title: 'Agentes de IA na Prática' },
      { code: 'Aula 1.4', date: '12/11/2026', weekday: 'QUI', title: 'Ferramentas e Workspace Profissional' },
    ],
  },
  {
    id: 2,
    tabLabel: 'Módulo 2 • Prompts',
    period: '17 a 26 Nov 2026 • Módulo 2',
    title: 'Engenharia de Prompts',
    description:
      'Aprenda a se comunicar de forma clara e estratégica com a IA para criar textos, imagens e soluções reais.',
    teacher: 'Prof. Tiago Taurian',
    lessons: [
      { code: 'Aula 2.1', date: '17/11/2026', weekday: 'TER', title: 'O Poder do Prompt' },
      { code: 'Aula 2.2', date: '19/11/2026', weekday: 'QUI', title: 'Os Quatro Primeiros Pilares: T, A, U, R' },
      { code: 'Aula 2.3', date: '24/11/2026', weekday: 'TER', title: 'Os Três Últimos Pilares: I, A, N' },
      { code: 'Aula 2.4', date: '26/11/2026', weekday: 'QUI', title: 'Projeto: Construindo um Assistente de IA' },
    ],
  },
  {
    id: 3,
    tabLabel: 'Módulo 3 • Validação',
    period: '01 a 10 Dez 2026 • Módulo 3',
    title: 'Validação de Ideias Reais',
    description:
      'Descubra como identificar necessidades reais das pessoas e testar ideias rapidamente com o apoio da IA.',
    teacher: 'Prof. Tiago Taurian',
    lessons: [
      { code: 'Aula 3.1', date: '01/12/2026', weekday: 'TER', title: 'Encontrando Dores Reais de Mercado' },
      { code: 'Aula 3.2', date: '03/12/2026', weekday: 'QUI', title: 'Framework 5 PM: Validando Ideias' },
      { code: 'Aula 3.3', date: '08/12/2026', weekday: 'TER', title: 'Design Thinking Acelerado por IA' },
      { code: 'Aula 3.4', date: '10/12/2026', weekday: 'QUI', title: 'Testes Rápidos (Fake Door e MVP Concierge)' },
    ],
  },
  {
    id: 4,
    tabLabel: 'Módulo 4 • Negócios',
    period: '15 Dez 2026 a 07 Jan 2027 • Módulo 4',
    title: 'Modelos de Negócios Digitais',
    description:
      'Aprenda a estruturar modelos de negócios digitais viáveis, definindo proposta de valor e preços com apoio de IA.',
    teacher: 'Prof. Rafael Carvalho',
    lessons: [
      { code: 'Aula 4.1', date: '15/12/2026', weekday: 'TER', title: 'A Matemática da Escala: Custos e Retorno' },
      { code: 'Aula 4.2', date: '17/12/2026', weekday: 'QUI', title: 'Como Cobrar: Assinaturas e Estratégias de Preço' },
      { code: 'Aula 4.3', date: '05/01/2027', weekday: 'TER', title: 'Blindagem de Receita: Fidelização de Clientes' },
      { code: 'Aula 4.4', date: '07/01/2027', weekday: 'QUI', title: 'Projeto: Modelando seu Negócio Digital' },
    ],
  },
  {
    id: 5,
    tabLabel: 'Módulo 5 • Marketing',
    period: '12 a 21 Jan 2027 • Módulo 5',
    title: 'Tração e Marketing Digital',
    description:
      'Entenda como atrair, engajar e conquistar clientes usando divulgação digital e automação com apoio de IA.',
    teacher: 'Prof. Rafael Carvalho',
    lessons: [
      { code: 'Aula 5.1', date: '12/01/2027', weekday: 'TER', title: 'Máquina de Aquisição: Autoridade Digital' },
      { code: 'Aula 5.2', date: '14/01/2027', weekday: 'QUI', title: 'Onde o Cliente Está: Google, Redes e Anúncios' },
      { code: 'Aula 5.3', date: '19/01/2027', weekday: 'TER', title: 'Ímãs de Conversão: Conteúdos que Vendem' },
      { code: 'Aula 5.4', date: '21/01/2027', weekday: 'QUI', title: 'Projeto: Seu Funil de Vendas Automatizado' },
    ],
  },
  {
    id: 6,
    tabLabel: 'Módulo 6 • Agentes IA',
    period: '26 Jan a 04 Fev 2027 • Módulo 6',
    title: 'Agentes Autônomos de IA',
    description:
      'Crie assistentes autônomos para automatizar tarefas, organizar processos e dar mais eficiência aos seus projetos.',
    teacher: 'Prof. Rafael Carvalho',
    lessons: [
      { code: 'Aula 6.1', date: '26/01/2027', weekday: 'TER', title: 'IAs que Pensam e Agem em Etapas (ReAct)' },
      { code: 'Aula 6.2', date: '28/01/2027', weekday: 'QUI', title: 'Conectando Ferramentas e Webhooks (n8n)' },
      { code: 'Aula 6.3', date: '02/02/2027', weekday: 'TER', title: 'Ética, Vieses e Privacidade na Prática' },
      { code: 'Aula 6.4', date: '04/02/2027', weekday: 'QUI', title: 'Copilotos, não Substitutos: Supervisão Humana' },
    ],
  },
  {
    id: 7,
    tabLabel: 'Módulo 7 • Lovable',
    period: '18 Fev a 02 Mar 2027 • Módulo 7',
    title: 'No-Code com Lovable',
    description:
      'Crie sites e produtos digitais sem precisar programar, usando ferramentas visuais e IA para lançar soluções completas.',
    teacher: 'Prof. Tiago Taurian',
    lessons: [
      { code: 'Aula 7.1', date: '18/02/2027', weekday: 'QUI', title: 'Criando sem Código: Introdução ao Lovable' },
      { code: 'Aula 7.2', date: '23/02/2027', weekday: 'TER', title: 'Construindo uma Plataforma EAD Completa' },
      { code: 'Aula 7.3', date: '25/02/2027', weekday: 'QUI', title: 'Integrações: Transformando Produto em Negócio' },
      { code: 'Aula 7.4', date: '02/03/2027', weekday: 'TER', title: 'Deploy, Domínio e Lançamento' },
    ],
  },
  {
    id: 8,
    tabLabel: 'Módulo 8 • Grande Salto',
    period: '16 Fev a 11 Mar 2027 • Módulo 8',
    title: 'O Grande Salto',
    description:
      'Consolide seus aprendizados, finalize seu projeto autoral e apresente para o público na Mostra Cultural.',
    teacher: 'Prof. Rafael Carvalho',
    lessons: [
      { code: 'Aula 8.1', date: '16/02/2027', weekday: 'TER', title: 'Planejamento do Projeto Final: Da Ideia à Ação' },
      { code: 'Aula 8.2', date: '04/03/2027', weekday: 'QUI', title: 'Apresentação e Validação dos Projetos' },
      { code: 'Aula 8.3', date: '09/03/2027', weekday: 'TER', title: 'Carreira, Empreendedorismo e Oportunidades' },
      { code: 'Aula 8.4', date: '11/03/2027', weekday: 'QUI', title: 'Mostra Cultural & Demo Day' },
    ],
  },
];

export const LAB_AREAS: LabArea[] = [
  {
    code: 'ÁREA 01',
    title: 'Imagens com IA',
    plainHint: 'Crie artes e cartazes a partir de ideias em texto',
    description:
      'Geração, composição e refino estético com ferramentas de imagem (difusão e controle de estilo) para criar universos visuais autorais.',
    iconName: 'image',
    accent: 'orange',
  },
  {
    code: 'ÁREA 02',
    title: 'Narrativas Digitais',
    plainHint: 'Escreva roteiros, histórias e quadrinhos interativos',
    description:
      'Storytelling interativo, roteiros não lineares, criação de personagens e ficções com apoio de modelos de texto.',
    iconName: 'book',
    accent: 'purple',
  },
  {
    code: 'ÁREA 03',
    title: 'Produção Audiovisual',
    plainHint: 'Produza vídeos curtos, narrações e trilhas sonoras',
    description:
      'Vídeos generativos, animações com IA, voz sintetizada, trilhas sonoras e edição criativa para novos formatos visuais.',
    iconName: 'film',
    accent: 'orange',
  },
  {
    code: 'ÁREA 04',
    title: 'Design Generativo',
    plainHint: 'Monte identidades visuais, logos e protótipos rápidos',
    description:
      'Exploração gráfica, identidades visuais dinâmicas, tipografia criativa e prototipagem de produtos com apoio algorítmico.',
    iconName: 'pen',
    accent: 'purple',
  },
  {
    code: 'ÁREA 05',
    title: 'Experimentação Tecnológica',
    plainHint: 'Teste sensores, visão computacional e apps sem código',
    description:
      'Instalações interativas, automações conectadas, ferramentas no-code e testes práticos em computadores do laboratório.',
    iconName: 'terminal',
    accent: 'purple',
  },
  {
    code: 'ÁREA 06',
    title: 'Projetos Autorais',
    plainHint: 'Tire sua própria ideia do papel com mentoria',
    description:
      'Desenvolvimento individual ou em grupo de propostas com identidade carioca, voltadas para impacto cultural, social ou econômico.',
    iconName: 'star',
    accent: 'orange',
  },
];

export const PIONEER_MEMBERS: PioneerMember[] = [
  {
    initial: 'G',
    nickname: 'Gabe',
    roleLabel: 'Pioneiro • 1ª Turma',
    projectTitle: 'Ondas do Rio',
    projectSummary: 'Série de arte visual generativa inspirada no calçadão e nas montanhas cariocas.',
    projectImage: '/src/assets/images/projeto_gabe_visual_1796425417219.jpg',
    badgeBg: 'bg-primary-fixed',
    badgeText: 'text-primary',
  },
  {
    initial: 'W',
    nickname: 'Wkzix',
    roleLabel: 'Pioneiro • 1ª Turma',
    projectTitle: 'Pulso Sonoro',
    projectSummary: 'Instalação audiovisual que transforma voz e ritmos urbanos em ondas luminosas.',
    projectImage: '/src/assets/images/projeto_wkzix_audio_1796425415660.jpg',
    badgeBg: 'bg-secondary-fixed',
    badgeText: 'text-secondary',
  },
  {
    initial: 'B',
    nickname: 'Bê Bruxo',
    roleLabel: 'Pioneiro • 1ª Turma',
    projectTitle: 'As Vozes da Noite',
    projectSummary: 'Quadrinho digital interativo com múltiplos caminhos escolhidos pelo leitor.',
    projectImage: '/src/assets/images/projeto_bebruxo_narrativa_1796425417670.jpg',
    badgeBg: 'bg-purple-ultra/15',
    badgeText: 'text-purple-ultra',
  },
  {
    initial: 'J',
    nickname: 'Jeff',
    roleLabel: 'Pioneiro • 1ª Turma',
    projectTitle: 'Mapa Cultural Local',
    projectSummary: 'Protótipo sem código para encontrar oficinas e eventos gratuitos no Centro do RJ.',
    projectImage: '/src/assets/images/projeto_jeff_prototipo_1796425418041.jpg',
    badgeBg: 'bg-surface-container-high',
    badgeText: 'text-primary',
  },
  {
    initial: 'V',
    nickname: 'vitorIA',
    roleLabel: 'Colaboradora • 1ª Turma',
    projectTitle: 'Totem, Site & Pesquisa Humanizada',
    projectSummary:
      'Contribuiu com a proposta inicial do Totem, criação e planejamento do site e pesquisa humanizada.',
    projectImage: '/assets/aistudio/IMG-20261204-WA7966_0e1f1941.jpg',
    imagePosition: 'object-[50%_20%]',
    badgeBg: 'bg-secondary/15',
    badgeText: 'text-secondary',
  },
];

export const ODS_ITEMS: OdsItem[] = [
  {
    number: '4',
    title: 'Educação de Qualidade',
    description: 'Formação técnica de ponta, gratuita e acessível a estudantes e adultos sem distinção de renda.',
    color: '#c5192d',
  },
  {
    number: '8',
    title: 'Trabalho Decente e Crescimento Econômico',
    description: 'Capacitação para profissões do presente e do futuro, estimulando autonomia produtiva e renda.',
    color: '#a21942',
  },
  {
    number: '9',
    title: 'Indústria, Inovação e Infraestrutura',
    description: 'Disseminação de tecnologia aberta, agentes inteligentes e experimentação com modelos avançados.',
    color: '#f26a2e',
  },
  {
    number: '10',
    title: 'Redução das Desigualdades',
    description: 'Inclusão de faixas etárias variadas (15 a 50 anos) e acolhimento de perfis em vulnerabilidade.',
    color: '#dd1367',
  },
  {
    number: '11',
    title: 'Cidades e Comunidades Sustentáveis',
    description: 'Valorização da cultura carioca, ocupação de espaços culturais municipais e soluções locais.',
    color: '#fd9d24',
  },
  {
    number: '17',
    title: 'Parcerias e Meios de Implementação',
    description: 'Articulação entre poder público, terceiro setor, patrocinadores e sociedade civil organizada.',
    color: '#19486a',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'vagas',
    question: 'As vagas estão abertas no momento? Qual é o período da turma?',
    answer:
      'As vagas da 1ª turma (25 participantes) estão atualmente fechadas, com aulas de novembro de 2026 até março de 2027 na Casa da Juventude (Rua Camerino, 28 • Centro, RJ). Porém, você já pode entrar na Lista de Espera aqui no site para ser avisado assim que abrirmos a próxima turma!',
  },
  {
    id: 'codigo',
    question: 'É necessário conhecimento avançado de programação prévio?',
    answer:
      'Não! O programa foi desenhado para quem está começando do zero: inicia conversando com a IA em português, avança para ferramentas visuais sem código (No-Code) e só depois mostra automações e agentes passo a passo com apoio dos professores.',
  },
  {
    id: 'gratuito',
    question: 'A formação é inteiramente gratuita?',
    answer:
      'Sim, o Futuro Digital é 100% gratuito. Não há cobrança de matrículas, mensalidades ou materiais. O projeto é viabilizado com incentivo público da Prefeitura da Cidade do Rio de Janeiro via Lei Municipal de Incentivo à Cultura (Lei do ISS) e patrocínio do Grupo GSH Hemoterapia.',
  },
  {
    id: 'horarios',
    question: 'Como se dividem as aulas de novembro até março?',
    answer:
      'São 32 encontros presenciais, 2 vezes por semana (terças e quintas, das 14h às 15h30), divididos em 3 grandes etapas (Formação, Experimentação e Produção) ao longo de 8 módulos práticos.',
  },
  {
    id: 'mostra',
    question: 'Como funciona a Mostra Pública no Centro Municipal Hélio Oiticica?',
    answer:
      'No encerramento (11/03/2027), todos os participantes apresentam um projeto autoral — artes digitais, instalações visuais, histórias interativas ou protótipos — em exposição aberta ao público no Centro Municipal de Artes Hélio Oiticica (Praça Tiradentes, RJ), com transmissão online.',
  },
];
