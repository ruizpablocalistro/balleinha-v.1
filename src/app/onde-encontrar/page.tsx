import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, MessageCircle, Store, ArrowRight, CheckCircle2 } from 'lucide-react';
import { getBrandInfo } from '@/lib/catalog';
import { VERIFIED_RETAILERS } from '@/data/retailers';
import { buildWhatsAppUrl } from '@/lib/utils';
import { ResponsibleNotice } from '@/components/compliance/ResponsibleNotice';

export const metadata: Metadata = {
  title: 'Onde Encontrar & Revendedores',
  description:
    'Consulte disponibilidade da linha BALLEINHA e solicite credenciamento como ponto de venda ou distribuidor pelos canais oficiais verificados.',
};

export default function OndeEncontrarPage() {
  const brand = getBrandInfo();

  return (
    <div className="relative min-h-screen bg-[#06060a] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
            Distribuição & Pontos de Venda
          </p>
          <h1 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Onde Encontrar a {brand.displayName}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#c6c3d8] sm:text-base">
            Diretório estruturado para pontos de venda, adegas e distribuidores oficiais. Por
            compromisso com a veracidade das informações, apenas estabelecimentos formalmente
            confirmados pelo proprietário serão listados nesta página.
          </p>
        </header>

        {/* Directory Area (reads typed VERIFIED_RETAILERS; zero fake addresses) */}
        <section aria-labelledby="lista-pdvs-heading" className="mt-10">
          <h2 id="lista-pdvs-heading" className="sr-only">
            Lista de pontos de venda oficiais
          </h2>

          {VERIFIED_RETAILERS.length === 0 ? (
            <div className="studio-glass-gold rounded-3xl p-8 sm:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#f4b942]/35 bg-[#f4b942]/12 px-3.5 py-1 font-mono text-xs text-[#fde19c]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mapa de Pontos de Venda em Curadoria</span>
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                    Consulte o ponto de venda oficial mais próximo pelo WhatsApp
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#cfccdf]">
                    Nossa base pública de estabelecimentos parceiros está preparada para integração
                    imediata assim que a lista oficial de endereços for aprovada. Enquanto isso,
                    nossa equipe informa diretamente onde encontrar os 17 sabores da linha{' '}
                    {brand.displayName}.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(
                        'Olá! Gostaria de saber onde encontrar os produtos BALLEINHA na minha cidade.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#f4b942] via-[#fbd06c] to-[#e49d22] px-6 py-3 text-sm font-bold text-[#06060a] transition hover:brightness-110"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Consultar Disponibilidade ({brand.whatsappDisplay})</span>
                    </a>
                    <Link
                      href="/catalogo"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/18 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <span>Ver 17 Sabores</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Partner / Reseller Card */}
                <div className="rounded-2xl border border-white/10 bg-[#08080e]/90 p-6 lg:col-span-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e8257a]/35 bg-[#e8257a]/15 text-[#ff8ec0]">
                    <Store className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="font-display mt-4 text-xl font-bold text-white">
                    Quer revender {brand.displayName}?
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#b8b5c8]">
                    Adegas, distribuidoras, conveniências e eventos (+18) podem solicitar tabela
                    comercial e grade de sabores diretamente no canal oficial.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-[#d6d3e6]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#f4b942]" aria-hidden="true" />
                      <span>Linha completa com 17 sabores em 500 ml</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#f4b942]" aria-hidden="true" />
                      <span>Atendimento comercial direto via WhatsApp</span>
                    </li>
                  </ul>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá! Tenho interesse em revender a linha BALLEINHA no meu estabelecimento e gostaria de informações comerciais.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#f4b942]/45 bg-[#f4b942]/12 px-5 py-2.5 text-xs font-bold text-[#fde19c] transition hover:bg-[#f4b942] hover:text-[#06060a]"
                  >
                    <span>Falar com o Comercial para Revenda</span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_RETAILERS.map((r) => (
                <article key={r.id} className="studio-glass rounded-3xl p-6">
                  <span className="font-mono text-[11px] text-[#f4b942] uppercase">
                    {r.channelType}
                  </span>
                  <h3 className="font-display mt-1 text-xl font-bold text-white">{r.name}</h3>
                  <p className="mt-1 text-sm text-[#b8b5c8]">
                    {r.neighborhood ? `${r.neighborhood} · ` : ''}
                    {r.city} — {r.state}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        <ResponsibleNotice variant="banner" className="mt-14" />
      </div>
    </div>
  );
}
