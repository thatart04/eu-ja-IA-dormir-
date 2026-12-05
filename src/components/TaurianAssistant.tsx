import { Bot, Send, Sparkles, X } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  actionHref?: string;
}

interface TaurianAssistantProps {
  onOpenWaitlist: () => void;
}

const TAURIAN_KB = [
  {
    keys: ['taurian', 'quem e voce', 'quem é você', 'sua funcao', 'seu nome', 'ia do site'],
    text: 'Eu sou a TauriaN, a inteligência artificial oficial do Futuro Digital! Meu nome homenageia a coordenação docente do projeto e minha base de conhecimento reúne tudo sobre o curso Agentes de Inteligência Artificial, metodologia, logística no Centro do RJ e arquitetura técnica de IA moderna.',
  },
  {
    keys: ['onde', 'local', 'endereco', 'camerino', 'casa da juventude', 'centro', 'lugar', 'chegar'],
    text: 'O curso acontece na Casa da Juventude, localizada na Rua Camerino, 28 — Centro, Rio de Janeiro (RJ). Já a Mostra Pública & Demo Day de encerramento é realizada no Centro Municipal de Artes Hélio Oiticica (Praça Tiradentes, RJ), em formato híbrido.',
    actionLabel: 'Abrir endereço no Google Maps →',
    actionHref: 'https://www.google.com/maps/search/?api=1&query=Rua+Camerino+28+Centro+Rio+de+Janeiro',
  },
  {
    keys: ['vaga', 'vagas', 'inscricao', 'aberto', 'aberta', 'fechado', 'fechada', 'matricular', 'entrar', 'espera'],
    text: 'Atualmente as vagas da 1ª turma (25 participantes, novembro até março) estão fechadas. Porém, você pode se cadastrar na Lista de Espera agora para ser avisado assim que abrir a próxima edição!',
    actionLabel: 'Entrar na Lista de Espera →',
    actionHref: '#waitlist',
  },
  {
    keys: ['data', 'quando', 'duracao', 'novembro', 'marco', 'meses', 'periodo', 'encontros', 'cronograma', 'horario'],
    text: 'A primeira turma dura de novembro de 2026 até março de 2027, com 32 encontros presenciais (2x por semana: terças e quintas, das 14h às 15h30) divididos em Formação, Experimentação e Produção.',
    actionLabel: 'Ver Cronograma Completo →',
    actionHref: '#cronograma',
  },
  {
    keys: ['gratuito', 'gratuita', 'preco', 'valor', 'custa', 'pagar', 'mensalidade', 'idade', 'anos', 'quem pode'],
    text: 'O curso é 100% gratuito — não há cobrança de matrícula, mensalidade nem material. O público-alvo são jovens e adultos de 15 a 50 anos interessados em tecnologia, arte e cultura digital.',
  },
  {
    keys: ['modulo', 'modulos', 'aprender', 'conteudo', 'grade', 'ementa', 'curso'],
    text: 'O curso Agentes de Inteligência Artificial tem 3 pilares principais divididos em 8 módulos práticos: 01. Fundamentos de IA (prompts e validação), 02. Agentes Autônomos (negócios, marketing e agentes) e 03. Workflows & Automação (No-Code com Lovable e Mostra Cultural).',
    actionLabel: 'Ver Módulos do Curso →',
    actionHref: '#curso-ia',
  },
  {
    keys: ['pioneiro', 'pioneiros', 'turma 1', 'primeira turma', 'alunos', 'vitoria', 'totem', 'gabe', 'wkzix', 'bruxo', 'jeff', 'tiago', 'professor'],
    text: 'A Turma Pioneira reúne Gabe, Wkzix, Bê Bruxo, Jeff e a colaboradora vitorIA (responsável pela proposta inicial do Totem, criação e planejamento do site e pesquisa humanizada), sob docência do professor Tiago Taurian.',
    actionLabel: 'Ver Turma Pioneira →',
    actionHref: '#pioneiros',
  },
  {
    keys: ['laboratorio', 'areas', 'experimento', 'imagem', 'audio', 'audiovisual', 'narrativa', 'design'],
    text: 'O Laboratório de Criação possui 6 áreas de experimentação: 1) Imagens com IA, 2) Narrativas Digitais, 3) Produção Audiovisual, 4) Design Generativo, 5) Experimentação Tecnológica e 6) Projetos Autorais.',
    actionLabel: 'Ver Laboratório →',
    actionHref: '#laboratorio',
  },
  {
    keys: ['mostra', 'demo day', 'exposicao', 'oiticica', 'helio', 'final', 'projeto final'],
    text: 'A culminância do curso é a Mostra Pública & Demo Day no Centro Municipal de Artes Hélio Oiticica (Praça Tiradentes, RJ), no dia 11/03/2027, em formato híbrido (presencial + streaming), exibindo obras digitais, instalações interativas, narrativas, audiovisual e protótipos.',
    actionLabel: 'Ver Mostra & Demo Day →',
    actionHref: '#mostra',
  },
  {
    keys: ['ods', 'onu', 'sustentavel', 'impacto', 'social'],
    text: 'O Futuro Digital é alinhado a 6 ODS da ONU: ODS 4 (Educação de Qualidade), ODS 8 (Trabalho Decente), ODS 9 (Inovação e Infraestrutura), ODS 10 (Redução das Desigualdades), ODS 11 (Cidades Sustentáveis) e ODS 17 (Parcerias).',
  },
  {
    keys: ['patrocinio', 'apoio', 'realizacao', 'prefeitura', 'gsh', 'iss', 'igp', 'tupi', 'radio'],
    text: 'Realização: IGP Negócios de Impacto (Instituto Gas Petro), Equipe F3 Esporte e Cultura, Visit Rio e ISSO É Cultura. Apoio institucional: Prefeitura do Rio, Secretaria Municipal de Cultura e JUVRIO. Patrocínio: Grupo GSH Hemoterapia via Lei do ISS. O projeto também foi destaque na Rádio Tupi.',
  },
  {
    keys: ['agente', 'agentes', 'autonomo', 'multiagente', 'langgraph', 'crewai', 'react', 'rag', 'chromadb', 'llm', 'prompt', 'programar', 'codigo', 'python'],
    text: 'Agentes de IA são sistemas capazes de perceber contexto, planejar em etapas (como no padrão ReAct), consultar bases externas via RAG e usar ferramentas/APIs. No curso, começamos do zero sem exigir programação prévia — indo até no-code e fluxos com agentes!',
  },
  {
    keys: ['tema', 'escuro', 'claro', 'dark', 'light', 'cor', 'visual'],
    text: 'Você pode alternar entre o Tema Escuro (padrão) e o Tema Claro a qualquer momento pelo botão no canto superior direito do cabeçalho!',
  },
  {
    keys: ['jogo', 'jogar', 'game', 'brincar', 'quiz', 'desafio', 'diversao'],
    text: 'Temos o desafio "Treine o Robô!" logo na aba Jogo IA, com dois modos super divertidos (Comande o Agente e Humano ou IA?), combos 3x e placar de recordes para testar seus reflexos com Inteligência Artificial!',
    actionLabel: 'Ir para o Jogo IA →',
    actionHref: '#jogo',
  },
];

