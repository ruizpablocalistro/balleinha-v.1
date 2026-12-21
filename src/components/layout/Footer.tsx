import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/BrandIcons';
import { getBrandInfo } from '@/lib/catalog';
import { ResponsibleNotice } from '@/components/compliance/ResponsibleNotice';

export function Footer() {
  const brand = getBrandInfo();

  return (
    <footer className="relative border-t border-white/10 bg-[#050508] pt-16 pb-10">
      <div aria-hidden="true" className="gold-hairline absolute inset-x-0 top-0 h-px" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-12 w-14 shrink-0">
                <Image
                  src={brand.logoTransparent}
                  alt="Logotipo oficial BALLEINHA"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold tracking-[0.14em] text-white">
                  {brand.displayName}
                </p>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#f4b942] uppercase">
                  {brand.catalogEdition}
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#a8a4bc]">
              Experiência digital institucional da linha de bebidas alcoólicas mistas{' '}
              <strong className="text-white">{brand.displayName}</strong> em embalagens de 500 ml.
              Comunicação direcionada exclusivamente ao público adulto (+18).
            </p>
          </div>

          {/* Institutional Navigation */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#f4b942] uppercase">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b8b5c8]">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Início — Premium Liquid Studio
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="transition hover:text-white">
                  Catálogo Oficial (17 Sabores)
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="transition hover:text-white">
                  Sobre a Marca
                </Link>
              </li>
              <li>
                <Link href="/onde-encontrar" className="transition hover:text-white">
                  Onde Encontrar
                </Link>
              </li>
              <li>
                <Link href="/contato" className="transition hover:text-white">
                  Contato Comercial
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Commercial Channels */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#f4b942] uppercase">
              Canais Oficiais
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#b8b5c8]">
              <li>
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#f4b942]" aria-hidden="true" />
                  <span>WhatsApp: {brand.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={brand.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4 text-[#e8257a]" />
                  <span>Instagram: {brand.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-[#8a869f]">
              Canais verificados diretamente na capa do {brand.catalogEdition}. Nenhum canal
              alternativo não oficial é divulgado neste portal.
            </p>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#f4b942] uppercase">
              Conformidade & Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b8b5c8]">
              <li>
                <Link href="/privacidade-e-termos" className="transition hover:text-white">
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li>
                <Link href="/privacidade-e-termos#termos" className="transition hover:text-white">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidade-e-termos#consumo-responsavel"
                  className="transition hover:text-white"
                >
                  Consumo Responsável & CONAR
                </Link>
              </li>
            </ul>
            <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-500/5 p-3 text-[11px] leading-relaxed text-amber-100/85">
              Materiais publicitários e nomenclaturas de produtos sujeitos à revisão jurídica,
              regulatória (CONAR) e aprovação comercial final antes da veiculação paga.
            </p>
          </div>
        </div>

        {/* Mandatory Responsible Drinking Banner */}
        <ResponsibleNotice variant="banner" className="mt-10" />

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-[#8a869f] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.displayName}. Embalagens originais preservadas a
            partir do {brand.catalogEdition}.
          </p>
          <p className="font-mono text-[11px]">
            BALLEINHA EXPERIENCE · PREMIUM LIQUID STUDIO
          </p>
        </div>
      </div>
    </footer>
  );
}
