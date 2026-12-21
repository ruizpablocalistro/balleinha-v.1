'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const STORAGE_KEY = 'balleinha_age_verified_v1';

export function AgeGate() {
  const [status, setStatus] = useState<'checking' | 'prompt' | 'verified' | 'blocked'>('checking');
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'verified') {
        setStatus('verified');
      } else {
        setStatus('prompt');
      }
    } catch {
      setStatus('prompt');
    }
  }, []);

  useEffect(() => {
    if (status === 'prompt' || status === 'blocked') {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      confirmButtonRef.current?.focus();
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [status]);

  function handleConfirmAdult() {
    try {
      window.localStorage.setItem(STORAGE_KEY, 'verified');
      document.cookie = 'balleinha_age_ok=1; path=/; max-age=2592000; SameSite=Lax';
    } catch {
      // Ignore storage errors in private contexts
    }
    setStatus('verified');
  }

  function handleDenyMinor() {
    setStatus('blocked');
  }

  const isVisible = status === 'prompt' || status === 'blocked';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-title"
          aria-describedby="age-gate-desc"
          initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: prefersReducedMotion ? 1 : 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040407]/95 p-4 backdrop-blur-xl"
        >
          {/* Ambient rim light behind modal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#e8257a]/20 blur-[120px]" />
            <div className="absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#f4b942]/18 blur-[120px]" />
          </div>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="studio-glass-gold relative w-full max-w-lg rounded-3xl p-7 text-center shadow-[0_32px_100px_rgba(0,0,0,0.85)] sm:p-10"
          >
            <div className="mx-auto mb-5 flex justify-center">
              <div className="relative h-20 w-24">
                <Image
                  src="/media/brand/logo-balleinha.webp"
                  alt="Logotipo oficial BALLEINHA"
                  fill
                  sizes="96px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#f4b942]/30 bg-[#f4b942]/10 px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#fde19c] uppercase">
              <span>+18</span>
              <span aria-hidden="true">·</span>
              <span>Verificação Obrigatória</span>
            </div>

            {status === 'prompt' ? (
              <>
                <h2
                  id="age-gate-title"
                  className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  Conteúdo destinado exclusivamente a maiores de 18 anos
                </h2>
                <p
                  id="age-gate-desc"
                  className="mt-3 text-sm leading-relaxed text-[#b8b5c8] sm:text-base"
                >
                  A experiência digital <strong className="text-white">BALLEINHA</strong> apresenta
                  bebidas alcoólicas mistas. Confirme sua idade para prosseguir.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <button
                    ref={confirmButtonRef}
                    type="button"
                    onClick={handleConfirmAdult}
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f4b942] via-[#fbd06c] to-[#e8a326] px-6 py-3.5 text-sm font-bold text-[#06060a] shadow-[0_12px_32px_rgba(244,185,66,0.28)] transition hover:brightness-110 active:scale-[0.99] cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Tenho 18 anos ou mais</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDenyMinor}
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#d5d2e3] transition hover:border-white/30 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    Sou menor de 18 anos
                  </button>
                </div>

                <p className="mt-6 text-xs leading-relaxed text-[#8a869f]">
                  Ao entrar, você declara possuir idade legal para acesso a conteúdo sobre bebidas
                  alcoólicas no Brasil. <strong className="text-[#c5c2d6]">Beba com moderação. Se beber, não dirija.</strong>
                </p>
              </>
            ) : (
              <div className="mt-2 space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#e8257a]/40 bg-[#e8257a]/15 text-[#ff85b3]">
                  <ShieldAlert className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2
                  id="age-gate-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  Acesso restrito a maiores de 18 anos
                </h2>
                <p id="age-gate-desc" className="text-sm leading-relaxed text-[#b8b5c8]">
                  A venda, oferta e divulgação de bebidas alcoólicas são proibidas para menores de
                  18 anos no Brasil (Lei nº 8.069/1990 — ECA e Código Brasileiro de Autorregulamentação
                  Publicitária — CONAR).
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setStatus('prompt')}
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-[#d5d2e3] transition hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    Voltar à verificação de idade
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
