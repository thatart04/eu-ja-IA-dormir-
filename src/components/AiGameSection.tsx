import { Flame, Gamepad2, Heart, Play, RotateCcw, Sparkles, Trophy, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';
type GameMode = 'agente' | 'detector';
type RobotMood = 'idle' | 'happy' | 'oops';

interface AgentQuestion {
  situation: string;
  options: { label: string; isCorrect: boolean; reaction: string }[];
  tip: string;
}

interface DetectorQuestion {
  prompt: string;
  context: string;
  isAi: boolean;
  explanation: string;
}

const AGENT_QUESTIONS: AgentQuestion[] = [
  {
    situation: 'Você pediu pro Agente criar um convite para um evento no Centro do RJ, mas ele escreveu um texto gigante e chato. Como consertar?',
    options: [
      {
        label: 'Dizer: "Escreva mais bonito por favor"',
        isCorrect: false,
        reaction: 'O robô escreveu um poema de 4 páginas sobre o bonde de Santa Teresa!',
      },
      {
        label: 'Dar contexto: "3 linhas animadas para jovens de 15 a 30 anos no Instagram, com local e horário"',
        isCorrect: true,
        reaction: 'Na mosca! O Agente gerou um convite curto, direto e pronto pra postar.',
      },
      {
        label: 'Desligar o computador e fazer tudo na mão',
        isCorrect: false,
        reaction: 'Calma! A IA é sua parceira — só precisava de uma instrução mais clara.',
      },
    ],
    tip: 'Prompts claros dizem para quem é, onde vai ser usado e qual o tamanho ideal.',
  },
  {
    situation: 'Um pequeno comércio de bairro recebe 50 mensagens iguais por dia perguntando o horário e o endereço no WhatsApp.',
    options: [
      {
        label: 'Criar um Agente de Atendimento com as respostas certas e encaminhar casos especiais pra você',
        isCorrect: true,
        reaction: 'Perfeito! Você economizou horas por dia e ainda atende melhor os clientes.',
      },
      {
        label: 'Responder só às sextas-feiras',
        isCorrect: false,
        reaction: 'Os clientes foram comprar na loja da esquina antes da sexta chegar!',
      },
      {
        label: 'Pedir pra IA inventar um endereço novo todo dia',
        isCorrect: false,
        reaction: 'O robô mandou todo mundo pra Ilha de Paquetá por engano!',
      },
    ],
    tip: 'Agentes automatizam tarefas repetitivas enquanto você cuida das decisões importantes.',
  },
  {
    situation: 'Você quer montar um site simples para mostrar suas fotos e trabalhos, mas nunca programou na vida.',
    options: [
      {
        label: 'Desistir porque precisa estudar 5 anos de código antes',
        isCorrect: false,
        reaction: 'Nada disso! Hoje já dá pra criar protótipos conversando em português.',
      },
      {
        label: 'Descrever as seções em uma ferramenta No-Code com IA e ir ajustando visualmente',
        isCorrect: true,
        reaction: 'Mandou bem! Seu portfólio ficou pronto no celular e no computador.',
      },
      {
        label: 'Digitar "faz um site aí" sem dizer sobre o que é',
        isCorrect: false,
        reaction: 'O robô fez uma loja de ração espacial em vez do seu portfólio de fotos!',
      },
    ],
    tip: 'No Módulo 7 do curso você cria sites e apps completos sem precisar programar.',
  },
  {
    situation: 'A IA gerou um resumo ótimo de um texto, mas citou uma data histórica que parece suspeita.',
    options: [
      {
        label: 'Confiar 100% porque robôs nunca erram',
        isCorrect: false,
        reaction: 'Pegadinha! O robô chutou que o Cristo Redentor foi inaugurado em 1810.',
      },
      {
        label: 'Publicar direto sem ler',
        isCorrect: false,
        reaction: 'Oops! A galera nos comentários percebeu o erro na hora.',
      },
      {
        label: 'Checar a fonte e usar supervisão humana antes de publicar',
        isCorrect: true,
        reaction: 'Olho clínico! IA é copiloto, quem tem a palavra final é você.',
      },
    ],
    tip: 'IAs podem "alucinar" fatos. Revisão humana sempre garante qualidade e verdade.',
  },
  {
    situation: 'Você precisa criar uma imagem única com as cores do seu projeto cultural (roxo e laranja) para um cartaz.',
    options: [
      {
        label: 'Descrever estilo, iluminação, cores (roxo e laranja) e o clima da cena no Rio',
        isCorrect: true,
        reaction: 'Uau! Saiu uma arte autoral digna da Mostra no Centro Hélio Oiticica.',
      },
      {
        label: 'Pedir apenas "imagem legal"',
        isCorrect: false,
        reaction: 'O robô gerou um clip-art genérico de escritório cinza dos anos 90.',
      },
      {
        label: 'Escrever o pedido todo em letras maiúsculas gritando',
        isCorrect: false,
        reaction: 'A IA não ouve mais alto quando você grita em CAPS LOCK!',
      },
    ],
    tip: 'Direção de arte em texto (estilo, luz, cores e cenário) transforma imagens comuns em arte.',
  },
  {
    situation: 'Você quer que um Agente responda dúvidas usando APENAS o PDF oficial com as regras da sua oficina.',
    options: [
      {
        label: 'Conectar o PDF como memória do agente (busca em documentos / RAG)',
        isCorrect: true,
        reaction: 'Show! Agora o agente consulta seu PDF antes de responder e não inventa moda.',
      },
      {
        label: 'Colar o PDF inteiro dentro de um SMS',
        isCorrect: false,
        reaction: 'O celular travou tentando enviar 400 mensagens seguidas!',
      },
      {
        label: 'Pedir pra ele adivinhar as regras pelo nome da oficina',
        isCorrect: false,
        reaction: 'O agente inventou que a oficina começa às 4h da manhã com aula de surf!',
      },
    ],
    tip: 'Dar seus próprios documentos como base (RAG) deixa o agente preciso e confiável.',
  },
  {
    situation: 'Você tem uma ideia de negócio para o bairro, mas não sabe se as pessoas pagariam por ela.',
    options: [
      {
        label: 'Gastar todo seu dinheiro fazendo estoque antes de perguntar pra alguém',
        isCorrect: false,
        reaction: 'Eita! Sobraram 500 caixas na sala e nenhum comprador ainda.',
      },
      {
        label: 'Usar a IA para montar uma pesquisa rápida e testar a ideia com moradores reais',
        isCorrect: true,
        reaction: 'Estratégia pura! Você descobriu o que as pessoas realmente querem sem gastar nada.',
      },
      {
        label: 'Perguntar só para a sua tia se a ideia é boa',
        isCorrect: false,
        reaction: 'Sua tia disse que é genial por amor, mas o mercado funciona diferente!',
      },
    ],
    tip: 'Validar ideias reais com baixo custo economiza tempo, dinheiro e energia.',
  },
  {
    situation: 'Chegou o grande dia de apresentar seu projeto na Mostra Cultural do Futuro Digital!',
    options: [
      {
        label: 'Contar a história do problema real que você resolveu e mostrar funcionando ao vivo',
        isCorrect: true,
        reaction: 'Aplausos no Hélio Oiticica! Público conectado e curioso com seu projeto.',
      },
      {
        label: 'Ler 40 slides cheios de texto pequeno sem mostrar o projeto',
        isCorrect: false,
        reaction: 'Metade da plateia foi pegar café antes do slide 12!',
      },
      {
        label: 'Falar só palavras difíceis em inglês pra parecer complicado',
        isCorrect: false,
        reaction: 'Comunicação simples e humana conquista muito mais gente.',
      },
    ],
    tip: 'Tecnologia de verdade é aquela que qualquer pessoa entende e sente vontade de usar.',
  },
];

const DETECTOR_QUESTIONS: DetectorQuestion[] = [
  {
    prompt: '"Na Rua Camerino, o sol bate na calçada quente enquanto o pessoal sobe a escada rindo do café derramado na mochila."',
    context: 'Cena cotidiana descrita em oficina de escrita',
    isAi: false,
    explanation: 'Escrita humana! Tem detalhes sensoriais espontâneos e específicos do dia a dia carioca.',
  },
  {
    prompt: '"Em um mundo em constante evolução tecnológica, sinergias disruptivas impulsionam ecossistemas criativos rumo à excelência."',
    context: 'Parágrafo de apresentação de projeto',
    isAi: true,
    explanation: 'Clássico texto genérico de IA sem revisar: cheio de chavões abstratos ("sinergias disruptivas", "excelência").',
  },
  {
    prompt: '"A Praça Tiradentes reúne história, teatros e o Centro Hélio Oiticica, onde jovens expõem arte digital e protótipos gratuitos."',
    context: 'Descrição cultural do Centro do Rio',
    isAi: false,
    explanation: 'Texto autoral com referência geográfica e cultural real do Rio de Janeiro.',
  },
  {
    prompt: '"Certamente! Aqui estão 5 dicas incríveis para potencializar sua jornada transformadora com inteligência artificial hoje mesmo!"',
    context: 'Início de resposta de chat',
    isAi: true,
    explanation: 'Típica abertura automática de chatbot ("Certamente! Aqui estão...", "potencializar jornada").',
  },
  {
    prompt: '"Misturei o desenho do calçadão de Copacabana com cores neon e meu avô achou que era capa de disco antigo."',
    context: 'Relato de criação visual na turma',
    isAi: false,
    explanation: 'Relato humano autêntico, com humor afetivo e memória pessoal.',
  },
  {
    prompt: '"Além disso, é importante ressaltar que a implementação estratégica promove resultados otimizados em múltiplas verticais."',
    context: 'Conclusão de apresentação',
    isAi: true,
    explanation: 'Conectivos repetitivos ("Além disso, é importante ressaltar") + jargão corporativo vago típicos de IA sem ajuste.',
  },
];

function playSound(type: 'good' | 'bad' | 'win', muted: boolean) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'good') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === 'bad') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.32);
    }
  } catch {
    // Ignore audio context restrictions
  }
}