function normalizeText(str: string) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function queryTaurian(question: string) {
  const q = normalizeText(question);
  let best = null;
  let bestScore = 0;

  for (const entry of TAURIAN_KB) {
    let score = 0;
    for (const k of entry.keys) {
      if (q.includes(normalizeText(k))) score += k.length > 5 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return (
    best ?? {
      text: 'Boa pergunta! Na minha base do Futuro Digital, posso te detalhar o curso Agentes de Inteligência Artificial (Casa da Juventude, Rua Camerino, 28 • Centro, RJ), o período da 1ª turma (novembro até março, vagas fechadas), os módulos, a Turma Pioneira (incluindo vitorIA), a Mostra no Centro Hélio Oiticica ou conceitos técnicos como LLMs, RAG, LangGraph e CrewAI. Sobre qual desses pontos você quer saber mais?',
      actionLabel: 'Ver Perguntas Frequentes →',
      actionHref: '#faq',
    }
  );
}

const CHIPS = [
  { label: '📍 Onde fica?', q: 'Onde fica o curso?' },
  { label: '📚 Módulos', q: 'Quais são os módulos do curso?' },
  { label: '📅 Vagas e datas', q: 'As vagas estão abertas e quando acontece?' },
  { label: '🤖 Agentes & RAG', q: 'O que são Agentes de IA e LangGraph?' },
];

export function TaurianAssistant({ onOpenWaitlist }: TaurianAssistantProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Olá! Eu sou a TauriaN, a inteligência artificial do Futuro Digital. Minha base de conhecimento cobre todo o curso Agentes de Inteligência Artificial, endereço, datas, módulos, pioneiros e conceitos técnicos de IA (LLMs, RAG, LangGraph, CrewAI, Difusão e muito mais). O que você quer saber?',
    },
  ]);

  const submitQuestion = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    const reply = queryTaurian(clean);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text: clean },
      { id: Date.now() + 1, sender: 'bot', ...reply },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuestion(input);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 left-4 sm:left-6 z-50 flex flex-col items-start gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Chat TauriaN IA"
          className="w-[340px] sm:w-[400px] max-w-[calc(100vw-2rem)] rounded-3xl bg-surface-container-lowest border border-cyan-glow/40 shadow-[0_24px_60px_-12px_rgba(0,180,216,0.35)] overflow-hidden flex flex-col"
        >
          <div className="p-4 bg-gradient-to-r from-[#1b0b33] via-[#2b1348] to-[#0b2736] text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-glow/20 border border-cyan-glow/50 flex items-center justify-center relative">
                <Bot className="w-5 h-5 text-cyan-glow" />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-headline text-sm font-bold text-white leading-none">TauriaN IA</h4>
                  <span className="px-2 py-0.5 rounded-full bg-cyan-glow/20 text-cyan-glow text-[10px] font-bold">
                    v2.0 • Base Vasta
                  </span>
                </div>
                <p className="text-[11px] text-white/75 mt-1">Assistente Oficial do Futuro Digital</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar TauriaN"
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 h-72 overflow-y-auto bg-surface-container-low text-xs md:text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={msg.sender === 'user' ? 'flex justify-end' : 'flex items-start gap-2.5'}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={
                    msg.sender === 'user'
                      ? 'px-3.5 py-2.5 rounded-2xl rounded-tr-sm bg-secondary text-white max-w-[85%] leading-relaxed shadow-sm'
                      : 'p-3 rounded-2xl rounded-tl-sm bg-surface-container-lowest border border-outline-variant/40 text-on-surface leading-relaxed shadow-sm max-w-[85%]'
                  }
                >
                  <p>{msg.text}</p>
                  {msg.actionHref && msg.actionLabel && (
                    msg.actionHref === '#waitlist' ? (
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          onOpenWaitlist();
                        }}
                        className="mt-2 inline-block text-xs font-bold text-secondary hover:underline cursor-pointer"
                      >
                        {msg.actionLabel}
                      </button>
                    ) : (
                      <a
                        href={msg.actionHref}
                        target={msg.actionHref.startsWith('http') ? '_blank' : undefined}
                        rel={msg.actionHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                        onClick={() => {
                          if (!msg.actionHref?.startsWith('http')) setOpen(false);
                        }}
                        className="mt-2 inline-block text-xs font-bold text-secondary hover:underline"
                      >
                        {msg.actionLabel}
                      </a>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="px-3 py-2 bg-surface-container border-t border-outline-variant/30 flex flex-wrap gap-1.5">
            {CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => submitQuestion(chip.q)}
                className="px-2.5 py-1 rounded-full bg-surface-container-lowest hover:bg-primary-fixed text-primary text-[11px] font-semibold border border-outline-variant/50 cursor-pointer transition-colors"
              >
                {chip.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-surface-container-lowest border-t border-outline-variant/40 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte qualquer coisa à TauriaN..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/60 text-xs text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-cyan-glow"
            />
            <button
              type="submit"
              aria-label="Enviar pergunta à TauriaN"
              className="px-3.5 py-2 rounded-xl bg-secondary hover:bg-orange-deep text-white font-bold text-xs flex items-center cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="btn-glow-purple inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1b0b33] hover:bg-[#2b1348] text-white border border-cyan-glow/50 shadow-[0_10px_28px_-4px_rgba(0,180,216,0.4)] cursor-pointer transition-all"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-glow opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-glow" />
        </span>
        <span className="font-headline text-xs md:text-sm font-bold tracking-tight">TauriaN IA</span>
        <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-secondary text-[10px] font-bold uppercase">
          Pergunte
        </span>
      </button>
    </div>
  );
}
