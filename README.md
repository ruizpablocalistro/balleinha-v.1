# BALLEINHA EXPERIENCE — Premium Liquid Studio

Website institucional de alto padrão para a marca de bebidas alcoólicas mistas **BALLEINHA** (`CATÁLOGO 2027`), direcionado exclusivamente ao público adulto (+18).

> **Aviso Legal:** Venda e consumo proibidos para menores de 18 anos. Se beber, não dirija. Beba com moderação.

---

## Stack Técnica

- **Framework:** Next.js 16 (App Router + Turbopack) + React 19 + TypeScript (`strict`)
- **Estilização & Design System:** Tailwind CSS v4 + fontes auto-hospedadas (`Syne`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Animações:** GSAP (`ScrollTrigger`) para narrativa de rolagem + Motion (`motion/react`) para transições de interface
- **3D / Profundidade:** Three.js + React Three Fiber (cristais de gelo translúcidos IOR 1.31 e partículas líquidas com pausa fora da viewport e fallback automático) + composição 2.5D para garrafas reais
- **Processamento de Mídia (Hydrogen):** Node.js + `sharp` (extração nativa do PDF, conversão CMYK→sRGB da Página 5, recortes preservando 100% dos rótulos originais e composições sobre cenários Nano Banana)
- **Validação & Testes:** Zod + Vitest + sonda HTTP/SSR ao vivo

---

## Como Executar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. (Opcional) Reexecutar o pipeline Hydrogen de extração e composição WebP
npm run hydrogen:extract

# 3. Rodar em desenvolvimento
npm run dev

# 4. Build e servidor de produção
npm run build
npm run start
```

### Validação e Testes

```bash
# Checagem TypeScript estrita
npm run typecheck

# Testes automatizados de catálogo, ativos e conformidade (Vitest)
npm test

# Sonda HTTP/SSR/mídia ao vivo (com servidor ativo na porta 3010)
node scripts/qa-live-http.mjs
```

---

## Como Atualizar o Catálogo ou Adicionar Novos Sabores

A camada de dados é 100% separada da interface e validada por **Zod** (`src/lib/catalog.ts`):

1. Adicione as imagens otimizadas (`.webp`) em `public/media/products/<slug>/` (`cutout.webp`, `studio.webp`, `source.webp`).
2. Registre o novo item em `src/data/catalog-manifest.json` (e mantenha `data/catalog-manifest.json` sincronizado).
3. Execute `npm test` para validar o esquema Zod e confirmar que todos os arquivos de imagem existem em disco.
4. Para cadastrar pontos de venda reais verificados, edite `src/data/retailers.ts`.

---

## Publicação (Deploy)

O projeto está pronto para deploy em **Vercel**, **Cloudflare** ou servidor Node.js:

1. Defina a variável de ambiente `NEXT_PUBLIC_SITE_URL=https://seu-dominio-oficial.com.br` (usada em `metadataBase` e `sitemap.xml`).
2. Execute `npm run build` e publique via plataforma escolhida.
3. **Antes de publicar oficialmente:** conclua os itens de revisão comercial e jurídica documentados em `docs/reports/10-final-delivery-report.md`.

---

## Documentação e Relatórios do Projeto

- `docs/reports/01-audit-report.md` — Auditoria inicial do ambiente e ativos
- `docs/reports/02-brand-intelligence-manual.md` — Manual de identidade visual digital e matriz de riscos
- `docs/prompts/05-cinematic-video-engine.md` — 5 roteiros audiovisuais, prompts Veo e storyboards
- `docs/reports/09-qa-report.md` — Relatório de testes, performance e limitações
- `docs/reports/10-final-delivery-report.md` — Relatório final de entrega e pendências
- `docs/agents/agent-contracts.md` — Registro formal dos 15 agentes
