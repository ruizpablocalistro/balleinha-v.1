'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Product } from '@/lib/catalog';
import { FloatingBottleStage } from '@/components/three/FloatingBottleStage';
import { cn } from '@/lib/utils';

interface FeaturedSpotlightProps {
  products: Product[];
}

export function FeaturedSpotlight({ products }: FeaturedSpotlightProps) {
  const [selectedSlug, setSelectedSlug] = useState(products[0]?.slug ?? '');
  const prefersReducedMotion = useReducedMotion();
  const selected = products.find((p) => p.slug === selectedSlug) ?? products[0];

  if (!selected) return null;

  return (
    <section
      id="destaques"
      aria-labelledby="destaques-heading"
      className="relative overflow-hidden border-t border-white/8 py-20 sm:py-28"
    >
      {/* Dynamic flavor atmosphere background (Effect 04 & 08) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(56% 52% at 32% 52%, ${selected.palette.glow}, transparent 72%), linear-gradient(180deg, #06060a 0%, ${selected.palette.bgTint} 50%, #06060a 100%)`,
          opacity: 0.72,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
              Seção 03 · Seleção Interativa de Estúdio
            </p>
            <h2
              id="destaques-heading"
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Os Mais Vendidos em Cena
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#c6c3d8]">
            Alterne entre as garrafas em destaque para explorar iluminação atmosférica dedicada,
            ficha técnica real e acesso direto à página individual de cada sabor.
          </p>
        </div>

        {/* Interactive Stage Grid */}
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Left: 2.5D Floating Bottle */}
          <div className="studio-glass relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-3xl p-6 sm:min-h-[500px] lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.slug}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <FloatingBottleStage
                  src={selected.images.cutout}
                  alt={`Embalagem oficial BALLEINHA sabor ${selected.name}`}
                  accentColor={selected.palette.primary}
                  glowColor={selected.palette.glow}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Flavor Switcher & Dynamic Spec Sheet */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Selector Pills */}
            <div
              role="tablist"
              aria-label="Selecionar produto em destaque"
              className="flex flex-wrap gap-2"
            >
              {products.map((item) => {
                const active = item.slug === selected.slug;
                return (
                  <button
                    key={item.slug}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedSlug(item.slug)}
                    className={cn(
                      'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm',
                      active
                        ? 'border-white/40 bg-white/14 text-white shadow-lg'
                        : 'border-white/10 bg-[#0d0d16]/75 text-[#b8b5c8] hover:border-white/25 hover:text-white'
                    )}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.palette.primary }}
                      aria-hidden="true"
                    />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Product Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.slug}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32 }}
                className="studio-glass-gold rounded-3xl p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-semibold text-white"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: selected.palette.primary }}
                      aria-hidden="true"
                    />
                    {selected.category}
                  </span>
                  <span className="font-mono text-xs text-[#a9a5c0]">
                    ID {selected.id.toUpperCase()} · Pág. {selected.originPage} do Catálogo
                  </span>
                </div>

                <h3 className="font-display mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                  BALLEINHA {selected.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#cfccdf] sm:text-base">
                  {selected.description}
                </p>

                {/* Technical Specs Grid */}
                <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-3.5">
                    <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9b97b3] uppercase">
                      Volume Real
                    </dt>
                    <dd className="font-mono mt-1 text-base font-bold text-white">
                      {selected.volumeMl} ml
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-3.5">
                    <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9b97b3] uppercase">
                      Teor Alcoólico
                    </dt>
                    <dd
                      className={cn(
                        'font-mono mt-1 text-sm font-bold',
                        selected.abvConfirmed ? 'text-white' : 'text-amber-200'
                      )}
                    >
                      {selected.abvDisplay}
                    </dd>
                  </div>
                  <div className="col-span-2 rounded-2xl border border-white/10 bg-black/35 p-3.5 sm:col-span-1">
                    <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9b97b3] uppercase">
                      Serviço no Rótulo
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-[#e6e3f5]">
                      {selected.servingNote}
                    </dd>
                  </div>
                </dl>

                {/* Verification line */}
                <div className="mt-5 flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-[#c2bfd4]">
                  {selected.abvConfirmed ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                  )}
                  <span>{selected.abvNote}</span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/produtos/${selected.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#06060a] transition hover:bg-[#fde19c]"
                  >
                    <span>Ver Página do Produto</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/catalogo"
                    className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-[#e5e2f5] transition hover:border-white/30 hover:bg-white/10"
                  >
                    Ver todos os 17 sabores
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
