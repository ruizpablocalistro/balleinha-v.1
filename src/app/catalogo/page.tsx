import type { Metadata } from 'next';
import {
  getAllCategories,
  getAllProducts,
  getAllSpiritBases,
  getCatalogManifest,
} from '@/lib/catalog';
import { CatalogGallery } from '@/components/catalog/CatalogGallery';
import { ResponsibleNotice } from '@/components/compliance/ResponsibleNotice';

export const metadata: Metadata = {
  title: 'Catálogo Oficial 2027 (17 Sabores)',
  description:
    'Explore todos os 17 sabores reais do Catálogo 2027 BALLEINHA em garrafas de 500 ml. Filtre por categoria, linha Com Tequila ou Com Vodka e inspecione cada embalagem original.',
};

interface CatalogPageProps {
  searchParams: Promise<{
    categoria?: string;
    base?: string;
    busca?: string;
  }>;
}

export default async function CatalogoPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const manifest = getCatalogManifest();
  const products = getAllProducts();
  const categories = getAllCategories();
  const spiritBases = getAllSpiritBases();

  return (
    <div className="relative min-h-screen bg-[#06060a] py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            'radial-gradient(55% 60% at 22% 15%, rgba(232,37,122,0.16), transparent 72%), radial-gradient(45% 55% at 78% 12%, rgba(244,185,66,0.12), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
            {manifest.brand.catalogEdition} · Inventário Verificado
          </p>
          <h1 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Catálogo Completo BALLEINHA
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#c6c3d8] sm:text-base">
            Galeria interativa com todos os <strong className="text-white">{manifest.totalProducts} produtos reais</strong>{' '}
            extraídos do catálogo oficial. Alterne entre a direção de fotografia{' '}
            <strong className="text-white">Estúdio</strong> (embalagens reais sobre cenários Nano
            Banana) e o recorte <strong className="text-white">Original</strong> de referência.
          </p>
        </header>

        {/* Quality Transparency Summary Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#b8b5c8]">
          <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-emerald-200">
            {manifest.qualitySummary.highFidelity} embalagens em alta fidelidade
          </span>
          <span className="rounded-full border border-amber-400/25 bg-amber-500/10 px-3.5 py-1 text-amber-200">
            {manifest.qualitySummary.needsCleanPackshot + manifest.qualitySummary.partiallyOccluded} itens com nota de captura individual futura
          </span>
          <span className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1">
            {manifest.qualitySummary.needsTechnicalConfirmation} itens em conferência de teor alcoólico
          </span>
        </div>

        {/* Interactive Gallery */}
        <div className="mt-10">
          <CatalogGallery
            products={products}
            categories={categories}
            spiritBases={spiritBases}
            initialCategory={params.categoria}
            initialBase={params.base}
            initialQuery={params.busca}
          />
        </div>

        <ResponsibleNotice variant="banner" className="mt-14" />
      </div>
    </div>
  );
}
