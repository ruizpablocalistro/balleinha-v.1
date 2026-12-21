'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, RotateCcw, Sparkles, Camera } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { Product } from '@/lib/catalog';
import { InteractiveProductCard } from '@/components/ui/InteractiveProductCard';
import { cn } from '@/lib/utils';

interface CatalogGalleryProps {
  products: Product[];
  categories: string[];
  spiritBases: string[];
  initialCategory?: string;
  initialBase?: string;
  initialQuery?: string;
}

export function CatalogGallery({
  products,
  categories,
  spiritBases,
  initialCategory = 'Todos',
  initialBase = 'Todas',
  initialQuery = '',
}: CatalogGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : 'Todos'
  );
  const [selectedBase, setSelectedBase] = useState(
    spiritBases.includes(initialBase) ? initialBase : 'Todas'
  );
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [viewMode, setViewMode] = useState<'studio' | 'original'>('studio');
  const prefersReducedMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCategory !== 'Todos' && p.category !== selectedCategory) return false;
      if (selectedBase !== 'Todas' && p.spiritBase !== selectedBase) return false;
      if (q) {
        const hay = `${p.name} ${p.variant} ${p.category} ${p.spiritBase} ${p.tagline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, selectedCategory, selectedBase, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== 'Todos' || selectedBase !== 'Todas' || searchQuery.trim().length > 0;

  function resetAll() {
    setSelectedCategory('Todos');
    setSelectedBase('Todas');
    setSearchQuery('');
  }

  return (
    <div className="space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="studio-glass rounded-3xl p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* Text Search */}
          <div className="relative lg:col-span-5">
            <label htmlFor="catalog-search" className="sr-only">
              Buscar sabor no catálogo BALLEINHA
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9c98b3]"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar sabor, ex.: Morango, Tequila, Blue Ice, Uva..."
              className="min-h-12 w-full rounded-2xl border border-white/12 bg-[#08080e] pl-11 pr-4 text-sm text-white placeholder:text-[#837f99] focus:border-[#f4b942] focus:outline-none"
            />
          </div>

          {/* Spirit Base Filter */}
          <div className="flex flex-wrap items-center gap-2 lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#9c98b3] uppercase">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Linha:
            </span>
            {['Todas', ...spiritBases].map((base) => {
              const active = selectedBase === base;
              return (
                <button
                  key={base}
                  type="button"
                  onClick={() => setSelectedBase(base)}
                  aria-pressed={active}
                  className={cn(
                    'min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer',
                    active
                      ? 'border-[#f4b942]/60 bg-[#f4b942]/18 text-[#fde19c]'
                      : 'border-white/10 bg-white/[0.03] text-[#c2bfd4] hover:border-white/25 hover:text-white'
                  )}
                >
                  {base === 'Bebida Alcoólica Mista' ? 'Clássicos' : base}
                </button>
              );
            })}
          </div>

          {/* Studio vs Original View Mode Toggle */}
          <div className="flex items-center justify-start lg:col-span-3 lg:justify-end">
            <div
              role="group"
              aria-label="Modo de visualização das embalagens"
              className="inline-flex rounded-full border border-white/12 bg-[#08080e] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('studio')}
                aria-pressed={viewMode === 'studio'}
                className={cn(
                  'inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer',
                  viewMode === 'studio'
                    ? 'bg-[#f4b942] text-[#06060a]'
                    : 'text-[#b8b5c8] hover:text-white'
                )}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Estúdio</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('original')}
                aria-pressed={viewMode === 'original'}
                className={cn(
                  'inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer',
                  viewMode === 'original'
                    ? 'bg-white text-[#06060a]'
                    : 'text-[#b8b5c8] hover:text-white'
                )}
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Original</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
          {['Todos', ...categories].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={cn(
                  'min-h-10 rounded-full border px-4 py-1.5 text-xs font-semibold transition cursor-pointer',
                  active
                    ? 'border-white/40 bg-white/14 text-white'
                    : 'border-white/10 bg-white/[0.02] text-[#b8b5c8] hover:border-white/25 hover:text-white'
                )}
              >
                {cat}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="ml-auto inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#e8257a]/40 bg-[#e8257a]/10 px-4 py-1.5 text-xs font-semibold text-[#ff9ec7] transition hover:bg-[#e8257a]/20 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpar filtros</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Result Counter */}
      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#b8b5c8]"
      >
        <p>
          Exibindo <strong className="text-white">{filtered.length}</strong> de{' '}
          <strong className="text-white">{products.length}</strong> sabores oficiais do Catálogo
          2027.
        </p>
        <p className="font-mono text-[11px] text-[#9692ad]">
          Modo atual: {viewMode === 'studio' ? 'Composição de Estúdio (Embalagem Real)' : 'Recorte Original do Catálogo'}
        </p>
      </div>

      {/* Products Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="studio-glass rounded-3xl p-12 text-center">
          <p className="font-display text-2xl font-bold text-white">
            Nenhum sabor encontrado para essa combinação
          </p>
          <p className="mt-2 text-sm text-[#b8b5c8]">
            Tente limpar os filtros ou buscar por outro termo como &ldquo;Tequila&rdquo;,
            &ldquo;Vodka&rdquo;, &ldquo;Morango&rdquo; ou &ldquo;Blue Ice&rdquo;.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f4b942] px-6 py-2.5 text-sm font-bold text-[#06060a] transition hover:brightness-110 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Mostrar todos os {products.length} sabores</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, index) => (
            <motion.div
              key={product.slug}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.025, 0.25) }}
            >
              <InteractiveProductCard
                product={product}
                viewMode={viewMode}
                priority={index < 4}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
