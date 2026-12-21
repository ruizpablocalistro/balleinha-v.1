'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Film, Snowflake, Waves, Camera, Info, Move3d } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { IceStudioCanvas } from '@/components/three/IceStudioCanvas';
import { Interactive3DStageWrapper } from '@/components/three/Interactive3DStageWrapper';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { cn } from '@/lib/utils';

const VIDEO_BLUEPRINTS = [
  {
    id: 'interactive-3d',
    code: 'WEBGL 3D',
    title: 'Estúdio 3D Interativo 360°',
    duration: 'Tempo Real · Three.js / R3F',
    camera: 'Órbita 360° · Arraste com mouse ou toque',
    image: '/media/studio/ice-studio.webp',
    accent: '#38bdf8',
    description:
      'Palco tridimensional em tempo real com cristais de gelo facetados, iluminação de estúdio HDR procedural, anéis líquidos luminosos e garrafas reais do catálogo.',
  },
  {
    id: 'brand-reveal',
    code: 'VÍDEO 01',
    title: 'Brand Reveal',
    duration: '6s · Loop 24fps',
    camera: 'Anamórfica 85mm f/1.8 · Dolly-in suave 12cm',
    image: '/media/studio/hero-desktop.webp',
    accent: '#e8257a',
    description:
      'Estúdio em obsidiana com reflexos líquidos abstratos e condensação lateral revelando a embalagem real em camadas sem alteração do rótulo.',
  },
  {
    id: 'ice-studio',
    code: 'VÍDEO 02',
    title: 'Ice Studio',
    duration: '8s · Loop silencioso',
    camera: 'Macro 100mm · Tracking lateral em câmera lenta',
    image: '/media/studio/ice-studio.webp',
    accent: '#38bdf8',
    description:
      'Blocos de gelo cristalino translúcido, refração óptica safira-prata e névoa fria sobre ardósia úmida — sem cenas de ingestão.',
  },
  {
    id: 'liquid-motion',
    code: 'VÍDEO 03',
    title: 'Liquid Motion',
    duration: '6s · High-speed 1000fps',
    camera: 'Plano fechado · Rotação suave de eixo Z (4°)',
    image: '/media/studio/liquid-motion.webp',
    accent: '#f4b942',
    description:
      'Ondas líquidas translúcidas em âmbar e rubi suspensas no ar sobre fundo negro aveludado, valorizando luz especular e tensão superficial.',
  },
];

interface IceLiquidStudioSectionProps {
  studioProducts: Product[];
}

