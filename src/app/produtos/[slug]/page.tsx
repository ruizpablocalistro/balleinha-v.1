import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Film,
  MessageCircle,
  Sparkles,
  FileCheck2,
} from 'lucide-react';
import {
  getAllProducts,
  getBrandInfo,
  getProductBySlug,
  getQualityLabel,
  getRelatedProducts,
} from '@/lib/catalog';
import { buildWhatsAppUrl, cn } from '@/lib/utils';
import { ProductMediaViewer } from '@/components/product/ProductMediaViewer';
import { InteractiveProductCard } from '@/components/ui/InteractiveProductCard';
import { ResponsibleNotice } from '@/components/compliance/ResponsibleNotice';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Produto não encontrado' };
  }
  return {
    title: `BALLEINHA ${product.name} (${product.volumeMl} ml)`,
    description: `${product.description} Conteúdo destinado a maiores de 18 anos. Beba com moderação.`,
    openGraph: {
      title: `BALLEINHA ${product.name} — Catálogo 2027 (+18)`,
      description: product.tagline,
      images: [
        {
          url: product.images.studio,
          width: 720,
          height: 960,
          alt: `BALLEINHA ${product.name}`,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const brand = getBrandInfo();
  const related = getRelatedProducts(product, 4);
  const qualityBadge = getQualityLabel(product.qualityStatus);

  return (
    <div className="relative min-h-screen bg-[#06060a]">
      {/* Per-product Dynamic Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px]"
        style={{
          background: `radial-gradient(60% 60% at 30% 24%, ${product.palette.glow}, transparent 74%), linear-gradient(180deg, ${product.palette.bgTint} 0%, #06060a 100%)`,
          opacity: 0.78,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        {/* Breadcrumb / Back Navigation */}
        <nav aria-label="Navegação estrutural" className="mb-8 flex flex-wrap items-center gap-3 text-xs text-[#b8b5c8]">
          <Link
            href="/catalogo"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/14 bg-[#0a0a12]/80 px-4 py-2 font-semibold text-white transition hover:border-[#f4b942]/45 hover:text-[#fde19c]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar ao Catálogo</span>
          </Link>
          <span aria-hidden="true" className="opacity-40">/</span>
          <span>{product.category}</span>
          <span aria-hidden="true" className="opacity-40">/</span>
          <span className="font-semibold text-white">{product.name}</span>
        </nav>

        {/* Main 2-column Product Stage */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Multi-View Media Viewer */}
          <div className="lg:col-span-5">
            <ProductMediaViewer product={product} />
          </div>

          {/* Right: Complete Confirmed Specs & Actions */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1 text-xs font-semibold text-white">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: product.palette.primary }}
                  aria-hidden="true"
                />
                {product.category}
              </span>
              <span className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#c6c3d8]">
                {product.variant}
              </span>
              <span className="rounded-full border border-[#f4b942]/30 bg-[#f4b942]/10 px-3 py-1 font-mono text-xs font-semibold text-[#fde19c]">
                {brand.catalogEdition} · Pág. {product.originPage}
              </span>
            </div>

            <div>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                BALLEINHA {product.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#d4d1e5] sm:text-lg">
                {product.description}
              </p>
            </div>

            {/* Technical Specifications Grid */}
            <div className="studio-glass-gold rounded-3xl p-6">
              <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#f4b942] uppercase">
                Informações Técnicas Conferidas no Rótulo
              </h2>

              <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9b97b3] uppercase">
                    Volume Confirmado
                  </dt>
                  <dd className="font-mono mt-1.5 text-lg font-bold text-white">
                    {product.volumeMl} ml
                  </dd>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9b97b3] uppercase">
                    Teor Alcoólico
                  </dt>
                  <dd
                    className={cn(
                      'font-mono mt-1.5 text-base font-bold',
                      product.abvConfirmed ? 'text-white' : 'text-amber-200'
                    )}
                  >
                    {product.abvDisplay}
                  </dd>
                </div>

                <div className="col-span-2 rounded-2xl border border-white/10 bg-black/35 p-4 sm:col-span-1">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9b97b3] uppercase">
                    Classificação
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-white">
                    {product.spiritBase}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-xs text-[#c6c3d8]">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#f4b942]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Instrução do Rótulo:</strong> {product.servingNote}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  {product.abvConfirmed ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                  )}
                  <span>{product.abvNote}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <FileCheck2
                    className={cn(
                      'mt-0.5 h-4 w-4 shrink-0',
                      qualityBadge.tone === 'emerald' ? 'text-emerald-400' : 'text-amber-300'
                    )}
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-white">Qualidade do Ativo:</strong> {qualityBadge.label} ·{' '}
                    <span className="font-mono text-[11px] text-[#9c98b3]">{product.sourceFile}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Discrepancies / Legal Audit Transparency Box (when present) */}
            {product.discrepancies.length > 0 && (
              <div className="rounded-2xl border border-amber-400/30 bg-amber-500/8 p-5 text-xs leading-relaxed text-amber-100">
                <p className="flex items-center gap-2 font-semibold text-amber-200">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Notas de Auditoria Técnica & Conformidade Registradas</span>
                </p>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
                  {product.discrepancies.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Video Keyframe & Production Blueprint Card */}
            <div className="studio-glass overflow-hidden rounded-2xl p-4 sm:p-5">
              <div className="grid items-center gap-4 sm:grid-cols-12">
                <div className="relative aspect-video overflow-hidden rounded-xl sm:col-span-5">
                  <Image
                    src={product.video.keyframe}
                    alt={`Quadro de referência audiovisual para BALLEINHA ${product.name}`}
                    fill
                    sizes="(max-width: 640px) 90vw, 240px"
                    className="object-cover"
                  />
                </div>
                <div className="sm:col-span-7">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#f4b942] uppercase">
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {product.video.status === 'held_for_regulatory_review'
                        ? 'Vídeo Original em Revisão Regulatória'
                        : 'Cinematic Video Engine · Keyframe Pronto'}
                    </span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#c6c3d8]">
                    {product.video.note}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Commercial Inquiry CTA */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(
                  `Olá! Gostaria de informações comerciais sobre o sabor BALLEINHA ${product.name} (${product.volumeMl} ml).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#f4b942] via-[#fbd06c] to-[#e49d22] px-7 py-3 text-sm font-bold text-[#06060a] transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consultar no WhatsApp Oficial ({brand.whatsappDisplay})</span>
              </a>
              <Link
                href="/onde-encontrar"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/18 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/10"
              >
                Onde Encontrar
              </Link>
            </div>

            <ResponsibleNotice variant="compact" />
          </div>
        </div>

        {/* Related Products Section */}
        <section aria-labelledby="relacionados-heading" className="mt-20 border-t border-white/10 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#f4b942] uppercase">
                Continue Explorando
              </p>
              <h2
                id="relacionados-heading"
                className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl"
              >
                Outros Sabores do Catálogo 2027
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="text-sm font-semibold text-[#fde19c] underline-offset-4 hover:underline"
            >
              Ver todos os 17 produtos →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <InteractiveProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>

        <ResponsibleNotice variant="banner" className="mt-14" />
      </div>
    </div>
  );
}
