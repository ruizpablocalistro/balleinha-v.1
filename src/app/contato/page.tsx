import type { Metadata } from 'next';
import { MessageCircle, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/BrandIcons';
import { getBrandInfo } from '@/lib/catalog';
import { WhatsAppComposer } from '@/components/contact/WhatsAppComposer';
import { ResponsibleNotice } from '@/components/compliance/ResponsibleNotice';

export const metadata: Metadata = {
  title: 'Contato Comercial Oficial',
  description:
    'Entre em contato com a BALLEINHA pelos canais oficiais verificados: WhatsApp (14) 99689-3302 e Instagram @balleinha_ourinhos.',
};

export default function ContatoPage() {
  const brand = getBrandInfo();

  return (
    <div className="relative min-h-screen bg-[#06060a] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
            Atendimento Oficial · {brand.catalogEdition}
          </p>
          <h1 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Contato Comercial
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#c6c3d8] sm:text-base">
            Fale diretamente com a equipe <strong className="text-white">{brand.displayName}</strong>{' '}
            pelos únicos canais verificados no catálogo oficial. Atendimento destinado
            exclusivamente a maiores de 18 anos.
          </p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Verified Direct Channel Cards */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={brand.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-glass group flex items-start justify-between gap-4 rounded-3xl p-6 transition hover:border-[#f4b942]/45"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#f4b942]/30 bg-[#f4b942]/12 text-[#fde19c]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-[#f4b942] uppercase">
                  WhatsApp Oficial
                </p>
                <p className="font-display mt-1 text-2xl font-extrabold text-white">
                  {brand.whatsappDisplay}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#b8b5c8]">
                  Canal direto para pedidos, revendedores e consultas sobre o catálogo completo.
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#f4b942] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            <a
              href={brand.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-glass group flex items-start justify-between gap-4 rounded-3xl p-6 transition hover:border-[#e8257a]/45"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e8257a]/35 bg-[#e8257a]/12 text-[#ff8ec0]">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-[#ff8ec0] uppercase">
                  Instagram Oficial
                </p>
                <p className="font-display mt-1 text-2xl font-extrabold text-white">
                  {brand.instagramHandle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#b8b5c8]">
                  Acompanhe novidades, lançamentos e comunicações oficiais da marca.
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#ff8ec0] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            <div className="rounded-2xl border border-white/10 bg-[#0b0b13] p-5 text-xs leading-relaxed text-[#a9a5c0]">
              <p className="flex items-center gap-2 font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Segurança de Canais</span>
              </p>
              <p className="mt-2">
                Nenhum número de telefone, e-mail ou endereço não presente no material oficial da
                marca foi criado ou adicionado neste site.
              </p>
            </div>
          </div>

          {/* Right: Real WhatsApp Message Composer */}
          <div className="lg:col-span-7">
            <WhatsAppComposer whatsappDisplay={brand.whatsappDisplay} />
          </div>
        </div>

        <ResponsibleNotice variant="banner" className="mt-14" />
      </div>
    </div>
  );
}
