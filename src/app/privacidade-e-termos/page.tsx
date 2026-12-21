import type { Metadata } from 'next';
import { AlertTriangle, ShieldCheck, Lock, Scale } from 'lucide-react';
import { getBrandInfo } from '@/lib/catalog';
import { ResponsibleNotice } from '@/components/compliance/ResponsibleNotice';

export const metadata: Metadata = {
  title: 'Privacidade, Termos & Consumo Responsável',
  description:
    'Política de privacidade (LGPD), termos de uso e diretrizes de publicidade responsável para bebidas alcoólicas (+18) do portal BALLEINHA.',
};

export default function PrivacidadeTermosPage() {
  const brand = getBrandInfo();

  return (
    <div className="relative min-h-screen bg-[#06060a] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header>
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
            Conformidade, LGPD & CONAR
          </p>
          <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Privacidade, Termos e Consumo Responsável
          </h1>
        </header>

        {/* Mandatory Pre-publication Legal Review Notice */}
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-5 text-xs leading-relaxed text-amber-100 sm:text-sm"
        >
          <p className="flex items-center gap-2 font-bold text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Aviso Importante: Texto Preparatório Sujeito a Revisão Jurídica</span>
          </p>
          <p className="mt-2">
            Esta página estabelece a estrutura técnica de conformidade para o portal{' '}
            <strong>{brand.displayName}</strong>. Antes da publicação comercial definitiva, o
            proprietário deverá submeter este conteúdo a assessoria jurídica para inserção de Razão
            Social, CNPJ, endereço comercial, canal oficial do Encarregado de Dados (DPO) e revisão
            final de conformidade com o Código do CONAR (Anexos A e P).
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {/* Section 1: Privacy / LGPD */}
          <section id="privacidade" className="studio-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-[#f4b942]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-white">
                1. Política de Privacidade e Armazenamento Local (LGPD)
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#c6c3d8]">
              <p>
                Este website institucional foi desenvolvido com foco em privacidade por padrão
                (<em>Privacy by Design</em>) em alinhamento à Lei Geral de Proteção de Dados
                Pessoais (Lei nº 13.709/2018 — LGPD):
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-white">Controle de Idade (+18):</strong> ao confirmar que
                  possui 18 anos ou mais, o navegador registra apenas uma marcação técnica local
                  (<code className="font-mono text-xs text-[#fde19c]">balleinha_age_verified_v1</code>{' '}
                  e cookie funcional <code className="font-mono text-xs text-[#fde19c]">balleinha_age_ok</code>)
                  para evitar repetição da janela de verificação durante 30 dias.
                </li>
                <li>
                  <strong className="text-white">Ausência de Rastreamento Oculto:</strong> nenhum
                  pixel publicitário de terceiros ou coleta oculta de dados pessoais está ativo
                  nesta versão inicial.
                </li>
                <li>
                  <strong className="text-white">Contato via WhatsApp:</strong> ao clicar nos links
                  para o WhatsApp oficial ({brand.whatsappDisplay}), a conversa ocorre diretamente
                  na plataforma WhatsApp sob suas respectivas políticas de privacidade.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 2: Terms of Use */}
          <section id="termos" className="studio-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Scale className="h-5 w-5 text-[#f4b942]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-white">
                2. Termos de Uso e Propriedade do Catálogo
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#c6c3d8]">
              <p>
                O acesso a este portal é restrito a pessoas maiores de 18 anos. As imagens de
                embalagens exibidas são extraídas fielmente do {brand.catalogEdition} e materiais
                oficiais fornecidos pelo titular da marca.
              </p>
              <p>
                Eventuais divergências técnicas (como a conferência de teor alcoólico em{' '}
                <strong className="text-white">Espanhola de Vinho</strong> e a leitura parcial de
                rótulo em <strong className="text-white">Abacaxi</strong>) encontram-se sinalizadas
                nas respectivas fichas técnicas e dependem de validação comercial final.
              </p>
            </div>
          </section>

          {/* Section 3: Responsible Drinking & CONAR */}
          <section id="consumo-responsavel" className="studio-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-white">
                3. Consumo Responsável e Diretrizes Publicitárias (+18)
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#c6c3d8]">
              <p>
                A comunicação digital da {brand.displayName} adota critérios rígidos de
                responsabilidade social aplicáveis a bebidas alcoólicas no Brasil:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Comunicação direcionada exclusivamente ao público adulto (maiores de 18 anos).</li>
                <li>Nenhuma cena de ingestão, incentivo ao consumo excessivo ou associação à condução de veículos.</li>
                <li>
                  Preservação do logotipo original sem criação de novas animações infantis do
                  mascote ilustrado. O vídeo promocional original enviado pelo proprietário foi
                  mantido em revisão regulatória prévia.
                </li>
                <li>
                  Pontos específicos de revisão CONAR e Propriedade Intelectual (mascote ilustrado
                  e nomes de sabores selecionados) estão formalmente documentados para validação
                  jurídica anterior à veiculação em mídia paga.
                </li>
              </ul>
            </div>
          </section>
        </div>

        <ResponsibleNotice variant="banner" className="mt-10" />
      </div>
    </div>
  );
}
