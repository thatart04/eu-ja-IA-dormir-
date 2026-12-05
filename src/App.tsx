import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Cast,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  Film,
  FlaskConical,
  GitBranch,
  GraduationCap,
  Hourglass,
  Image as ImageIcon,
  Landmark,
  MapPin,
  MessageSquare,
  MonitorSmartphone,
  PenTool,
  Radio,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
  Users,
  Video,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AiGameSection } from './components/AiGameSection';
import { Navbar } from './components/Navbar';
import { TaurianAssistant } from './components/TaurianAssistant';
import { VisualSimulator } from './components/VisualSimulator';
import { WaitlistModal } from './components/WaitlistSection';
import { WelcomeIntroPanel } from './components/WelcomeIntroPanel';
import {
  COURSE_PILLARS,
  FAQ_ITEMS,
  LAB_AREAS,
  ODS_ITEMS,
  OFFICIAL_LOGO_URL,
  ORIGINAL_HERO_IMAGE_URL,
  PIONEER_MEMBERS,
  SCHEDULE_MODULES,
} from './data/courseData';

function HeroWavingMascot() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-16 h-16 shrink-0 drop-shadow-[0_8px_18px_rgba(0,180,216,0.35)] animate-robot-bob"
      aria-hidden="true"
    >
      <line stroke="#00b4d8" strokeWidth="3" x1="60" x2="60" y1="10" y2="24" />
      <circle cx="60" cy="9" fill="#ff853e" r="3.5" />
      <rect fill="#2b1348" height="38" rx="14" stroke="#00b4d8" strokeWidth="2.5" width="54" x="33" y="24" />
      <rect fill="#0b0614" height="20" rx="8" width="40" x="40" y="32" />
      <ellipse cx="50" cy="42" fill="#00b4d8" rx="4" ry="5" />
      <circle cx="51" cy="40.5" fill="#ffffff" r="1.5" />
      <ellipse cx="70" cy="42" fill="#00b4d8" rx="4" ry="5" />
      <circle cx="71" cy="40.5" fill="#ffffff" r="1.5" />
      <path d="M54 49 Q60 53 66 49" fill="none" stroke="#4cd6fb" strokeLinecap="round" strokeWidth="2" />
      <rect fill="#582c83" height="28" rx="10" stroke="#930aee" strokeWidth="2" width="42" x="39" y="64" />
      <circle cx="60" cy="78" fill="#fd6912" r="5" />
      <path d="M39 70 Q24 78 30 88" fill="none" stroke="#fd6912" strokeLinecap="round" strokeWidth="5" />
      <circle cx="30" cy="88" fill="#00b4d8" r="4" />
      <g className="animate-robot-wave">
        <path d="M81 70 Q98 52 94 34" fill="none" stroke="#fd6912" strokeLinecap="round" strokeWidth="5" />
        <circle cx="94" cy="34" fill="#00b4d8" r="5" />
      </g>
    </svg>
  );
}

