'use client';

import { useState } from 'react';
import { Sparkles, Camera, BookOpen, Layers, Move3d } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { FloatingBottleStage } from '@/components/three/FloatingBottleStage';
import { Interactive3DStageWrapper } from '@/components/three/Interactive3DStageWrapper';
import { ProductImage } from '@/components/ui/ProductImage';
import { cn } from '@/lib/utils';

type MediaTab = '3d' | 'stage' | 'studio' | 'original' | 'alt' | 'catalog';

interface ProductMediaViewerProps {
  product: Product;
}

export function ProductMediaViewer({ product }: ProductMediaViewerProps) {
  const [tab, setTab] = useState<MediaTab>('3d');

  const tabs: Array<{ id: MediaTab; label: string; icon: React.ReactNode }> = [
    { id: '3d', label: '3D 360°', icon: <Move3d className="h-3.5 w-3.5" aria-hidden="true" /> },
    { id: 'stage', label: '2.5D Estúdio', icon: <Layers className="h-3.5 w-3.5" aria-hidden="true" /> },
    { id: 'studio', label: 'Campanha', icon: <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> },
    { id: 'original', label: 'Foto Original', icon: <Camera className="h-3.5 w-3.5" aria-hidden="true" /> },
    ...(product.images.originalAlt
      ? [{ id: 'alt' as const, label: 'Versão Alternativa', icon: <Camera className="h-3.5 w-3.5" aria-hidden="true" /> }]
      : []),
    { id: 'catalog', label: `Catálogo Pág. ${product.originPage}`, icon: <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Main Media Frame */}
      <div
        className="studio-glass relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-3xl border border-white/12 sm:aspect-[4/5]"
        style={{
          background: `radial-gradient(65% 58% at 50% 45%, ${product.palette.glow}, rgba(8,8,14,0.96) 76%)`,
        }}
      >
        {tab === '3d' && (
          <Interactive3DStageWrapper
            bottleCutoutUrl={product.images.cutout}
            productName={product.name}
            accentColor={product.palette.primary}
            secondaryColor="#f4b942"
          />
        )}

        {tab === 'stage' && (
          <FloatingBottleStage
            src={product.images.cutout}
            alt={`Embalagem oficial recortada BALLEINHA ${product.name} (${product.volumeMl} ml)`}
            accentColor={product.palette.primary}
            glowColor={product.palette.glow}
            priority
            className="h-full w-full p-4"
          />
        )}

        {tab === 'studio' && (
          <ProductImage
            src={product.images.studio}
            alt={`Composição publicitária de estúdio BALLEINHA ${product.name}`}
            fallbackLabel={`BALLEINHA ${product.name}`}
            accentColor={product.palette.primary}
            fill
            priority
            sizes="(max-width: 1024px) 92vw, 44vw"
            className="object-cover"
          />
        )}

        {tab === 'original' && (
          <ProductImage
            src={product.images.original}
            alt={`Fotografia original preservada BALLEINHA ${product.name}`}
            fallbackLabel={`BALLEINHA ${product.name}`}
            accentColor={product.palette.primary}
            fill
            sizes="(max-width: 1024px) 92vw, 44vw"
            className="object-contain p-5"
          />
        )}

        {tab === 'alt' && product.images.originalAlt && (
          <ProductImage
            src={product.images.originalAlt}
            alt={`Registro alternativo original BALLEINHA ${product.name}`}
            fallbackLabel={`BALLEINHA ${product.name}`}
            accentColor={product.palette.primary}
            fill
            sizes="(max-width: 1024px) 92vw, 44vw"
            className="object-contain p-5"
          />
        )}

        {tab === 'catalog' && (
          <ProductImage
            src={product.images.catalogPage}
            alt={`Página ${product.originPage} do Catálogo 2027 BALLEINHA`}
            fallbackLabel={`Catálogo Pág. ${product.originPage}`}
            accentColor={product.palette.primary}
            fill
            sizes="(max-width: 1024px) 92vw, 44vw"
            className="object-contain p-3"
          />
        )}
      </div>

      {/* Media Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Alternar visualização da embalagem"
        className="flex flex-wrap gap-2"
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                'inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition cursor-pointer',
                active
                  ? 'border-[#f4b942]/60 bg-[#f4b942]/18 text-[#fde19c]'
                  : 'border-white/10 bg-[#0c0c14] text-[#b8b5c8] hover:border-white/25 hover:text-white'
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
