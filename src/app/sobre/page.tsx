import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, ShieldCheck, FileEdit } from 'lucide-react';
import { getBrandInfo, getCatalogManifest } from '@/lib/catalog';
import { ResponsibleNotice } from '@/components/compliance/ResponsibleNotice';

export const metadata: Metadata = {
  title: 'Sobre a Marca',
  description:
    'Apresentação institucional da marca BALLEINHA com informações confirmadas do Catálogo 2027, identidade visual preservada e compromisso com comunicação responsável (+18).',
};

const CATALOG_PAGES = [1, 2, 3, 4, 5, 6];

export default function SobrePage() {
  const brand = getBrandInfo();
  const manifest = getCatalogManifest();

  return (
    <div className="relative min-h-screen bg-[#06060a] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <header className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
              Apresentação Institucional · {brand.catalogEdition}
            </p>
            <h1 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Sobre a {brand.displayName}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#cfccdf]">
              Este portal institucional apresenta a linha de bebidas alcoólicas mistas{' '}
              <strong className="text-white">{brand.displayName}</strong> em embalagens de 500 ml,
              reunindo os <strong className="text-white">{manifest.totalProducts} sabores reais</strong>{' '}
              do {brand.catalogEdition} em uma vitrine digital adulta, contemporânea e fiel às
              embalagens originais.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="studio-glass-gold rounded-3xl p-8 text-center">
              <div className="relative mx-auto h-40 w-52">
                <Image
                  src={brand.logoTransparent}
                  alt="Logotipo oficial BALLEINHA preservado"
                  fill
                  sizes="208px"
                  className="object-contain"
                />
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#fde19c] uppercase">
                Identidade Oficial Preservada
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#b8b5c8]">
                {brand.spellingNote}
              </p>
            </div>
          </div>
        </header>

        {/* Verified Facts + Transparent Editorial Slots (Rule 04: No invented history) */}
        <section aria-labelledby="blocos-editoriais-heading" className="mt-16">
          <h2
            id="blocos-editoriais-heading"
            className="font-display text-2xl font-extrabold text-white sm:text-3xl"
          >
            Estrutura Institucional
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#b8b5c8]">
            Em respeito à integridade editorial da marca, nenhuma história, data de fundação,
            premiação ou processo produtivo não confirmado foi inventado. Os blocos abaixo distinguem
            os dados verificados das seções prontas para conteúdo oficial aprovado.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="studio-glass rounded-3xl p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Verificado no Catálogo
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-white">
                Portfólio Oficial 500 ml
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#c6c3d8]">
                Coleção de {manifest.totalProducts} sabores distribuídos entre clássicos frutados,
                cremosos, linha Com Tequila, linha Com Vodka, glacial e especiais. Instrução padrão
                de rótulo: <em>Agite antes de beber</em> e consumir gelado.
              </p>
            </article>

            <article className="studio-glass rounded-3xl border-dashed border-[#f4b942]/30 p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4b942]/30 bg-[#f4b942]/10 px-3 py-1 font-mono text-[11px] text-[#fde19c]">
                <FileEdit className="h-3.5 w-3.5" aria-hidden="true" />
                Aguardando Texto Oficial
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-white">
                História & Trajetória
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a9a5c0]">
                Seção editorial preparada para receber a narrativa oficial de origem, valores e
                trajetória da BALLEINHA após envio e aprovação formal pelo proprietário da marca.
              </p>
            </article>

            <article className="studio-glass rounded-3xl border-dashed border-[#f4b942]/30 p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4b942]/30 bg-[#f4b942]/10 px-3 py-1 font-mono text-[11px] text-[#fde19c]">
                <FileEdit className="h-3.5 w-3.5" aria-hidden="true" />
                Aguardando Texto Oficial
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-white">
                Produção & Padrões Técnicos
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a9a5c0]">
                Espaço estruturado para divulgação de registros MAPA, dados do fabricante,
                certificações e informações técnicas oficiais mediante validação documental.
              </p>
            </article>
          </div>
        </section>

        {/* Digital Catalog Reference Archive */}
        <section aria-labelledby="arquivo-catalogo-heading" className="mt-20 border-t border-white/10 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.2em] text-[#f4b942] uppercase">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Fonte Primária Preservada
              </p>
              <h2
                id="arquivo-catalogo-heading"
                className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl"
              >
                Páginas Originais do {brand.catalogEdition}
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f4b942] px-5 py-2.5 text-xs font-bold text-[#06060a] transition hover:brightness-110"
            >
              <span>Abrir Catálogo Interativo</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CATALOG_PAGES.map((pageNum) => {
              const padded = String(pageNum).padStart(2, '0');
              return (
                <figure
                  key={pageNum}
                  className="studio-glass overflow-hidden rounded-2xl p-2"
                >
                  <div className="relative aspect-[874/1240] w-full overflow-hidden rounded-xl bg-[#090910]">
                    <Image
                      src={`/media/catalog/page-${padded}.webp`}
                      alt={`Página ${pageNum} do Catálogo 2027 BALLEINHA`}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 15vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-center font-mono text-[11px] text-[#b8b5c8]">
                    Página {padded}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <ResponsibleNotice variant="banner" className="mt-14" />
      </div>
    </div>
  );
}
