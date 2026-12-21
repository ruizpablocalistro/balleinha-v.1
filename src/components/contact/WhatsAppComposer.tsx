'use client';

import { useState } from 'react';
import { MessageCircle, ArrowUpRight, AlertCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/utils';

const TOPICS = [
  'Pedido / Orçamento Comercial',
  'Cadastro de Revendedor / Adega',
  'Onde Encontrar na Minha Cidade',
  'Dúvida sobre Sabores do Catálogo 2027',
];

export function WhatsAppComposer({ whatsappDisplay }: { whatsappDisplay: string }) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Informe seu nome ou nome do estabelecimento para preparar a mensagem.');
      return;
    }
    setError('');
    const composed = [
      `Olá, BALLEINHA!`,
      `Assunto: ${topic}`,
      `Nome: ${name.trim()}`,
      city.trim() ? `Cidade/UF: ${city.trim()}` : null,
      message.trim() ? `Mensagem: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(composed);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="studio-glass-gold rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-2xl font-extrabold text-white">
          Enviar Mensagem pelo WhatsApp Oficial
        </h2>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-200">
          Destino Real: {whatsappDisplay}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[#b8b5c8]">
        Preencha os campos abaixo para abrir sua conversa já estruturada diretamente no WhatsApp
        oficial da BALLEINHA (sem envio simulado).
      </p>

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold text-[#e4e1f2]"
            >
              Nome ou Estabelecimento *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Seu nome ou nome da adega"
              className="mt-1.5 min-h-12 w-full rounded-2xl border border-white/14 bg-[#08080e] px-4 text-sm text-white placeholder:text-[#7f7b96] focus:border-[#f4b942] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-city"
              className="block text-xs font-semibold text-[#e4e1f2]"
            >
              Cidade / Estado (opcional)
            </label>
            <input
              id="contact-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ex.: Ourinhos - SP"
              className="mt-1.5 min-h-12 w-full rounded-2xl border border-white/14 bg-[#08080e] px-4 text-sm text-white placeholder:text-[#7f7b96] focus:border-[#f4b942] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-semibold text-[#e4e1f2]"
          >
            Assunto do Atendimento
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 min-h-12 w-full rounded-2xl border border-white/14 bg-[#08080e] px-4 text-sm text-white focus:border-[#f4b942] focus:outline-none"
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold text-[#e4e1f2]"
          >
            Detalhes ou Sabores de Interesse (opcional)
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Conte quais sabores ou quantidades você deseja consultar..."
            className="mt-1.5 w-full rounded-2xl border border-white/14 bg-[#08080e] p-4 text-sm text-white placeholder:text-[#7f7b96] focus:border-[#f4b942] focus:outline-none"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-[#e8257a]/40 bg-[#e8257a]/12 px-4 py-3 text-xs text-[#ffb3d4]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#f4b942] via-[#fbd06c] to-[#e49d22] px-6 py-3 text-sm font-bold text-[#06060a] transition hover:brightness-110 cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Abrir Conversa no WhatsApp Oficial</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