function GameRobot({ mood }: { mood: RobotMood }) {
  const eyeColor = mood === 'oops' ? '#fd6912' : '#00b4d8';
  return (
    <svg
      viewBox="0 0 110 110"
      className={`w-20 h-20 shrink-0 transition-transform duration-200 ${
        mood === 'happy' ? 'scale-110 -translate-y-1' : mood === 'oops' ? 'rotate-6' : ''
      }`}
      fill="none"
      aria-hidden="true"
    >
      <line x1="55" y1="8" x2="55" y2="20" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" />
      <circle cx="55" cy="7" r="4" fill={mood === 'happy' ? '#4ade80' : '#fd6912'} />
      <rect x="27" y="20" width="56" height="38" rx="14" fill="#2b1348" stroke={eyeColor} strokeWidth="2.5" />
      <rect x="35" y="28" width="40" height="20" rx="7" fill="#0b0614" />
      {mood === 'oops' ? (
        <>
          <path d="M41 35 L49 41 M49 35 L41 41" stroke="#fd6912" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M61 35 L69 41 M69 35 L61 41" stroke="#fd6912" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M48 46 Q55 42 62 46" stroke="#fd6912" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="45" cy="38" r="4.5" fill={eyeColor} />
          <circle cx="65" cy="38" r="4.5" fill={eyeColor} />
          <path
            d={mood === 'happy' ? 'M46 43 Q55 51 64 43' : 'M49 45 Q55 48 61 45'}
            stroke="#4cd6fb"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      )}
      <rect x="35" y="61" width="40" height="26" rx="9" fill="#582c83" stroke="#930aee" strokeWidth="2" />
      <circle cx="55" cy="74" r="5" fill={mood === 'happy' ? '#4ade80' : '#fd6912'} />
    </svg>
  );
}

