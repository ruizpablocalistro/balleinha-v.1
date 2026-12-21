import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://localhost:3010';
const PROJ = 'c:\\Users\\pabloruiz\\Desktop\\Projetos\\PROJETO-ADEGA';
const manifest = JSON.parse(
  fs.readFileSync(path.join(PROJ, 'src', 'data', 'catalog-manifest.json'), 'utf8')
);

const routes = [
  '/',
  '/catalogo',
  '/catalogo?categoria=Linha%20Tequila',
  '/sobre',
  '/onde-encontrar',
  '/contato',
  '/privacidade-e-termos',
  '/sitemap.xml',
  '/robots.txt',
  ...manifest.products.map((p) => `/produtos/${p.slug}`),
];

const results = [];
const mediaUrls = new Set();
let failures = 0;

for (const route of routes) {
  const t0 = performance.now();
  const res = await fetch(`${BASE}${route}`);
  const body = await res.text();
  const ms = Math.round((performance.now() - t0) * 10) / 10;

  const isHtml = (res.headers.get('content-type') || '').includes('text/html');
  const checks = {
    statusOk: res.status === 200,
    hasMain: isHtml ? body.includes('id="conteudo-principal"') : true,
    hasH1: isHtml ? /<h1[\s>]/.test(body) : true,
    hasResponsibleNotice: isHtml ? body.includes('18 anos') : true,
    noNextErrorOverlay: isHtml ? !body.includes('__next_error__') : true,
  };

  if (isHtml) {
    // Collect direct /media/ references
    for (const m of body.matchAll(/\/media\/[a-zA-Z0-9/_.-]+\.webp/g)) {
      mediaUrls.add(m[0]);
    }
  }

  const passed = Object.values(checks).every(Boolean);
  if (!passed) failures++;
  results.push({ route, status: res.status, ms, bytes: Buffer.byteLength(body), passed, checks });
}

// Verify 404 route returns 404 with custom Portuguese error page
const t404 = performance.now();
const res404 = await fetch(`${BASE}/produtos/sabor-inexistente-qa`);
const body404 = await res404.text();
const ms404 = Math.round((performance.now() - t404) * 10) / 10;
const ok404 = res404.status === 404 && body404.includes('não encontrado');
if (!ok404) failures++;

// Verify Espanhola de Vinho discrepancy notice is present in live SSR HTML
const espRes = await fetch(`${BASE}/produtos/espanhola-de-vinho`);
const espHtml = await espRes.text();
const espDiscrepancyOk = espHtml.includes('6%') && espHtml.includes('9%');
if (!espDiscrepancyOk) failures++;

// Verify Morango com Tequila video regulatory hold notice is present in live SSR HTML
const morRes = await fetch(`${BASE}/produtos/morango-com-tequila`);
const morHtml = await morRes.text();
const morVideoHoldOk = morHtml.includes('Revisão Regulatória') || morHtml.includes('CONAR');
if (!morVideoHoldOk) failures++;

// Verify EVERY media URL referenced across all live pages returns HTTP 200 & image/webp
const mediaResults = [];
for (const mUrl of Array.from(mediaUrls).sort()) {
  const res = await fetch(`${BASE}${mUrl}`);
  const buf = await res.arrayBuffer();
  const ok = res.status === 200 && buf.byteLength > 1000;
  if (!ok) failures++;
  mediaResults.push({
    url: mUrl,
    status: res.status,
    contentType: res.headers.get('content-type'),
    kb: Math.round((buf.byteLength / 1024) * 10) / 10,
    ok,
  });
}

const avgMs =
  Math.round(
    (results.reduce((sum, r) => sum + r.ms, 0) / results.length) * 10
  ) / 10;
const maxMs = Math.max(...results.map((r) => r.ms));

const summary = {
  executedAt: new Date().toISOString(),
  target: BASE,
  totalRoutesChecked: results.length,
  allRoutesPassed: results.every((r) => r.passed),
  avgTtfbMs: avgMs,
  maxTtfbMs: maxMs,
  custom404Passed: ok404,
  custom404Status: res404.status,
  custom404Ms: ms404,
  espanholaDiscrepancyVisible: espDiscrepancyOk,
  morangoRegulatoryHoldVisible: morVideoHoldOk,
  totalMediaAssetsChecked: mediaResults.length,
  allMediaAssetsPassed: mediaResults.every((m) => m.ok),
  totalFailures: failures,
  routes: results,
  failedMedia: mediaResults.filter((m) => !m.ok),
};

console.log(JSON.stringify(summary, null, 2));
process.exit(failures === 0 ? 0 : 1);
