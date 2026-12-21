import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/syne';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AgeGate } from '@/components/compliance/AgeGate';

export const viewport: Viewport = {
  themeColor: '#06060a',
  width: 'device-width',
  initialScale: 1,
};

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined) ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'BALLEINHA — Premium Liquid Studio | Catálogo Oficial 2027 (+18)',
    template: '%s | BALLEINHA Experience (+18)',
  },
  description:
    'Experiência digital institucional da marca BALLEINHA. Explore o Catálogo 2027 com 17 sabores originais em embalagens de 500 ml. Conteúdo destinado exclusivamente a maiores de 18 anos. Beba com moderação.',
  keywords: [
    'BALLEINHA',
    'bebida alcoólica mista',
    'catálogo BALLEINHA 2027',
    'balleinha_ourinhos',
    '500 ml',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'BALLEINHA Experience',
    title: 'BALLEINHA — Premium Liquid Studio | Catálogo Oficial 2027 (+18)',
    description:
      'Conheça os 17 sabores do Catálogo 2027 BALLEINHA em uma vitrine digital adulta de estúdio. Proibida a venda para menores de 18 anos.',
    images: [
      {
        url: '/media/studio/hero-desktop.webp',
        width: 1600,
        height: 900,
        alt: 'BALLEINHA Premium Liquid Studio',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#06060a] text-[#f8f7fa] antialiased selection:bg-[#f4b942] selection:text-[#06060a]">
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo principal
        </a>
        <AgeGate />
        <div className="relative flex min-h-dvh flex-col">
          <Header />
          <main id="conteudo-principal" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