interface AiGameSectionProps {
  onOpenWaitlist: () => void;
}

export function AiGameSection({ onOpenWaitlist }: AiGameSectionProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [mode, setMode] = useState<GameMode>('agente');
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(15);
  const [mood, setMood] = useState<RobotMood>('idle');
  const [muted, setMuted] = useState(false);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
    tip: string;
  } | null>(null);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('fd_game_best_score');
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const totalRounds = mode === 'agente' ? AGENT_QUESTIONS.length : DETECTOR_QUESTIONS.length;
  const timerRef = useRef<number | null>(null);

  const finishGame = useCallback(
    (finalScore: number) => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setGameState('GAME_OVER');
      playSound('win', muted);
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        try {
          localStorage.setItem('fd_game_best_score', String(finalScore));
        } catch {
          // ignore
        }
      }
    },
    [bestScore, muted]
  );

  const startGame = (chosenMode: GameMode) => {
    setMode(chosenMode);
    setRoundIdx(0);
    setScore(0);
    setStreak(0);
    setLives(3);
    setTimeLeft(15);
    setMood('idle');
    setFeedback(null);
    setGameState('PLAYING');
  };

  // Countdown timer during active question before feedback
  useEffect(() => {
    if (gameState !== 'PLAYING' || feedback !== null) return;

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          // Time ran out
          playSound('bad', muted);
          setStreak(0);
          setMood('oops');
          setLives((l) => {
            const nextLives = l - 1;
            setFeedback({
              correct: false,
              message: 'O tempo acabou! O robô ficou olhando pro teto esperando seu comando.',
              tip:
                nextLives <= 0
                  ? 'Fim das vidas! Clique abaixo para ver sua pontuação.'
                  : 'Dica: confie na resposta mais clara e prática.',
            });
            return nextLives;
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [gameState, feedback, muted]);

  const handleAgentAnswer = (option: AgentQuestion['options'][number]) => {
    if (feedback) return;
    if (timerRef.current) window.clearInterval(timerRef.current);
    const currentQ = AGENT_QUESTIONS[roundIdx];

    if (option.isCorrect) {
      const nextStreak = streak + 1;
      const multiplier = nextStreak >= 3 ? 3 : nextStreak === 2 ? 2 : 1;
      const gained = (100 + timeLeft * 10) * multiplier;
      setScore((s) => s + gained);
      setStreak(nextStreak);
      setMood('happy');
      playSound('good', muted);
      setFeedback({
        correct: true,
        message: `${option.reaction} (+${gained} pts${multiplier > 1 ? ` · Combo ${multiplier}x!` : ''})`,
        tip: currentQ.tip,
      });
    } else {
      setStreak(0);
      setLives((l) => l - 1);
      setMood('oops');
      playSound('bad', muted);
      setFeedback({
        correct: false,
        message: option.reaction,
        tip: currentQ.tip,
      });
    }
  };

  const handleDetectorAnswer = (guessIsAi: boolean) => {
    if (feedback) return;
    if (timerRef.current) window.clearInterval(timerRef.current);
    const currentQ = DETECTOR_QUESTIONS[roundIdx];
    const isCorrect = guessIsAi === currentQ.isAi;

    if (isCorrect) {
      const nextStreak = streak + 1;
      const multiplier = nextStreak >= 3 ? 3 : nextStreak === 2 ? 2 : 1;
      const gained = (120 + timeLeft * 10) * multiplier;
      setScore((s) => s + gained);
      setStreak(nextStreak);
      setMood('happy');
      playSound('good', muted);
      setFeedback({
        correct: true,
        message: `Acertou! (+${gained} pts${multiplier > 1 ? ` · Combo ${multiplier}x!` : ''})`,
        tip: currentQ.explanation,
      });
    } else {
      setStreak(0);
      setLives((l) => l - 1);
      setMood('oops');
      playSound('bad', muted);
      setFeedback({
        correct: false,
        message: currentQ.isAi ? 'Pegadinha! Esse texto foi gerado por IA.' : 'Na verdade foi uma pessoa real quem escreveu!',
        tip: currentQ.explanation,
      });
    }
  };

  const handleNextRound = () => {
    if (lives <= 0 || roundIdx + 1 >= totalRounds) {
      finishGame(score);
      return;
    }
    setRoundIdx((r) => r + 1);
    setTimeLeft(15);
    setMood('idle');
    setFeedback(null);
  };

  const getRankTitle = (pts: number) => {
    if (pts >= 2200) return 'Lenda dos Agentes no Centro do RJ';
    if (pts >= 1300) return 'Mestre dos Prompts';
    if (pts >= 600) return 'Explorador Criativo';
    return 'Curioso Digital (Pronto pra começar!)';
  };

  return (
    <section id="jogo" className="w-full py-16 md:py-20 bg-surface/80 relative scroll-mt-20 border-b border-surface-container-highest">
      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 text-secondary text-xs font-bold uppercase tracking-wider mb-2">
              <Gamepad2 className="w-4 h-4" />
              Mini-Jogo Interativo de IA
            </div>
            <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold tracking-tight">
              Desafio: Treine o Robô!
            </h2>
            <p className="text-on-surface-variant text-sm md:text-base mt-1">
              Brinque em menos de 1 minuto, acumule combos e descubra como pensar junto com a Inteligência Artificial.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/50 flex items-center gap-2 text-xs font-bold text-primary">
              <Trophy className="w-4 h-4 text-secondary" />
              <span>Recorde: {bestScore} pts</span>
            </div>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Ativar som do jogo' : 'Silenciar som do jogo'}
              className="w-10 h-10 rounded-xl bg-surface-container-lowest border border-outline-variant/50 flex items-center justify-center text-primary hover:bg-surface-container-high cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Arena Principal do Jogo */}
        <div className="rounded-3xl bg-[#120a1f] text-white border border-purple-deep/60 shadow-[0_20px_50px_-12px_rgba(147,10,238,0.3)] overflow-hidden">
          {gameState === 'TITLE_MENU' && (
            <div className="p-6 sm:p-10 flex flex-col items-center text-center gap-6">
              <GameRobot mood="happy" />
              <div className="max-w-xl space-y-2">
                <h3 className="font-headline text-2xl sm:text-3xl font-bold text-white">
                  Escolha seu desafio e bata o recorde!
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Você tem <strong>3 vidas</strong> e <strong>15 segundos</strong> por rodada. Respostas rápidas seguidas multiplicam seus pontos em até <strong>3x</strong>!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
                <button
                  type="button"
                  onClick={() => startGame('agente')}
                  className="p-6 rounded-2xl bg-[#1c1133] hover:bg-[#261745] border-2 border-secondary/70 hover:border-secondary text-left transition-all cursor-pointer flex flex-col justify-between gap-4 group"
                >
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-full bg-secondary text-white text-[11px] font-bold uppercase">
                      Modo Arcade · 8 Rodadas
                    </span>
                    <h4 className="font-headline text-xl font-bold text-white mt-3">
                      1. Comande o Agente
                    </h4>
                    <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
                      Escolha o comando certo antes do tempo acabar ou o robô vai fazer uma trapalhada engraçada!
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-secondary group-hover:translate-x-1 transition-transform">
                    <Play className="w-4 h-4" /> Jogar Agora
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => startGame('detector')}
                  className="p-6 rounded-2xl bg-[#1c1133] hover:bg-[#261745] border-2 border-cyan-glow/60 hover:border-cyan-glow text-left transition-all cursor-pointer flex flex-col justify-between gap-4 group"
                >
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-full bg-cyan-glow text-[#0b0614] text-[11px] font-bold uppercase">
                      Modo Detetive · 6 Rodadas
                    </span>
                    <h4 className="font-headline text-xl font-bold text-white mt-3">
                      2. Humano ou IA?
                    </h4>
                    <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
                      Leia a frase e descubra rápido: foi escrita por uma pessoa no Rio ou inventada por um robô?
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-cyan-glow group-hover:translate-x-1 transition-transform">
                    <Play className="w-4 h-4" /> Jogar Agora
                  </span>
                </button>
              </div>
            </div>
          )}

          {gameState === 'PLAYING' && (
            <div className="p-6 sm:p-8 space-y-6">
              {/* HUD do Jogo */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-4 text-xs sm:text-sm font-bold">
                  <span className="text-cyan-glow">
                    Rodada {roundIdx + 1}/{totalRounds}
                  </span>
                  <span className="text-white">Pontos: {score}</span>
                  {streak >= 2 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-white text-xs">
                      <Flame className="w-3.5 h-3.5" />
                      Combo {streak >= 3 ? '3x' : '2x'}!
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1" aria-label={`${lives} vidas restantes`}>
                    {[0, 1, 2].map((i) => (
                      <Heart
                        key={i}
                        className={`w-4 h-4 ${
                          i < lives ? 'text-secondary fill-secondary' : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                      timeLeft <= 5 ? 'bg-red-500/25 text-red-300' : 'bg-white/10 text-cyan-glow'
                    }`}
                  >
                    {timeLeft}s
                  </span>
                </div>
              </div>

              {/* Barra de Tempo Visual */}
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ease-linear ${
                    timeLeft <= 5 ? 'bg-red-500' : 'bg-gradient-to-r from-cyan-glow to-secondary'
                  }`}
                  style={{ width: `${(timeLeft / 15) * 100}%` }}
                />
              </div>

              {/* Conteúdo da Rodada */}
              <div className="flex flex-col sm:flex-row items-center gap-5 bg-[#1b1130] p-5 rounded-2xl border border-white/10">
                <GameRobot mood={mood} />
                <div className="flex-1 text-center sm:text-left">
                  {mode === 'agente' ? (
                    <>
                      <p className="text-[11px] uppercase tracking-wider font-bold text-secondary">
                        Missão do Agente
                      </p>
                      <h3 className="font-headline text-lg sm:text-xl font-bold text-white mt-1 leading-snug">
                        {AGENT_QUESTIONS[roundIdx].situation}
                      </h3>
                    </>
                  ) : (
                    <>
                      <p className="text-[11px] uppercase tracking-wider font-bold text-cyan-glow">
                        {DETECTOR_QUESTIONS[roundIdx].context}
                      </p>
                      <h3 className="font-headline text-lg sm:text-xl font-bold text-white mt-1 leading-snug">
                        {DETECTOR_QUESTIONS[roundIdx].prompt}
                      </h3>
                    </>
                  )}
                </div>
              </div>

              {/* Botões de Resposta */}
              {!feedback ? (
                mode === 'agente' ? (
                  <div className="grid grid-cols-1 gap-3">
                    {AGENT_QUESTIONS[roundIdx].options.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleAgentAnswer(opt)}
                        className="w-full min-h-[54px] px-5 py-3.5 rounded-xl bg-white/5 hover:bg-secondary/20 border border-white/15 hover:border-secondary text-left text-sm sm:text-base font-medium text-white transition-all cursor-pointer"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => handleDetectorAnswer(false)}
                      className="min-h-[64px] px-6 py-4 rounded-xl bg-white/5 hover:bg-secondary/20 border-2 border-white/15 hover:border-secondary font-headline text-base sm:text-lg font-bold text-white cursor-pointer transition-all"
                    >
                      Escrito por Humano
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDetectorAnswer(true)}
                      className="min-h-[64px] px-6 py-4 rounded-xl bg-white/5 hover:bg-cyan-glow/20 border-2 border-white/15 hover:border-cyan-glow font-headline text-base sm:text-lg font-bold text-white cursor-pointer transition-all"
                    >
                      Gerado por IA
                    </button>
                  </div>
                )
              ) : (
                <div
                  className={`p-5 rounded-2xl border ${
                    feedback.correct
                      ? 'bg-emerald-500/15 border-emerald-400/50'
                      : 'bg-orange-500/15 border-secondary/60'
                  } space-y-3`}
                >
                  <p className="font-headline text-base sm:text-lg font-bold text-white">
                    {feedback.message}
                  </p>
                  <p className="text-xs sm:text-sm text-white/85">{feedback.tip}</p>
                  <button
                    type="button"
                    onClick={handleNextRound}
                    className="px-5 py-2.5 rounded-xl bg-secondary hover:bg-orange-deep text-white text-sm font-bold cursor-pointer transition-colors"
                  >
                    {lives <= 0 || roundIdx + 1 >= totalRounds ? 'Ver Resultado Final' : 'Próxima Rodada →'}
                  </button>
                </div>
              )}
            </div>
          )}

          {gameState === 'GAME_OVER' && (
            <div className="p-8 sm:p-10 flex flex-col items-center text-center gap-5">
              <GameRobot mood="happy" />
              <div className="space-y-2 max-w-lg">
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-glow/20 text-cyan-glow text-xs font-bold uppercase tracking-wider">
                  {getRankTitle(score)}
                </span>
                <h3 className="font-headline text-3xl sm:text-4xl font-bold text-white">
                  {score} pontos!
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Curtiu brincar com decisões de Inteligência Artificial? No curso gratuito do{' '}
                  <strong>Futuro Digital</strong> você aprende a criar seus próprios agentes, imagens e sites do zero!
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => startGame(mode)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Jogar Novamente
                </button>
                <button
                  type="button"
                  onClick={() => setGameState('TITLE_MENU')}
                  className="px-5 py-3 rounded-xl border border-white/20 hover:bg-white/10 text-white text-sm font-bold cursor-pointer transition-colors"
                >
                  Trocar Modo
                </button>
                <button
                  type="button"
                  onClick={onOpenWaitlist}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary hover:bg-orange-deep text-white text-sm font-bold cursor-pointer shadow-lg transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  Quero Aprender no Curso
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
