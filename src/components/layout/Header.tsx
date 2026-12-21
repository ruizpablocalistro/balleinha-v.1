'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/', label: 'Início' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/onde-encontrar', label: 'Onde Encontrar' },
  { href: '/contato', label: 'Contato' },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-[#06060a]/88 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
          : 'border-b border-transparent bg-[#06060a]/55 backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Crest */}
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl py-1 pr-2 transition hover:opacity-95"
          aria-label="BALLEINHA — Página inicial"
        >
          <div className="relative h-11 w-13 shrink-0">
            <Image
              src="/media/brand/logo-balleinha.webp"
              alt="BALLEINHA"
              fill
              sizes="52px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-extrabold tracking-[0.14em] text-white sm:text-lg">
              BALLEINHA
            </span>
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#f4b942] uppercase">
              Liquid Studio · +18
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-[#b8b5c8] hover:bg-white/[0.05] hover:text-white'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + +18 badge */}
        <div className="hidden items-center gap-3 lg:flex">
          <span
            title="Conteúdo exclusivo para maiores de 18 anos"
            className="rounded-full border border-[#f4b942]/30 bg-[#f4b942]/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#fde19c]"
          >
            +18
          </span>
          <Link
            href="/catalogo"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f4b942] via-[#fbd06c] to-[#e49d22] px-5 py-2 text-xs font-bold tracking-wide text-[#06060a] shadow-[0_8px_24px_rgba(244,185,66,0.22)] transition hover:brightness-110"
          >
            <span>Explorar 17 Sabores</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <span className="rounded-full border border-[#f4b942]/30 bg-[#f4b942]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#fde19c]">
            +18
          </span>
          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Navegação mobile"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/10 bg-[#08080e]/98 px-4 pb-6 pt-4 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-semibold transition',
                      active
                        ? 'border border-[#f4b942]/35 bg-[#f4b942]/10 text-[#fde19c]'
                        : 'text-[#d8d5e8] hover:bg-white/5 hover:text-white'
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </Link>
                );
              })}

              <Link
                href="/privacidade-e-termos"
                className="flex min-h-11 items-center rounded-2xl px-4 text-sm text-[#9c98b3] hover:bg-white/5 hover:text-white"
              >
                Privacidade, Termos & Consumo Responsável
              </Link>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <Link
                href="/catalogo"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f4b942] to-[#e49d22] px-5 text-sm font-bold text-[#06060a]"
              >
                <span>Ver Catálogo Completo (17 Sabores)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-3 text-center text-[11px] text-[#8a869f]">
                Proibida a venda para menores de 18 anos · Beba com moderação.
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