function LabIcon({ name }: { name: 'image' | 'book' | 'film' | 'pen' | 'terminal' | 'star' }) {
  switch (name) {
    case 'image':
      return <ImageIcon className="w-7 h-7" />;
    case 'book':
      return <BookOpen className="w-7 h-7" />;
    case 'film':
      return <Film className="w-7 h-7" />;
    case 'pen':
      return <PenTool className="w-7 h-7" />;
    case 'terminal':
      return <Terminal className="w-7 h-7" />;
    case 'star':
      return <Star className="w-7 h-7" />;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [showIntroPanel, setShowIntroPanel] = useState(true);
  const [selectedSchedule, setSelectedSchedule] = useState<number | 'all'>(1);
  const [openFaq, setOpenFaq] = useState<string | null>('vagas');
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visibleModules =
    selectedSchedule === 'all'
      ? SCHEDULE_MODULES
      : SCHEDULE_MODULES.filter((m) => m.id === selectedSchedule);

  return (
    <div className="bg-surface text-on-surface min-h-screen relative overflow-x-hidden">
      {showIntroPanel && (
        <WelcomeIntroPanel
          onDismiss={() => {
            setShowIntroPanel(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Apenas 2 robôs sutis de fundo em telas largas (sem poluir leitura no celular) */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <div className="animate-bg-robot-a absolute top-[18%] left-[2%] hidden 2xl:flex flex-col items-center opacity-25 max-w-[130px]">
          <svg className="w-20 h-20 drop-shadow-[0_0_20px_rgba(0,180,216,0.4)]" fill="none" viewBox="0 0 120 120">
            <rect fill="#2b1348" height="44" rx="14" stroke="#00b4d8" strokeWidth="2" width="60" x="30" y="24" />
            <circle cx="50" cy="45" fill="#00b4d8" r="4.5" />
            <circle cx="70" cy="45" fill="#00b4d8" r="4.5" />
            <rect fill="#582c83" height="24" rx="8" stroke="#930aee" strokeWidth="1.5" width="40" x="40" y="72" />
          </svg>
        </div>
        <div className="animate-bg-robot-b absolute bottom-[18%] right-[2%] hidden 2xl:flex flex-col items-center opacity-25 max-w-[130px]">
          <svg className="w-20 h-20 drop-shadow-[0_0_20px_rgba(147,10,238,0.4)]" fill="none" viewBox="0 0 120 120">
            <circle cx="60" cy="60" fill="#1b112e" r="28" stroke="#fd6912" strokeWidth="2" />
            <circle cx="60" cy="60" fill="#0b0614" r="16" stroke="#00b4d8" strokeWidth="1.5" />
            <circle cx="60" cy="60" fill="#00b4d8" r="6" />
          </svg>
        </div>
      </div>

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />

      <main className="w-full pt-20 relative z-10">
        {/* ==========================================
            SEÇÃO 1: HERO (ACESSO IMEDIATO + ROBÔ ACENANDO INTEGRADO)
           ========================================== */}
        <section id="hero" className="relative w-full pt-10 pb-20 md:py-24 overflow-hidden scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col items-start gap-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-secondary text-white text-xs font-bold uppercase tracking-widest shadow-sm">
                    FUTURO DIGITAL • RJ
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-primary-fixed text-primary text-xs font-bold uppercase tracking-wider">
                    Agentes de Inteligência Artificial
                  </span>
                  <button
                    type="button"
                    onClick={() => setWaitlistOpen(true)}
                    className="px-3.5 py-1.5 rounded-full bg-surface-container-highest border border-secondary/50 text-secondary text-xs font-bold uppercase tracking-wider hover:bg-secondary hover:text-white transition-colors cursor-pointer"
                  >
                    1ª Turma Fechada · Entrar na Lista de Espera
                  </button>
                </div>

                {/* Robô Mascote Acenando integrado sem bloquear a tela */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low/90 border border-outline-variant/40">
                  <HeroWavingMascot />
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-snug">
                    <strong className="text-primary">Bem-vindo!</strong> Curso presencial gratuito para{' '}
                    <strong className="text-primary">iniciantes de 15 a 50 anos</strong> — não precisa saber programar.
                  </p>
                </div>

                <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-primary font-bold tracking-tight leading-[1.08]">
                  O futuro é de{' '}
                  <span className="text-secondary underline decoration-orange-brand/40 underline-offset-8">
                    quem cria.
                  </span>
                </h1>

                <p className="text-lg sm:text-xl text-on-surface-variant max-w-2xl leading-relaxed">
                  Laboratório de cultura digital e inteligência artificial na{' '}
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Rua+Camerino+28+Centro+Rio+de+Janeiro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-primary underline decoration-secondary/50 underline-offset-4 hover:text-secondary transition-colors"
                  >
                    Casa da Juventude (Rua Camerino, 28 • Centro, RJ)
                  </a>
                  . Aprenda a criar imagens, vídeos, sites sem código e agentes de IA do zero.
                </p>

                {/* Chamativa com rima e comparação leve */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-secondary/15 via-purple-ultra/10 to-cyan-glow/10 border border-secondary/35 max-w-2xl">
                  <p className="font-headline text-sm sm:text-base text-primary font-semibold leading-snug">
                    &ldquo;É igual maratonar série boa no sofá: você piscou, já tá criando com IA — e de tão bom, nem vai ver o curso passar!&rdquo;
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
                  <a
                    href="#curso-ia"
                    className="btn-glow-orange w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-secondary hover:bg-orange-deep text-white font-headline text-base shadow-[0_8px_24px_-4px_rgba(253,105,18,0.4)] font-bold"
                  >
                    <span>Explorar os 3 Módulos de IA</span>
                    <GitBranch className="w-5 h-5" />
                  </a>
                  <a
                    href="#jornada"
                    className="btn-glow-purple w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-primary font-headline text-base border border-outline-variant/60 font-bold"
                  >
                    <span>Conhecer Metodologia</span>
                    <Compass className="w-5 h-5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setWaitlistOpen(true)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl border border-secondary/50 text-secondary hover:bg-secondary hover:text-white font-headline text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Lista de Espera</span>
                  </button>
                </div>

                {/* Quick Metrics Bar original */}
                <div className="grid grid-cols-3 gap-4 pt-4 w-full">
                  <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-highest/60 flex flex-col gap-1 shadow-sm">
                    <span className="font-headline text-xl md:text-3xl text-primary font-bold">Fechadas</span>
                    <span className="text-xs text-on-surface-variant">Vagas (25 / Turma)</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-highest/60 flex flex-col gap-1 shadow-sm">
                    <span className="font-headline text-xl md:text-3xl text-secondary font-bold">32</span>
                    <span className="text-xs text-on-surface-variant">Encontros (2x/semana)</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-highest/60 flex flex-col gap-1 shadow-sm">
                    <span className="font-headline text-xl md:text-3xl text-purple-deep font-bold">Nov. – Mar.</span>
                    <span className="text-xs text-on-surface-variant">Duração da 1ª Turma</span>
                  </div>
                </div>
              </div>

              {/* Right Hero Visual Original */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-lg lg:max-w-none">
                  <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl bg-surface-container-high aspect-[1/1.05] ring-2 ring-primary/10">
                    <img
                      src={ORIGINAL_HERO_IMAGE_URL}
                      alt="Laboratório de cultura digital e IA do Futuro Digital com jovens e adultos desenvolvendo criações tecnológicas autorais"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-8">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <a
                          href="https://www.google.com/maps/search/?api=1&query=Rua+Camerino+28+Centro+Rio+de+Janeiro"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 rounded-lg bg-surface-container-lowest/95 text-primary text-xs font-bold hover:text-secondary transition-colors inline-flex items-center gap-1"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          Casa da Juventude • Rua Camerino, 28
                        </a>
                        <span className="px-2.5 py-1 rounded-lg bg-cyan-glow text-tertiary-container text-xs font-bold">
                          Cultura &amp; Inovação
                        </span>
                      </div>
                      <p className="font-headline text-lg md:text-xl text-white font-medium">
                        &ldquo;Tecnologia, criatividade e novas possibilidades para o futuro.&rdquo;
                      </p>
                    </div>
                  </div>

                  {/* Floating tag ajustada para não cortar no celular */}
                  <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-4 z-20 p-4 rounded-2xl bg-surface-container-lowest shadow-xl flex items-center gap-3 border border-surface-container-highest">
                    <div className="w-12 h-12 rounded-xl bg-secondary-fixed/50 p-1 flex items-center justify-center shrink-0">
                      <img
                        src={OFFICIAL_LOGO_URL}
                        alt="Ícone Futuro Digital"
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 object-contain fd-logo-adaptive"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-headline text-sm text-primary font-bold">Formação Pública em IA</span>
                      <span className="text-xs text-on-surface-variant">Público: 15 a 50 anos • 100% Gratuito</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 2: O PROJETO FUTURO DIGITAL
           ========================================== */}
        <section id="projeto" className="w-full py-16 md:py-20 bg-surface-container-low/75 relative scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-widest">
                  <Landmark className="w-4 h-4" />
                  <span>Apresentação Institucional</span>
                </div>
                <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold tracking-tight">
                  O Projeto Futuro Digital
                </h2>
                <p className="text-on-surface-variant">
                  Um ecossistema formativo e criativo pioneiro no coração do Rio de Janeiro. Nosso propósito é democratizar o acesso às ferramentas de inteligência artificial, unindo cultura, arte e prática autoral.
                </p>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-surface-container-highest border border-outline-variant/40 flex items-center gap-2">
                <span className="text-xs font-bold text-primary">Inovação e Cultura Digital no RJ</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="interactive-card border border-surface-container-highest/60 p-6 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-headline text-3xl md:text-4xl text-primary font-bold">25</span>
                  <h3 className="font-headline text-base text-primary font-semibold mt-1">Participantes por Turma</h3>
                  <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                    Turmas imersivas com acompanhamento pedagógico individualizado e dinâmicas colaborativas.
                  </p>
                </div>
              </div>

              <div className="interactive-card border border-surface-container-highest/60 p-6 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary-fixed flex items-center justify-center text-secondary">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-headline text-3xl md:text-4xl text-secondary font-bold">32</span>
                  <h3 className="font-headline text-base text-primary font-semibold mt-1">Encontros (2x por semana)</h3>
                  <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                    Sessões presenciais às terças e quintas (14h às 15h30) com laboratório prático e mentoria direta.
                  </p>
                </div>
              </div>

              <div className="interactive-card border border-surface-container-highest/60 p-6 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-purple-deep">
                  <Hourglass className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-headline text-3xl md:text-4xl text-purple-deep font-bold">Nov. – Mar.</span>
                  <h3 className="font-headline text-base text-primary font-semibold mt-1">Duração da 1ª Turma</h3>
                  <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                    De novembro de 2026 até março de 2027: ciclo completo com fundamentos, laboratório e mostra autoral.
                  </p>
                </div>
              </div>

              <div className="interactive-card border border-surface-container-highest/60 p-6 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-headline text-3xl md:text-4xl text-primary font-bold">15 a 50</span>
                  <h3 className="font-headline text-base text-primary font-semibold mt-1">Jovens e Adultos</h3>
                  <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                    Acesso democrático e gratuito a pessoas interessadas em tecnologia, arte e transição digital.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 3: CURSO AGENTES DE IA (3 PILARES -> 8 MÓDULOS)
           ========================================== */}
        <section id="curso-ia" className="w-full py-16 md:py-20 bg-surface/75 relative scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="px-3.5 py-1 rounded-full bg-secondary-fixed text-secondary-container text-xs font-bold uppercase tracking-wider">
                  3 Grandes Pilares · 8 Módulos Práticos
                </span>
                <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold uppercase tracking-wider">
                  100% Gratuito
                </span>
              </div>
              <h2 className="font-headline text-3xl md:text-5xl text-primary font-bold tracking-tight">
                Curso Agentes de Inteligência Artificial
              </h2>
              <p className="text-on-surface-variant">
                Formação pensada para descomplicar a Inteligência Artificial: você aprende desde como conversar com a IA até criar sites e assistentes automáticos sem precisar saber programar antes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {COURSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className={`interactive-card p-8 rounded-3xl flex flex-col justify-between relative ${
                    pillar.highlight
                      ? 'bg-surface-container-lowest border-2 border-secondary shadow-lg'
                      : 'bg-surface-container-low border border-surface-container-highest shadow-sm'
                  }`}
                >
                  {pillar.highlight && (
                    <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-secondary text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      Destaque Central
                    </div>
                  )}
                  <div className="flex flex-col gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl text-white flex items-center justify-center font-headline font-bold shadow-sm ${
                        pillar.highlight ? 'bg-secondary' : 'bg-primary-solid'
                      }`}
                    >
                      {pillar.number}
                    </div>
                    <div>
                      <h3 className="font-headline text-xl text-primary font-bold">{pillar.title}</h3>
                      <p className="text-xs font-semibold text-secondary mt-1">{pillar.plainSubtitle}</p>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{pillar.description}</p>
                    <ul className="space-y-2 pt-2 border-t border-surface-container-highest/60 text-xs text-on-surface">
                      {pillar.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-6 mt-6 border-t border-surface-container-highest">
                    <span className="text-[11px] text-secondary font-bold uppercase tracking-wider">
                      {pillar.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 4: CRONOGRAMA OFICIAL CORRIGIDO (2026–2027)
           ========================================== */}
        <section
          id="cronograma"
          className="w-full py-16 md:py-20 bg-surface-container-low/85 border-t border-surface-container-highest relative scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                  Cronograma Oficial • 2026 – 2027 (Ordem Cronológica)
                </span>
                <h2 className="font-headline text-3xl md:text-4xl text-primary mt-2 font-bold">
                  Agenda Completa dos 8 Módulos
                </h2>
                <p className="text-on-surface-variant mt-3">
                  32 encontros presenciais às <strong>terças e quintas-feiras, das 14h às 15h30</strong>, na Casa da Juventude (Rua Camerino, 28 • Centro, RJ), com os professores <strong>Tiago Taurian</strong> e <strong>Rafael Carvalho</strong>.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-xs font-bold text-primary shrink-0">
                <Calendar className="w-4 h-4 text-secondary" />
                Nov 2026 – Mar 2027 • Mostra Cultural em 11/03
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8" role="tablist">
              {SCHEDULE_MODULES.map((mod) => {
                const isActive = selectedSchedule === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedSchedule(mod.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                      isActive
                        ? 'bg-secondary text-white shadow-md'
                        : 'bg-surface-container-lowest hover:bg-surface-container-high border border-outline-variant/60 text-on-surface-variant'
                    }`}
                  >
                    {mod.tabLabel}
                  </button>
                );
              })}
              <button
                type="button"
                role="tab"
                aria-selected={selectedSchedule === 'all'}
                onClick={() => setSelectedSchedule('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                  selectedSchedule === 'all'
                    ? 'bg-primary-solid text-white shadow-md'
                    : 'bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary'
                }`}
              >
                Ver Todos (8)
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {visibleModules.map((mod) => (
                <div
                  key={mod.id}
                  className="p-6 md:p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-highest shadow-sm"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-5 border-b border-surface-container-highest">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-secondary text-[11px] font-bold uppercase tracking-wider">
                        {mod.period}
                      </span>
                      <h3 className="font-headline text-2xl text-primary mt-2 font-bold">{mod.title}</h3>
                      <p className="text-sm text-on-surface-variant mt-1">{mod.description}</p>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0 text-xs">
                      <span className="px-3 py-1 rounded-lg bg-surface-container-high text-primary font-bold">
                        {mod.teacher}
                      </span>
                      <span className="text-on-surface-variant">Terças e Quintas • 14h às 15h30</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {mod.lessons.map((lesson) => (
                      <div
                        key={lesson.code}
                        className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/40"
                      >
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className="font-bold text-secondary">{lesson.code}</span>
                          <span className="text-on-surface-variant">
                            {lesson.date} • {lesson.weekday}
                          </span>
                        </div>
                        <p className="font-headline text-sm text-primary font-bold">{lesson.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 5: SIMULADOR INTERATIVO
           ========================================== */}
        <VisualSimulator />

        {/* ==========================================
            SEÇÃO 5B: JOGO INTERATIVO DE IA
           ========================================== */}
        <AiGameSection onOpenWaitlist={() => setWaitlistOpen(true)} />

        {/* ==========================================
            SEÇÃO 6: LABORATÓRIO - AS 6 ÁREAS
           ========================================== */}
        <section id="laboratorio" className="w-full py-16 md:py-20 bg-surface-container-low/75 relative scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-widest">
                  <FlaskConical className="w-4 h-4" />
                  <span>Laboratório de Criação</span>
                </div>
                <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold tracking-tight">
                  As 6 Áreas de Experimentação
                </h2>
                <p className="text-on-surface-variant">
                  Um ambiente prático e orientado a projetos, onde arte contemporânea, design e tecnologias atuais se transformam em criações reais.
                </p>
              </div>
              <div className="hidden md:block">
                <span className="px-4 py-2 rounded-xl bg-surface-container-highest text-xs text-primary font-bold">
                  6 Eixos Confirmados
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LAB_AREAS.map((area) => (
                <div
                  key={area.code}
                  className="interactive-card p-7 rounded-3xl bg-surface-container-lowest border border-surface-container-highest/50 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        area.accent === 'orange'
                          ? 'bg-orange-brand/15 text-secondary'
                          : 'bg-primary-fixed text-primary'
                      }`}
                    >
                      <LabIcon name={area.iconName} />
                    </div>
                    <span className="text-xs text-secondary font-bold tracking-wider">{area.code}</span>
                    <h3 className="font-headline text-xl text-primary font-bold">{area.title}</h3>
                    <p className="text-xs font-semibold text-primary/90">{area.plainHint}</p>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{area.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 7: A JORNADA EM 3 ETAPAS
           ========================================== */}
        <section id="jornada" className="w-full py-16 md:py-20 bg-surface/75 relative scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold uppercase tracking-wider">
                Metodologia Pedagógica
              </span>
              <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold tracking-tight">
                A Jornada em 3 Etapas
              </h2>
              <p className="text-on-surface-variant">
                Uma trilha desenhada para transformar curiosidade em capacidade de criação independente de novembro até março.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="interactive-card p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold font-headline text-primary">01</span>
                    <span className="px-3 py-1 rounded-full bg-primary-solid text-white text-xs font-bold">FASE 1</span>
                  </div>
                  <h3 className="font-headline text-2xl text-primary font-bold mb-3">Formação</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Mergulho nos fundamentos práticos de Inteligência Artificial, letramento digital, engenharia de prompts e uso das ferramentas passo a passo.
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-surface-container-highest/60">
                  <span className="text-xs text-primary font-semibold">Foco: Capacitação técnica de base</span>
                </div>
              </div>

              <div className="interactive-card p-8 rounded-3xl bg-surface-container-lowest border-2 border-secondary shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold font-headline text-secondary">02</span>
                    <span className="px-3 py-1 rounded-full bg-secondary text-white text-xs font-bold">FASE 2</span>
                  </div>
                  <h3 className="font-headline text-2xl text-primary font-bold mb-3">Experimentação</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Laboratório prático intensivo, testes de ideias criativas, cruzamento de mídias (áudio, vídeo, sites e texto) e colaboração em equipe.
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-surface-container-highest/60">
                  <span className="text-xs text-secondary font-semibold">Foco: Testes e exploração de linguagens</span>
                </div>
              </div>

              <div className="interactive-card p-8 rounded-3xl bg-surface-container-low border border-surface-container-highest flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold font-headline text-purple-deep">03</span>
                    <span className="px-3 py-1 rounded-full bg-primary-container text-white text-xs font-bold">FASE 3</span>
                  </div>
                  <h3 className="font-headline text-2xl text-primary font-bold mb-3">Produção</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Finalização, refinamento e montagem dos projetos autorais para exibição pública no Demo Day e na Mostra Cultural aberta no Centro do Rio.
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-surface-container-highest/60">
                  <span className="text-xs text-purple-deep font-semibold">Foco: Conclusão e exibição pública</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 8: TURMA PIONEIRA & PROJETOS REAIS
           ========================================== */}
        <section id="pioneiros" className="w-full py-16 md:py-20 bg-surface-container-low/75 relative scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-widest">
                  <GraduationCap className="w-4 h-4" />
                  <span>Hall de Destaque</span>
                </div>
                <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold tracking-tight">
                  Turma Pioneira &amp; Projetos
                </h2>
                <p className="text-on-surface-variant">
                  Conheça os integrantes da 1ª turma pioneira do Futuro Digital e o que eles criaram sob mentoria do professor <strong>Tiago Taurian</strong>.
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-surface-container-highest border border-surface-container-high flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-xs font-bold text-primary">Docência &amp; Mentoria</p>
                  <p className="text-xs text-on-surface-variant">Professor Tiago Taurian</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              {PIONEER_MEMBERS.map((member) => (
                <article
                  key={member.nickname}
                  className="interactive-card border border-surface-container-highest/60 rounded-2xl bg-surface-container-lowest shadow-sm overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full bg-surface-container-high overflow-hidden">
                    <img
                      src={member.projectImage}
                      alt={`Projeto ${member.projectTitle} criado por ${member.nickname}`}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${member.imagePosition ?? 'object-center'}`}
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl ${member.badgeBg} ${member.badgeText} flex items-center justify-center font-bold font-headline text-sm shrink-0`}
                      >
                        {member.initial}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-headline text-lg text-primary font-bold leading-tight">
                          {member.nickname}
                        </h3>
                        <span className="text-[11px] font-semibold text-on-surface-variant">
                          {member.roleLabel ?? 'Pioneiro • 1ª Turma'}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-secondary">{member.projectTitle}</p>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                        {member.projectSummary}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 9: MOSTRA PÚBLICA & DEMO DAY
           ========================================== */}
        <section id="mostra" className="w-full py-16 md:py-20 bg-surface/75 relative scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="p-8 md:p-14 rounded-3xl bg-gradient-to-br from-[#40106b] via-[#582c83] to-[#fd6912] text-white relative overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                      Culminância Criativa · 11/03/2027
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-secondary text-white text-xs font-bold uppercase tracking-wider">
                      Formato Híbrido (Presencial &amp; Online)
                    </span>
                  </div>
                  <h2 className="font-headline text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                    Mostra Pública &amp; Demo Day
                  </h2>
                  <p className="text-white/90 text-base md:text-lg leading-relaxed">
                    O encerramento do ciclo com exibição aberta ao público no{' '}
                    <strong>Centro Municipal de Artes Hélio Oiticica</strong>, no coração cultural do Rio. Um encontro entre criadores, comunidade artística e visitantes.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Centro+Municipal+de+Arte+Helio+Oiticica+Rio+de+Janeiro"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors border border-white/20 block"
                    >
                      <div className="flex items-center justify-between text-secondary-fixed">
                        <Landmark className="w-5 h-5" />
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                      <h4 className="font-headline text-base font-bold mt-2">Local Confirmado (Ver Mapa)</h4>
                      <p className="text-xs text-white/85 mt-0.5">
                        Centro Municipal de Artes Hélio Oiticica • Praça Tiradentes, RJ
                      </p>
                    </a>
                    <div className="p-4 rounded-2xl bg-white/10 border border-white/20">
                      <Cast className="w-5 h-5 text-secondary-fixed" />
                      <h4 className="font-headline text-base font-bold mt-2">Transmissão Híbrida</h4>
                      <p className="text-xs text-white/85 mt-0.5">
                        Exibição presencial interativa e transmissão online ao vivo
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-3 bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-white/20">
                  <span className="text-xs uppercase tracking-wider text-secondary-fixed font-bold">
                    O Que É Apresentado:
                  </span>
                  <ul className="space-y-3 text-sm text-white/95">
                    <li className="flex items-start gap-3">
                      <ImageIcon className="w-5 h-5 text-secondary-fixed shrink-0 mt-0.5" />
                      <span>
                        <strong>Obras Digitais:</strong> artes visuais geradas e curadas pelos alunos
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Cpu className="w-5 h-5 text-secondary-fixed shrink-0 mt-0.5" />
                      <span>
                        <strong>Instalações Visuais:</strong> projeções mapeadas e arte interativa
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MessageSquare className="w-5 h-5 text-secondary-fixed shrink-0 mt-0.5" />
                      <span>
                        <strong>Narrativas Interativas:</strong> histórias dinâmicas e roteiros em IA
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Video className="w-5 h-5 text-secondary-fixed shrink-0 mt-0.5" />
                      <span>
                        <strong>Experiências Audiovisuais:</strong> curtas e sonoridades sintéticas
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MonitorSmartphone className="w-5 h-5 text-secondary-fixed shrink-0 mt-0.5" />
                      <span>
                        <strong>Protótipos Culturais:</strong> ferramentas e soluções tecnológicas locais
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 10: IMPACTO & ALINHAMENTO ODS
           ========================================== */}
        <section id="impacto" className="w-full py-16 md:py-20 bg-surface-container-low/75 relative scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-secondary-fixed text-secondary-container text-xs font-bold uppercase tracking-wider">
                Agenda Global 2030
              </span>
              <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold tracking-tight">
                Impacto &amp; Alinhamento com as ODS
              </h2>
              <p className="text-on-surface-variant">
                O Futuro Digital alinha suas diretrizes pedagógicas e comunitárias aos Objetivos de Desenvolvimento Sustentável da ONU.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ODS_ITEMS.map((ods) => (
                <div
                  key={ods.number}
                  className="interactive-card p-6 rounded-3xl bg-surface-container-lowest border border-surface-container-highest shadow-sm flex items-start gap-4"
                >
                  <div
                    className="w-14 h-14 rounded-2xl text-white flex items-center justify-center font-bold font-headline shrink-0 shadow-sm text-lg"
                    style={{ backgroundColor: ods.color }}
                  >
                    {ods.number}
                  </div>
                  <div>
                    <span className="text-[11px] text-on-surface-variant font-bold uppercase tracking-wider">
                      ODS {ods.number}
                    </span>
                    <h3 className="font-headline text-base text-primary font-bold mt-0.5">{ods.title}</h3>
                    <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">{ods.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 11: NA MÍDIA (RÁDIO TUPI)
           ========================================== */}
        <section id="midia" className="w-full py-16 md:py-20 bg-surface/75 relative scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col gap-2 max-w-2xl mb-12">
              <span className="text-xs text-secondary uppercase font-bold tracking-widest">
                Noticiário &amp; Imprensa
              </span>
              <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold tracking-tight">
                Na Mídia
              </h2>
              <p className="text-on-surface-variant">
                A repercussão do curso e dos projetos do Futuro Digital na imprensa do Rio de Janeiro.
              </p>
            </div>

            <div className="interactive-card p-8 md:p-10 rounded-3xl bg-surface-container-low border border-surface-container-highest shadow-sm flex flex-col md:flex-row items-center gap-8">
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center text-white shrink-0 shadow-md">
                <Radio className="w-10 h-10" />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-secondary-fixed text-secondary-container text-xs font-bold uppercase">
                    Rádio Tupi • Cobertura Exclusiva
                  </span>
                  <span className="text-xs text-on-surface-variant font-medium">Imprensa Carioca</span>
                </div>
                <h3 className="font-headline text-xl md:text-2xl text-primary font-bold">
                  Formação gratuita de IA e Demo Day no Centro de Artes Hélio Oiticica ganham destaque
                </h3>
                <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                  A matéria da Rádio Tupi ressaltou a democratização do conhecimento em Inteligência Artificial no município do Rio, destacando como o Futuro Digital prepara jovens e adultos da cidade para novas linguagens tecnológicas culminando em mostra artística aberta ao público.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SEÇÃO 12: PERGUNTAS FREQUENTES (FAQ) + MAPA + CONVITE
           ========================================== */}
        <section id="faq" className="w-full py-16 md:py-20 bg-surface-container-low/75 relative scroll-mt-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-fixed text-secondary-container text-xs font-bold uppercase tracking-wider mb-2">
                Informações Práticas &amp; Didáticas
              </div>
              <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold tracking-tight">
                Perguntas Frequentes sobre o Curso
              </h2>
              <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                Tire dúvidas sobre pré-requisitos, horários (terças e quintas, 14h–15h30), endereço no Centro do RJ e próxima turma.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-surface-container-lowest shadow-sm border border-surface-container-highest/50 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : item.id)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-headline text-base md:text-lg text-primary font-bold flex items-center gap-3">
                        <ShieldCheck className="w-5 h-5 text-secondary shrink-0" />
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-secondary' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-sm text-on-surface-variant leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Faixa rápida de Localização + Lista de Espera */}
            <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-surface-container-lowest border border-secondary/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-headline text-xl font-bold text-primary">
                  Quer ser avisado quando abrir a próxima turma?
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Casa da Juventude · Rua Camerino, 28 (Centro, RJ) · Perto do VLT Camerino e Metrô Uruguaiana.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Rua+Camerino+28+Centro+Rio+de+Janeiro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl border border-outline-variant text-xs font-bold text-primary hover:bg-surface-container-high inline-flex items-center gap-1.5"
                >
                  <MapPin className="w-4 h-4 text-secondary" />
                  Ver no Mapa
                </a>
                <button
                  type="button"
                  onClick={() => setWaitlistOpen(true)}
                  className="btn-glow-orange px-5 py-3 rounded-xl bg-secondary hover:bg-orange-deep text-white text-xs font-bold cursor-pointer"
                >
                  Entrar na Lista de Espera
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==========================================
          RODAPÉ OFICIAL
         ========================================== */}
      <footer className="w-full bg-surface-container-low text-on-surface pt-16 pb-12 border-t border-surface-container-highest relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-surface-container-highest">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <img
                src={OFFICIAL_LOGO_URL}
                alt="Futuro Digital Logo"
                referrerPolicy="no-referrer"
                className="h-10 w-fit object-contain fd-logo-adaptive"
              />
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Laboratório de cultura digital e inteligência artificial na{' '}
                <strong>Casa da Juventude — Rua Camerino, 28, Centro, RJ</strong>. Curso Agentes de Inteligência Artificial.
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-3">
              <h4 className="text-xs text-secondary font-bold uppercase tracking-wider">Realização</h4>
              <ul className="space-y-1.5 text-xs text-on-surface-variant">
                <li className="font-bold text-primary">IGP Negócios de Impacto (Instituto Gas Petro)</li>
                <li>Equipe F3 Esporte e Cultura</li>
                <li>Visit Rio</li>
                <li>ISSO É Cultura</li>
              </ul>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-3">
              <h4 className="text-xs text-secondary font-bold uppercase tracking-wider">Apoio Institucional</h4>
              <ul className="space-y-1.5 text-xs text-on-surface-variant">
                <li className="font-bold text-primary">Prefeitura da Cidade do Rio de Janeiro</li>
                <li>Secretaria Municipal de Cultura</li>
                <li>Secretaria Especial da Juventude Carioca (JUVRIO)</li>
              </ul>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-3">
              <h4 className="text-xs text-secondary font-bold uppercase tracking-wider">Patrocínio</h4>
              <p className="text-xs font-bold text-primary">Grupo GSH Hemoterapia</p>
              <p className="text-[11px] text-on-surface-variant leading-snug">
                Lei Municipal de Incentivo à Cultura (Lei do ISS).
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-on-surface-variant text-center md:text-left">
              &copy; 2026 Futuro Digital • &ldquo;O futuro é de quem cria.&rdquo; • Agentes de Inteligência Artificial.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-on-surface-variant">
              <span>Rio de Janeiro, RJ</span>
              <span>•</span>
              <span>1ª Turma: Nov. até Março</span>
              <span>•</span>
              <span>100% Gratuito</span>
              <span>•</span>
              <span>15 a 50 Anos</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Botão Voltar ao Topo (canto direito) + TauriaN IA (canto esquerdo) */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Voltar ao topo"
          className="fixed bottom-5 right-4 sm:right-6 z-40 inline-flex items-center gap-1.5 px-3.5 py-3 rounded-full bg-secondary hover:bg-orange-deep text-white text-xs font-bold shadow-xl cursor-pointer transition-all"
        >
          <ArrowUp className="w-4 h-4" />
          <span className="hidden sm:inline">Topo</span>
        </button>
      )}

      <TaurianAssistant onOpenWaitlist={() => setWaitlistOpen(true)} />
      <WaitlistModal open={waitlistOpen} onClose={() => setWaitlistOpen(false)} />
    </div>
  );
}
