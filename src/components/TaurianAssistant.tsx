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
    keys: ['onde', 'local', 'endereco', 'camerino', 'casa da juventude', 'centro', 'lugar', 'chegar'],
    text: 'O curso acontece na Casa da Juventude, na Rua Camerino, 28 — Centro, Rio de Janeiro (pertinho do VLT Camerino/Rosário e Metrô Uruguaiana). A Mostra Cultural final acontece no Centro Municipal de Artes Hélio Oiticica (Praça Tiradentes).',
    actionLabel: 'Abrir endereço no mapa →',
    actionHref: 'https://www.google.com/maps/search/?api=1&query=Rua+Camerino+28+Centro+Rio+de+Janeiro',
  },
  {
    keys: ['vaga', 'vagas', 'inscricao', 'aberto', 'fechado', 'matricular', 'entrar', 'espera'],
    text: 'As vagas da 1ª turma (25 participantes, de novembro de 2026 a março de 2027) estão fechadas, mas você pode entrar agora na Lista de Espera para ser avisado da próxima turma!',
    actionLabel: 'Entrar na Lista de Espera →',
    actionHref: '#waitlist',
  },
  {
    keys: ['data', 'quando', 'duracao', 'novembro', 'marco', 'cronograma', 'horario', 'encontros'],
    text: 'São 32 encontros presenciais, 2x por semana (terças e quintas, das 14h às 15h30), de novembro de 2026 até março de 2027, divididos em 8 módulos práticos.',
    actionLabel: 'Ver Cronograma →',
    actionHref: '#cronograma',
  },
  {
    keys: ['modulo', 'aprender', 'conteudo', 'programar', 'codigo', 'iniciante', 'gratis', 'gratuito', 'idade'],
    text: 'O curso é 100% gratuito para pessoas de 15 a 50 anos e não exige saber programar! Você aprende desde prompts básicos até criar sites sem código e agentes de IA.',
    actionLabel: 'Ver Módulos do Curso →',
    actionHref: '#curso-ia',
  },
  {
    keys: ['pioneiro', 'pioneiros', 'vitoria', 'totem', 'gabe', 'wkzix', 'bruxo', 'jeff', 'tiago', 'mostra', 'oiticica'],
    text: 'A Turma Pioneira reúne Gabe, Wkzix, Bê Bruxo, Jeff e a colaboradora vitorIA (responsável pela proposta inicial do Totem, criação e planejamento do site e pesquisa humanizada), sob orientação do Prof. Tiago Taurian.',
    actionLabel: 'Ver Turma Pioneira →',
    actionHref: '#pioneiros',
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
      text: 'Posso te ajudar com o endereço no Centro do RJ, datas e horários do cronograma, dúvidas para iniciantes, projetos da Turma Pioneira ou lista de espera para a próxima turma!',
      actionLabel: 'Ver Perguntas Frequentes →',
      actionHref: '#faq',
    }
  );
}

const CHIPS = [
  '📍 Onde fica?',
  '📚 O que vou aprender?',
  '📅 Vagas e datas',
  '💻 Preciso saber programar?',
];

export function TaurianAssistant({ onOpenWaitlist }: TaurianAssistantProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Olá! Eu sou a TauriaN, a assistente do Futuro Digital. Tire suas dúvidas sobre o curso gratuito Agentes de Inteligência Artificial no Centro do Rio!',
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
          className="w-[330px] sm:w-[390px] max-w-[calc(100vw-2rem)] rounded-3xl bg-surface-container-lowest border border-cyan-glow/40 shadow-[0_24px_60px_-12px_rgba(0,180,216,0.35)] overflow-hidden flex flex-col"
        >
          <div className="p-4 bg-gradient-to-r from-[#1b0b33] via-[#2b1348] to-[#0b2736] text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-glow/20 border border-cyan-glow/50 flex items-center justify-center">
                <Bot className="w-5 h-5 text-cyan-glow" />
              </div>
              <div>
                <h4 className="font-headline text-sm font-bold text-white leading-none">TauriaN IA</h4>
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

          <div className="p-4 space-y-3 h-64 overflow-y-auto bg-surface-container-low text-xs md:text-sm">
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
                key={chip}
                type="button"
                onClick={() => submitQuestion(chip)}
                className="px-2.5 py-1 rounded-full bg-surface-container-lowest hover:bg-primary-fixed text-primary text-[11px] font-semibold border border-outline-variant/50 cursor-pointer transition-colors"
              >
                {chip}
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
              placeholder="Pergunte à TauriaN..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/60 text-xs text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-cyan-glow"
            />
            <button
              type="submit"
              aria-label="Enviar pergunta"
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
        <Bot className="w-4 h-4 text-cyan-glow" />
        <span className="font-headline text-xs md:text-sm font-bold tracking-tight">TauriaN IA</span>
        <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-secondary text-[10px] font-bold uppercase">
          Pergunte
        </span>
      </button>
    </div>
  );
}
