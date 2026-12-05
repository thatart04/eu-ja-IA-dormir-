import { MessageSquare, Rocket } from 'lucide-react';
import { useState } from 'react';
import { OFFICIAL_LOGO_URL } from '../data/courseData';

interface WelcomeIntroPanelProps {
  onDismiss: () => void;
}

export function WelcomeIntroPanel({ onDismiss }: WelcomeIntroPanelProps) {
  const [replied, setReplied] = useState(false);

  const handleReply = () => {
    if (replied) return;
    setReplied(true);
    window.setTimeout(() => {
      onDismiss();
    }, 1100);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Boas-vindas ao Futuro Digital"
      className="fixed inset-0 z-[100] bg-surface/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 text-center select-none"
    >
      <div className="flex flex-col items-center max-w-md w-full">
        {/* Balão de Boas-Vindas */}
        <div className="mb-4 px-5 py-3 rounded-2xl bg-surface-container-highest border border-cyan-glow/50 shadow-xl flex items-center gap-2.5 max-w-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-glow animate-ping shrink-0" />
          <span className="font-headline text-sm md:text-base text-primary font-bold flex items-center gap-1.5">
            {replied ? (
              <>
                <span>Com certeza! Até logo e boa descoberta pelo Futuro Digital!</span>
                <Rocket className="w-4 h-4 text-secondary shrink-0" />
              </>
            ) : (
              <span>Bem-vindo! 👋</span>
            )}
          </span>
        </div>

        {/* Robô Mascote Acenando */}
        <svg
          className="w-40 h-40 md:w-48 md:h-48 drop-shadow-[0_16px_36px_rgba(0,180,216,0.4)] animate-robot-bob"
          fill="none"
          viewBox="0 0 120 120"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <line stroke="#00b4d8" strokeWidth="3" x1="60" x2="60" y1="10" y2="24" />
          <circle className="animate-ping" cx="60" cy="9" fill="#fd6912" r="4.5" />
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
          <path d="M48 92 L44 106 L54 92 Z" fill="#fd6912" opacity="0.85" />
          <path d="M66 92 L76 106 L72 92 Z" fill="#fd6912" opacity="0.85" />
        </svg>

        {/* Logo + Opção de Resposta do Usuário */}
        <div className="mt-3 flex flex-col items-center gap-3 w-full">
          <img
            src={OFFICIAL_LOGO_URL}
            alt="Futuro Digital Logo Oficial"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain fd-logo-adaptive"
          />
          <p className="text-xs md:text-sm text-on-surface-variant">
            {replied ? (
              'Redirecionando você para o site do Futuro Digital...'
            ) : (
              <>
                Curso <strong className="text-primary">Agentes de Inteligência Artificial</strong> • Casa da Juventude, RJ
              </>
            )}
          </p>

          <button
            type="button"
            disabled={replied}
            onClick={handleReply}
            className="mt-1 px-5 py-3 rounded-2xl bg-secondary hover:bg-orange-deep disabled:opacity-75 text-white text-xs md:text-sm font-bold shadow-xl cursor-pointer transition-all active:scale-95 flex items-center gap-2 max-w-sm"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>&ldquo;Obrigado! Posso Descobrir um pouco sobre o Futuro Digital?&rdquo;</span>
          </button>

          <button
            type="button"
            onClick={onDismiss}
            className="text-[11px] text-on-surface-variant hover:text-primary underline underline-offset-4 cursor-pointer transition-colors"
          >
            Pular introdução
          </button>
        </div>
      </div>
    </div>
  );
}
