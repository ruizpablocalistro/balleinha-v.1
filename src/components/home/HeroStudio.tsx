'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Snowflake, Move3d, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Product } from '@/lib/catalog';
import { FloatingBottleStage } from '@/components/three/FloatingBottleStage';
import { IceStudioCanvas } from '@/components/three/IceStudioCanvas';
import { Interactive3DStageWrapper } from '@/components/three/Interactive3DStageWrapper';
import { ResponsibleNotice } from '@/components/compliance/ResponsibleNotice';
import { cn } from '@/lib/utils';

interface HeroStudioProps {
  heroProducts: Product[];
  totalProducts: number;
}

export function HeroStudio({ heroProducts, totalProducts }: HeroStudioProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageMode, setStageMode] = useState<'3d' | '25d'>('3d');
  const active = heroProducts[activeIndex] ?? heroProducts[0];

  return (
    <section
      aria-label="Apresentação institucional BALLEINHA"
      className="relative min-h-[calc(100dvh-4.5rem)] overflow-hidden bg-[#06060a]"
    >
      {/* Nano Banana Studio Backdrops (Desktop 16:9 & Mobile 9:16) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/media/studio/hero-desktop.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center opacity-65 md:block"
        />
        <Image
          src="/media/studio/hero-mobile.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="block object-cover object-bottom opacity-70 md:hidden"
        />

        {/* Dynamic atmospheric flavor tint */}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(62% 58% at 72% 48%, ${active.palette.glow}, transparent 72%), linear-gradient(95deg, rgba(6,6,10,0.92) 0%, rgba(6,6,10,0.68) 48%, rgba(6,6,10,0.34) 100%)`,
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#06060a] via-[#06060a]/75 to-transparent" />
      </div>

      {/* Live WebGL 3D Sculpted Ice Crystals & Liquid Droplets Layer (Visible above dark tint!) */}
      <IceStudioCanvas
        accentColor={active.palette.primary}
        secondaryColor="#f4b942"
        density="hero"
        className="z-[5] opacity-95"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto grid min-h-[calc(100dvh-4.5rem)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-14">
        {/* Left Editorial Column */}
        <div className="flex flex-col items-start lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f4b942]/35 bg-[#0a0a12]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#fde19c] uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#f4b942]" aria-hidden="true" />
            <span>Catálogo Oficial 2027 · {totalProducts} Sabores</span>
          </div>

          <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.1rem]">
            BALLEINHA
            <span className="text-gradient-liquid mt-1 block">
              Premium Liquid Studio
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#cfccdf] sm:text-lg">
            Bebida alcoólica mista em embalagens originais de{' '}
            <strong className="text-white">500 ml</strong>, apresentada em estúdio interativo 3D
            com cristais de gelo, iluminação volumétrica e os {totalProducts} sabores reais do
            catálogo.
          </p>

          {/* Actions */}
          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/catalogo"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#f4b942] via-[#fbd06c] to-[#e49d22] px-7 py-3.5 text-sm font-bold text-[#06060a] shadow-[0_14px_38px_rgba(244,185,66,0.28)] transition hover:brightness-110"
            >
              <span>Explorar Catálogo Completo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#experiencia-3d"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/18 bg-[#0b0b12]/75 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#38bdf8]/50 hover:bg-white/10"
            >
              <Snowflake className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
              <span>Abrir Ice Studio 3D</span>
            </a>
          </div>

          {/* Interactive Hero Bottle Switcher */}
          <div className="mt-8 w-full max-w-xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#9f9bb8] uppercase">
              Troque o sabor no estúdio 3D
            </p>
            <div
              role="tablist"
              aria-label="Selecionar sabor em destaque no hero"
              className="mt-3 flex flex-wrap gap-2"
            >
              {heroProducts.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.slug}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer',
                      isSelected
                        ? 'border-white/40 bg-white/16 text-white shadow-lg'
                        : 'border-white/10 bg-[#0a0a12]/75 text-[#b8b5c8] hover:border-white/25 hover:text-white'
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
          </div>

          {/* Mandatory Adult Responsible Notice */}
          <ResponsibleNotice variant="compact" className="mt-7" />
        </div>

        {/* Right Interactive 3D / 2.5D Real Bottle Stage */}
        <div className="relative flex flex-col items-center lg:col-span-6">
          <div className="relative flex w-full max-w-lg flex-col items-center">
            {/* Mode Switcher: Full 3D WebGL 360° vs 2.5D Parallax */}
            <div className="mb-3 inline-flex rounded-full border border-white/14 bg-[#08080f]/85 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setStageMode('3d')}
                aria-pressed={stageMode === '3d'}
                className={cn(
                  'inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer',
                  stageMode === '3d'
                    ? 'bg-gradient-to-r from-[#f4b942] to-[#e49d22] text-[#06060a]'
                    : 'text-[#c6c3d8] hover:text-white'
                )}
              >
                <Move3d className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Estúdio 3D 360°</span>
              </button>
              <button
                type="button"
                onClick={() => setStageMode('25d')}
                aria-pressed={stageMode === '25d'}
                className={cn(
                  'inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer',
                  stageMode === '25d'
                    ? 'bg-white text-[#06060a]'
                    : 'text-[#c6c3d8] hover:text-white'
                )}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Flutuação 2.5D</span>
              </button>
            </div>

            {stageMode === '3d' ? (
              <div className="studio-glass-gold relative h-[430px] w-full overflow-hidden rounded-3xl shadow-[0_28px_80px_rgba(0,0,0,0.75)] sm:h-[490px]">
                <Interactive3DStageWrapper
                  key={active.slug}
                  bottleCutoutUrl={active.images.cutout}
                  productName={active.name}
                  accentColor={active.palette.primary}
                  secondaryColor="#f4b942"
                />
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full"
                >
                  <FloatingBottleStage
                    src={active.images.cutout}
                    alt={`Garrafa oficial BALLEINHA ${active.name} (${active.volumeMl} ml)`}
                    accentColor={active.palette.primary}
                    glowColor={active.palette.glow}
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            )}

            {/* Active Bottle Technical Caption Pill */}
            <Link
              href={`/produtos/${active.slug}`}
              className="studio-glass-gold group mt-4 flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-3.5 transition hover:border-[#f4b942]/55"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#fde19c] uppercase">
                  {active.variant} · Pág. {active.originPage} do Catálogo
                </p>
                <p className="font-display text-lg font-bold text-white group-hover:text-[#fde19c]">
                  {active.name}
                </p>
                <p className="font-mono text-xs text-[#b8b5c8]">
                  {active.volumeMl} ml · {active.abvDisplay}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f4b942]/40 bg-[#f4b942]/15 text-[#fde19c] transition group-hover:bg-[#f4b942] group-hover:text-[#06060a]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