export function IceLiquidStudioSection({ studioProducts }: IceLiquidStudioSectionProps) {
  const [activeId, setActiveId] = useState(VIDEO_BLUEPRINTS[0].id);
  const [bottleIdx, setBottleIdx] = useState(0);
  const current = VIDEO_BLUEPRINTS.find((v) => v.id === activeId) ?? VIDEO_BLUEPRINTS[0];
  const activeBottle = studioProducts[bottleIdx] ?? studioProducts[0];

  return (
    <section
      id="experiencia-3d"
      aria-labelledby="experiencia-visual-heading"
      className="relative overflow-hidden border-t border-white/8 bg-[#050509] py-20 sm:py-28"
    >
      {/* Ambient Three.js 3D Ice Crystals & Particles Backdrop */}
      <IceStudioCanvas
        accentColor={activeId === 'interactive-3d' && activeBottle ? activeBottle.palette.primary : current.accent}
        secondaryColor="#f4b942"
        density="studio"
        className="opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#38bdf8] uppercase">
              Seção 05 · Experiência 3D Interativa & Cinematic Video Engine
            </p>
            <h2
              id="experiencia-visual-heading"
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Gelo Cristalino, Luz Volumétrica & Estúdio 3D
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#c6c3d8] sm:text-base">
              Explore o palco WebGL 3D interativo em 360° (Three.js + React Three Fiber) com
              cristais de gelo refrativos e iluminação reativa ao sabor selecionado, além dos
              keyframes Nano Banana e roteiros prontos para produção audiovisual Veo.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Stage Switcher */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Main Stage (3D Interactive WebGL OR Keyframe Preview) */}
          <div className="studio-glass relative overflow-hidden rounded-3xl lg:col-span-8">
            {activeId === 'interactive-3d' && activeBottle ? (
              <div className="flex flex-col">
                <div className="relative h-[440px] w-full sm:h-[520px]">
                  <Interactive3DStageWrapper
                    key={activeBottle.slug}
                    bottleCutoutUrl={activeBottle.images.cutout}
                    productName={activeBottle.name}
                    accentColor={activeBottle.palette.primary}
                    secondaryColor="#f4b942"
                  />
                </div>
                {/* Live 3D Flavor Bar */}
                <div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-[#08080f]/95 px-4 py-3.5">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#9f9bb8] uppercase">
                    Sabor no palco 3D:
                  </span>
                  {studioProducts.map((p, idx) => {
                    const selected = idx === bottleIdx;
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => setBottleIdx(idx)}
                        className={cn(
                          'inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition cursor-pointer',
                          selected
                            ? 'border-[#f4b942]/60 bg-[#f4b942]/18 text-[#fde19c]'
                            : 'border-white/10 bg-white/[0.03] text-[#c2bfd4] hover:border-white/25 hover:text-white'
                        )}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: p.palette.primary }}
                          aria-hidden="true"
                        />
                        <span>{p.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="relative aspect-[16/9] min-h-[420px] w-full overflow-hidden">
                <Image
                  src={current.image}
                  alt={`Quadro de referência cinematográfico ${current.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover transition-all duration-700"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#06060a] via-transparent to-[#06060a]/30"
                />

                {/* Top Overlay Pill */}
                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#06060a]/80 px-3 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-md">
                    <Film className="h-3.5 w-3.5 text-[#f4b942]" aria-hidden="true" />
                    {current.code} · {current.title}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#06060a]/75 px-3 py-1 font-mono text-[11px] text-[#cfccdf] backdrop-blur-md">
                    Keyframe Nano Banana · Prompt Veo Pronto
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#fde19c]">
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{current.camera}</span>
                    <span aria-hidden="true">·</span>
                    <span>{current.duration}</span>
                  </div>
                  <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#e6e3f5] sm:text-sm">
                    {current.description}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Scene Selector + Honest Engine Status */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="space-y-3" role="tablist" aria-label="Selecionar cena do estúdio">
              {VIDEO_BLUEPRINTS.map((scene) => {
                const isSelected = scene.id === current.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(scene.id)}
                    className={cn(
                      'w-full rounded-2xl border p-4 text-left transition cursor-pointer',
                      isSelected
                        ? 'studio-glass-gold border-[#f4b942]/50'
                        : 'border-white/10 bg-[#0d0d16]/80 hover:border-white/25'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[#f4b942]">
                        {scene.id === 'interactive-3d' && <Move3d className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />}
                        {scene.code}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: scene.accent }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-display mt-1 text-base font-bold text-white">
                      {scene.title}
                    </p>
                    <p className="mt-1 text-xs text-[#b8b5c8]">{scene.camera}</p>
                  </button>
                );
              })}
            </div>

            {/* Honest tool transparency card (Rule 05 / Agent 05) */}
            <div className="rounded-2xl border border-white/10 bg-[#0d0d16]/85 p-4 text-xs leading-relaxed text-[#b8b5c8]">
              <div className="flex items-center gap-2 font-semibold text-white">
                <Info className="h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                <span>Transparência Audiovisual (Agent 05 & 06)</span>
              </div>
              <p className="mt-2">
                O palco 3D acima renderiza em WebGL real sem alterar os rótulos originais. Os 5
                roteiros e prompts Veo estão prontos para produção audiovisual; o vídeo MP4 original
                fornecido permanece retido até revisão CONAR.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10px] text-[#fde19c]">
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-1 text-emerald-200">
                  <Snowflake className="h-3 w-3" aria-hidden="true" />
                  WebGL 3D Ativo
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1">
                  <Waves className="h-3 w-3 text-[#f4b942]" aria-hidden="true" />
                  5 Roteiros Veo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
