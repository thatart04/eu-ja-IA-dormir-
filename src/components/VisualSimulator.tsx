import { CheckCircle2, Palette, Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';

type SimMode = 'visual' | 'data';

const SIM_DATA: Record<
  SimMode,
  {
    status: string;
    logs: { text: string; colorClass: string }[];
    previewTitle: string;
    previewBadge: string;
    previewLines: { label: string; content: string }[];
  }
> = {
  visual: {
    status: 'Status: Arte e Convite Prontos',
    logs: [
      { text: '> [Agente Visual] Lendo tema: "Mostra Cultural no Centro Hélio Oiticica"', colorClass: 'text-cyan-glow' },
      { text: '> [Etapa 1/3] Escolhendo cores vibrantes (Roxo, Laranja e Ciano) e formato vertical...', colorClass: 'text-white/85' },
      { text: '> [Etapa 2/3] Escrevendo chamada acolhedora para jovens e adultos do RJ...', colorClass: 'text-orange-brand' },
      { text: '> [Concluído] Cartaz e texto de divulgação criados e prontos para publicar!', colorClass: 'text-emerald-400 font-bold' },
    ],
    previewTitle: 'Prévia Gerada pelo Agente',
    previewBadge: 'Cartaz & Divulgação',
    previewLines: [
      { label: 'Título do Convite', content: 'Mostra Futuro Digital • Arte + IA aberta ao público no Centro do Rio!' },
      { label: 'Quando e Onde', content: '11/03/2027 · Centro Municipal de Artes Hélio Oiticica (Praça Tiradentes)' },
      { label: 'Sugestão de Post', content: '"Entrada gratuita! Venha conhecer projetos criados por alunos de 15 a 50 anos."' },
    ],
  },
  data: {
    status: 'Status: Fluxo de Atendimento Ativo',
    logs: [
      { text: '> [Agente Automação] Lendo dúvidas comuns recebidas no WhatsApp do projeto...', colorClass: 'text-cyan-glow' },
      { text: '> [Etapa 1/3] Organizando respostas sobre endereço, horários e gratuidade...', colorClass: 'text-white/85' },
      { text: '> [Etapa 2/3] Conectando aviso automático para a Lista de Espera da próxima turma...', colorClass: 'text-purple-deep' },
      { text: '> [Concluído] Assistente configurado em segundos, mantendo revisão humana!', colorClass: 'text-emerald-400 font-bold' },
    ],
    previewTitle: 'Prévia do Fluxo Automático',
    previewBadge: 'Atendimento Prático',
    previewLines: [
      { label: 'Pergunta Recebida', content: '"Oi! O curso é pago e precisa saber programar?"' },
      { label: 'Resposta do Agente', content: '"É 100% gratuito e pensado para iniciantes de 15 a 50 anos na Casa da Juventude!"' },
      { label: 'Próximo Passo', content: 'Envia link da Lista de Espera + localização no Google Maps automaticamente.' },
    ],
  },
};

export function VisualSimulator() {
  const [mode, setMode] = useState<SimMode>('visual');
  const [hasTriggered, setHasTriggered] = useState(false);

  const active = SIM_DATA[mode];

  const handleRun = (selectedMode: SimMode) => {
    setMode(selectedMode);
    setHasTriggered(true);
  };

  return (
    <section
      id="simulador"
      className="w-full py-16 bg-surface-container-high/60 border-y border-surface-container-highest relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-glow/15 text-tertiary text-xs font-bold uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Simulação Interativa de Agentes
            </div>
            <h3 className="font-headline text-2xl md:text-3xl text-primary font-bold">
              Teste os Mini-Serviços de IA em Tempo Real
            </h3>
            <p className="text-on-surface-variant text-sm mt-1">
              Clique nos botões abaixo para ver o agente trabalhando e conferir o resultado visual pronto para usar.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => handleRun('visual')}
              className="btn-glow-purple px-4 py-2.5 rounded-xl bg-primary-solid text-white font-headline text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Palette className="w-4 h-4" />
              Disparar Agente Visual
            </button>
            <button
              type="button"
              onClick={() => handleRun('data')}
              className="btn-glow-orange px-4 py-2.5 rounded-xl bg-secondary text-white font-headline text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md hover:bg-orange-deep"
            >
              <Zap className="w-4 h-4" />
              Disparar Agente Automação
            </button>
          </div>
        </div>

        {/* Terminal Original + Prévia Visual Lado a Lado */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 terminal-glow rounded-3xl bg-[#120a1f] text-white p-6 md:p-7 font-mono text-xs md:text-sm border border-purple-deep/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-[11px] text-cyan-glow font-bold">
                    agente-futuro-digital
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-glow/20 text-cyan-glow text-[11px] font-bold">
                  {hasTriggered ? active.status : 'Aguardando Clique'}
                </span>
              </div>

              <div className="space-y-2.5 min-h-[120px] text-white/90">
                {active.logs.map((line) => (
                  <p key={line.text} className={line.colorClass}>
                    {line.text}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
              <span>Simulação passo a passo em português</span>
              <span className="text-cyan-glow font-semibold">100% demonstrativo</span>
            </div>
          </div>

          {/* Resultado Visual Prático para Iniciantes */}
          <div className="lg:col-span-5 rounded-3xl bg-surface-container-lowest border border-outline-variant/60 p-6 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-surface-container-highest">
                <h4 className="font-headline text-base font-bold text-primary flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary" />
                  {active.previewTitle}
                </h4>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary/15 text-secondary text-[11px] font-bold">
                  {active.previewBadge}
                </span>
              </div>

              <div className="space-y-3">
                {active.previewLines.map((item) => (
                  <div
                    key={item.label}
                    className="p-3 rounded-2xl bg-surface-container-low border border-outline-variant/40"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      {item.label}
                    </p>
                    <p className="text-xs sm:text-sm text-on-surface mt-1 leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
