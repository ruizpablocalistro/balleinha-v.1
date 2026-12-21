import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Layers,
  Snowflake,
  CheckCircle2,
} from 'lucide-react';
import { InstagramIcon } from '@/components/ui/BrandIcons';
import {
  getAllCategories,
  getAllProducts,
  getBrandInfo,
  getCatalogManifest,
  getFeaturedProducts,
} from '@/lib/catalog';
import { buildWhatsAppUrl } from '@/lib/utils';
import { HeroStudio } from '@/components/home/HeroStudio';
import { FeaturedSpotlight } from '@/components/home/FeaturedSpotlight';
import { IceLiquidStudioSection } from '@/components/home/IceLiquidStudioSection';
import { InteractiveProductCard } from '@/components/ui/InteractiveProductCard';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export default function HomePage() {
  const manifest = getCatalogManifest();
  const brand = getBrandInfo();
  const allProducts = getAllProducts();
  const featured = getFeaturedProducts();
  const categories = getAllCategories();

  // Hero selector showcases 4 distinct visual palettes from high-fidelity unobstructed bottles
  const heroSlugs = ['morango-com-tequila', 'blue-ice', 'maracuja-com-tequila', '7-belo'];
  const heroProducts = heroSlugs
    .map((s) => allProducts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const collectionPreview = allProducts.slice(0, 8);

  return (
    <div className="relative">
      {/* SEÇÃO 01: HERO CINEMATOGRÁFICO */}
      <HeroStudio
        heroProducts={heroProducts}
        totalProducts={manifest.totalProducts}
      />

      {/* SEÇÃO 02: IDENTIDADE DA MARCA */}
      <section
        aria-labelledby="identidade-heading"
        className="relative border-t border-white/8 bg-[#08080e] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
                  Seção 02 · Identidade Institucional
                </p>
                <h2
                  id="identidade-heading"
                  className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
                >
                  Embalagens Reais, Assinatura Visual Própria
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#c6c3d8]">
                  A linha <strong className="text-white">{brand.displayName}</strong> reúne{' '}
                  <strong className="text-white">{manifest.totalProducts} sabores oficiais</strong>{' '}
                  de bebida alcoólica mista em garrafas de 500 ml apresentadas no{' '}
                  <strong className="text-white">{brand.catalogEdition}</strong>. Cada embalagem
                  exibida neste portal preserva integralmente seu rótulo e sua identidade original,
                  em uma direção de arte contemporânea destinada exclusivamente ao público adulto.
                </p>

                {/* Verified Metrics Only */}
                <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="studio-glass rounded-2xl p-4">
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-[#9c98b3] uppercase">
                      Catálogo 2027
                    </dt>
                    <dd className="font-display mt-1 text-2xl font-extrabold text-white">
                      {manifest.totalProducts} Sabores
                    </dd>
                  </div>
                  <div className="studio-glass rounded-2xl p-4">
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-[#9c98b3] uppercase">
                      Apresentação
                    </dt>
                    <dd className="font-display mt-1 text-2xl font-extrabold text-[#fde19c]">
                      500 ml
                    </dd>
                  </div>
                  <div className="studio-glass col-span-2 rounded-2xl p-4 sm:col-span-1">
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-[#9c98b3] uppercase">
                      Público
                    </dt>
                    <dd className="font-display mt-1 text-2xl font-extrabold text-white">
                      Adulto +18
                    </dd>
                  </div>
                </dl>

                <div className="mt-8">
                  <Link
                    href="/sobre"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#f4b942]/45 hover:bg-white/10"
                  >
                    <span>Conhecer a Apresentação Institucional</span>
                    <ArrowRight className="h-4 w-4 text-[#f4b942]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right: Preserved Official Logo Crest Showcase */}
              <div className="lg:col-span-5">
                <div className="studio-glass-gold relative overflow-hidden rounded-3xl p-8 text-center sm:p-10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#e8257a]/20 blur-[70px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-[#f4b942]/15 blur-[70px]"
                  />

                  <div className="relative mx-auto flex h-44 w-56 items-center justify-center">
                    <Image
                      src={brand.logoTransparent}
                      alt="Logotipo original oficial BALLEINHA preservado sem alterações"
                      fill
                      sizes="224px"
                      className="object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.65)]"
                    />
                  </div>

                  <div className="gold-hairline my-6 h-px w-full" />

                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#fde19c] uppercase">
                    Identidade Visual Preservada
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#b8b5c8]">
                    Logotipo oficial mantido sem distorções ou animações infantis, em alinhamento às
                    diretrizes de comunicação responsável para bebidas alcoólicas.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SEÇÃO 03: PRODUTOS EM DESTAQUE (SELETOR DINÂMICO) */}
      <FeaturedSpotlight products={featured} />

      {/* SEÇÃO 04: COLEÇÃO COMPLETA */}
      <section
        aria-labelledby="colecao-heading"
        className="relative border-t border-white/8 bg-[#07070c] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
                  Seção 04 · Catálogo 2027
                </p>
                <h2
                  id="colecao-heading"
                  className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
                >
                  Coleção de Sabores Reais
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b8b5c8] sm:text-base">
                  Todas as {manifest.totalProducts} garrafas extraídas diretamente do catálogo
                  oficial e compositadas em camadas sobre iluminação de estúdio sem alterar os
                  rótulos originais.
                </p>
              </div>
              <Link
                href="/catalogo"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f4b942] to-[#e49d22] px-6 py-3 text-sm font-bold text-[#06060a] transition hover:brightness-110"
              >
                <span>Abrir Galeria Completa ({manifest.totalProducts})</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Category Quick Links */}
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/catalogo?categoria=${encodeURIComponent(cat)}`}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-1.5 text-xs font-semibold text-[#d8d5e8] transition hover:border-[#f4b942]/45 hover:bg-white/[0.07] hover:text-white"
              >
                <span>{cat}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </Link>
            ))}
          </div>

          {/* Curated 8-card Grid */}
          <ScrollReveal
            staggerSelector=".collection-card"
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {collectionPreview.map((product) => (
              <div key={product.slug} className="collection-card">
                <InteractiveProductCard product={product} />
              </div>
            ))}
          </ScrollReveal>

          <div className="mt-12 text-center">
            <Link
              href="/catalogo"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#f4b942]/35 bg-[#f4b942]/10 px-8 py-3.5 text-sm font-bold text-[#fde19c] transition hover:bg-[#f4b942] hover:text-[#06060a]"
            >
              <span>Visualizar Todos os {manifest.totalProducts} Produtos com Filtros e Busca</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SEÇÃO 05: EXPERIÊNCIA VISUAL (GELO, 3D INTERATIVO & VIDEO ENGINE) */}
      <IceLiquidStudioSection studioProducts={featured} />

      {/* SEÇÃO 06: INFORMAÇÕES INSTITUCIONAIS & PADRÃO DE FIDELIDADE */}
      <section
        aria-labelledby="pilares-heading"
        className="relative border-t border-white/8 bg-[#08080e] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
                Seção 06 · Padrões Verificados
              </p>
              <h2
                id="pilares-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                Transparência, Fidelidade e Consumo Responsável
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="studio-glass rounded-3xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#f4b942]/30 bg-[#f4b942]/10 text-[#fde19c]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-white">
                  Embalagens Autênticas
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b8b5c8]">
                  Todas as 17 garrafas vêm diretamente do catálogo oficial e das fotografias
                  fornecidas, sem recriação artificial de rótulos.
                </p>
              </div>

              <div className="studio-glass rounded-3xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#bae6fd]">
                  <Snowflake className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-white">
                  Serviço Recomendado
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b8b5c8]">
                  Conforme indicação presente nos rótulos originais: <strong className="text-white">Agite antes de beber</strong> e
                  sirva bem gelado.
                </p>
              </div>

              <div className="studio-glass rounded-3xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e8257a]/30 bg-[#e8257a]/10 text-[#ff9ec7]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-white">
                  Rastreabilidade Técnica
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b8b5c8]">
                  Divergências de teor ou oclusões no catálogo são sinalizadas abertamente na ficha
                  de cada produto até validação comercial.
                </p>
              </div>

              <div className="studio-glass rounded-3xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-white">
                  Comunicação +18
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b8b5c8]">
                  Controle de idade obrigatório, linguagem exclusivamente adulta e advertências
                  visíveis em toda a jornada de navegação.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SEÇÃO 07: CONTATO COMERCIAL (CANAIS OFICIAIS VERIFICADOS) */}
      <section
        aria-labelledby="contato-home-heading"
        className="relative overflow-hidden border-t border-white/8 bg-[#06060a] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(50% 60% at 80% 50%, rgba(232,37,122,0.16), transparent 70%), radial-gradient(45% 55% at 20% 50%, rgba(244,185,66,0.12), transparent 70%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="studio-glass-gold rounded-3xl p-8 sm:p-12 lg:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#f4b942]/35 bg-[#f4b942]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#fde19c] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Seção 07 · Atendimento Oficial</span>
                </div>
                <h2
                  id="contato-home-heading"
                  className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                >
                  Fale Diretamente com a {brand.displayName}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#cfccdf] sm:text-base">
                  Para pedidos comerciais, revendedores, adegas ou informações sobre disponibilidade
                  dos 17 sabores do {brand.catalogEdition}, utilize exclusivamente os canais
                  oficiais verificados no catálogo.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(
                      'Olá! Vim pelo portal oficial BALLEINHA Experience e gostaria de informações comerciais.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#f4b942] via-[#fbd06c] to-[#e49d22] px-7 py-3 text-sm font-bold text-[#06060a] transition hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp {brand.whatsappDisplay}</span>
                  </a>

                  <a
                    href={brand.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white/18 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#e8257a]/50 hover:bg-[#e8257a]/15"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#ff7ab8]" />
                    <span>{brand.instagramHandle}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/10 bg-[#08080e]/85 p-6">
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#f4b942] uppercase">
                    Canais Verificados · {brand.catalogEdition}
                  </p>
                  <dl className="mt-4 space-y-4 text-sm">
                    <div className="flex items-center justify-between border-b border-white/8 pb-3">
                      <dt className="text-[#9e9ab5]">WhatsApp Oficial</dt>
                      <dd className="font-mono font-semibold text-white">
                        {brand.whatsappDisplay}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/8 pb-3">
                      <dt className="text-[#9e9ab5]">Instagram Oficial</dt>
                      <dd className="font-mono font-semibold text-white">
                        {brand.instagramHandle}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#9e9ab5]">Página de Contato</dt>
                      <dd>
                        <Link
                          href="/contato"
                          className="font-semibold text-[#fde19c] underline-offset-4 hover:underline"
                        >
                          Compor mensagem →
                        </Link>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
