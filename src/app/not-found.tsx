import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#f4b942] uppercase">
        Erro 404
      </p>
      <h1 className="font-display mt-2 text-4xl font-extrabold text-white sm:text-5xl">
        Página ou sabor não encontrado
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#b8b5c8]">
        O endereço acessado não corresponde a uma rota ativa da experiência BALLEINHA. Explore o
        catálogo completo com os 17 sabores oficiais.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/catalogo"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f4b942] px-6 py-2.5 text-sm font-bold text-[#06060a]"
        >
          <span>Ir para o Catálogo</span>
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar ao Início</span>
        </Link>
      </div>
    </div>
  );
}
