'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, AlertCircle, Sparkles } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { ProductImage } from '@/components/ui/ProductImage';
import { cn } from '@/lib/utils';

interface InteractiveProductCardProps {
  product: Product;
  viewMode?: 'studio' | 'original';
  priority?: boolean;
  className?: string;
}

export function InteractiveProductCard({
  product,
  viewMode = 'studio',
  priority = false,
  className,
}: InteractiveProductCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const imageSrc = viewMode === 'original' ? product.images.original : product.images.studio;
  const hasNotice =
    product.qualityStatus !== 'high_fidelity' || !product.abvConfirmed;

  function handlePointerMove(e: React.PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 6).toFixed(2)),
    });
  }

  function handlePointerLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <Link
      href={`/produtos/${product.slug}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        borderColor: 'rgba(255,255,255,0.09)',
      }}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-3xl border bg-[#0c0c13] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-white/20 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)] focus-visible:ring-2 focus-visible:ring-[#f4b942]',
        className
      )}
    >
      {/* Dynamic product ambient glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(480px circle at 50% 28%, ${product.palette.glow}, transparent 68%)`,
        }}
      />

      {/* Image stage (3:4 studio portrait or original crop) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#08080e]">
        <ProductImage
          src={imageSrc}
          alt={`Garrafa oficial BALLEINHA sabor ${product.name} (${product.volumeMl} ml)`}
          fallbackLabel={`BALLEINHA ${product.name}`}
          accentColor={product.palette.primary}
          fill
          priority={priority}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
          className={cn(
            'transition-transform duration-700 ease-out group-hover:scale-[1.04]',
            viewMode === 'original' ? 'object-contain p-4' : 'object-cover'
          )}
        />

        {/* Subtle sheen sweep line */}
        <div
          aria-hidden="true"
          className="sheen-line pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />

        {/* Top badges */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-start justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#06060a]/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#ece9f7] backdrop-blur-md"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: product.palette.primary }}
              aria-hidden="true"
            />
            {product.variant}
          </span>

          {product.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#f4b942]/40 bg-[#06060a]/80 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#fde19c] uppercase backdrop-blur-md">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Destaque
            </span>
          )}
        </div>

        {/* Bottom gradient fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0c0c13] via-[#0c0c13]/55 to-transparent"
        />
      </div>

      {/* Info block */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-5 pt-3">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9c98b3] uppercase">
            {product.category}
          </p>
          <h3 className="font-display mt-1 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#fde19c]">
            {product.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#b8b5c8]">
            {product.tagline}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[#e4e1f2]">
              {product.volumeMl} ml
            </span>
            <span
              className={cn(
                'rounded-md border px-2 py-0.5',
                product.abvConfirmed
                  ? 'border-white/10 bg-white/[0.04] text-[#d5d2e6]'
                  : 'border-amber-400/35 bg-amber-500/10 text-amber-200'
              )}
            >
              {product.abvConfirmed ? product.abvDisplay : 'Teor em conferência'}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#e4e1f2] transition group-hover:border-[#f4b942]/50 group-hover:bg-[#f4b942] group-hover:text-[#06060a]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        {hasNotice && (
          <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-amber-200/90">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {!product.abvConfirmed
                ? 'Nota técnica registrada na ficha'
                : 'Recorte do catálogo · foto isolada recomendada'}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
