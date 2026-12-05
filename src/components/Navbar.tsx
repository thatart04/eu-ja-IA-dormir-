import { Lock, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { OFFICIAL_LOGO_URL } from '../data/courseData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenWaitlist: () => void;
}

const NAV_LINKS = [
  { label: 'O Projeto', href: '#projeto' },
  { label: 'Curso & Módulos', href: '#curso-ia' },
  { label: 'Cronograma', href: '#cronograma' },
  { label: 'Laboratório', href: '#laboratorio' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Jogo IA', href: '#jogo' },
  { label: 'Metodologia', href: '#jornada' },
  { label: 'Pioneiros', href: '#pioneiros' },
  { label: 'Mostra', href: '#mostra' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ isDark, onToggleTheme, onOpenWaitlist }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-xl border-b border-surface-container-highest/60 shadow-[0_2px_12px_rgba(88,44,131,0.06)]">
      <div className="h-20 max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between gap-3">
        {/* Logo Oficial Original */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 shrink-0 transition-transform duration-200 hover:scale-[1.02]"
        >
          <img
            src={OFFICIAL_LOGO_URL}
            alt="Futuro Digital Logo Oficial"
            referrerPolicy="no-referrer"
            className="h-8 md:h-9 w-auto object-contain fd-logo-adaptive"
          />
          <div className="hidden xl:flex flex-col border-l border-surface-container-highest pl-2.5">
            <span className="font-headline text-[13px] text-primary tracking-tight font-bold leading-none whitespace-nowrap">
              FUTURO DIGITAL
            </span>
            <span className="text-[10px] text-secondary font-bold uppercase tracking-wider mt-0.5 whitespace-nowrap">
              Casa da Juventude • RJ
            </span>
          </div>
        </a>

        {/* Todas as 9 opções originais do menu desktop */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-medium text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-all px-2 xl:px-2.5 py-1.5 rounded-lg text-[12px] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Ações originais + Lista de Espera + Menu Mobile */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Alternar tema claro e escuro"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/70 text-primary text-xs font-bold cursor-pointer transition-all whitespace-nowrap"
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-secondary" /> : <Moon className="w-3.5 h-3.5 text-primary" />}
            <span className="hidden sm:inline">{isDark ? 'Claro' : 'Escuro'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenWaitlist}
            title="1ª Turma com vagas fechadas — Clique para entrar na Lista de Espera"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-highest hover:bg-secondary hover:text-white hover:border-secondary border border-outline-variant/70 text-on-surface-variant text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors whitespace-nowrap"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Vagas Fechadas</span>
            <span className="sm:hidden">Espera</span>
          </button>

          <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary text-xs font-bold uppercase tracking-wider whitespace-nowrap">
            100% Gratuito
          </span>

          {/* Botão Hambúrguer Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-surface-container-high border border-outline-variant/60 text-primary cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Gaveta Mobile com todas as 9 opções */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-surface-container-highest bg-surface px-4 py-4 space-y-2 shadow-xl max-h-[75vh] overflow-y-auto">
          <nav aria-label="Menu mobile" className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-semibold text-on-surface hover:bg-surface-container-high hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenWaitlist();
            }}
            className="w-full mt-2 py-2.5 px-4 rounded-xl bg-secondary text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Entrar na Lista de Espera
          </button>
        </div>
      )}
    </header>
  );
}
