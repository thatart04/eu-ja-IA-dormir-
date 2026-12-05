import { CheckCircle2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface WaitlistModalProps {
  open: boolean;
  onClose: () => void;
}

export function WaitlistModal({ open, onClose }: WaitlistModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [ageRange, setAgeRange] = useState('15 a 24 anos');
  const [error, setError] = useState('');
  const [savedName, setSavedName] = useState<string | null>(() => {
    try {
      const raw = localStorage.getItem('fd_waitlist_name');
      return raw || null;
    } catch {
      return null;
    }
  });

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();

    if (cleanName.length < 2) {
      setError('Informe seu nome para entrar na lista de espera.');
      return;
    }
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const digits = cleanContact.replace(/\D/g, '').length;
    if (!isEmail && digits < 10) {
      setError('Digite um WhatsApp com DDD (ex.: 21 99999-9999) ou e-mail válido.');
      return;
    }

    setError('');
    try {
      localStorage.setItem('fd_waitlist_name', cleanName);
    } catch {
      // ignore
    }
    setSavedName(cleanName);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-3xl bg-surface-container-lowest border border-outline-variant/60 shadow-2xl p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de lista de espera"
          className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {savedName ? (
          <div className="space-y-4 py-2">
            <div className="flex items-center gap-2.5 text-emerald-500">
              <CheckCircle2 className="w-7 h-7" />
              <h3 id="waitlist-modal-title" className="font-headline text-xl font-bold text-primary">
                Nome na Lista de Espera!
              </h3>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Obrigado, <strong className="text-primary">{savedName}</strong>! Assim que abrirmos as inscrições da próxima turma gratuita na Casa da Juventude (Centro, RJ), você receberá o aviso com prioridade.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-secondary hover:bg-orange-deep text-white text-sm font-bold cursor-pointer"
              >
                Voltar ao site
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.removeItem('fd_waitlist_name');
                  } catch {
                    // ignore
                  }
                  setSavedName(null);
                  setName('');
                  setContact('');
                }}
                className="px-4 py-2.5 rounded-xl border border-outline-variant text-xs font-bold text-primary cursor-pointer"
              >
                Cadastrar outro
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-secondary text-[11px] font-bold uppercase tracking-wider">
                Próxima Turma • 100% Gratuito
              </span>
              <h3 id="waitlist-modal-title" className="font-headline text-2xl font-bold text-primary mt-2">
                Entrar na Lista de Espera
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                A 1ª turma está com vagas fechadas (Nov/2026 – Mar/2027). Deixe seu contato para ser avisado da próxima edição.
              </p>
            </div>

            <div>
              <label htmlFor="modal-name" className="block text-xs font-bold text-primary mb-1">
                Nome completo
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Ana Paula Souza"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:border-secondary"
              />
            </div>

            <div>
              <label htmlFor="modal-contact" className="block text-xs font-bold text-primary mb-1">
                WhatsApp (com DDD) ou E-mail
              </label>
              <input
                id="modal-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Ex.: (21) 99999-9999"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:border-secondary"
              />
            </div>

            <div>
              <label htmlFor="modal-age" className="block text-xs font-bold text-primary mb-1">
                Faixa etária (15 a 50 anos)
              </label>
              <select
                id="modal-age"
                value={ageRange}
                onChange={(e) => setAgeRange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:border-secondary"
              >
                <option value="15 a 24 anos">15 a 24 anos</option>
                <option value="25 a 35 anos">25 a 35 anos</option>
                <option value="36 a 50 anos">36 a 50 anos</option>
              </select>
            </div>

            {error && (
              <p role="alert" className="text-xs font-bold text-red-500">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-secondary hover:bg-orange-deep text-white font-headline text-sm font-bold cursor-pointer shadow-lg transition-all"
            >
              Garantir Aviso na Próxima Turma
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
