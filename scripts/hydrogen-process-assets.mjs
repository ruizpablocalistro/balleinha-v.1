import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PROJ = 'c:\\Users\\pabloruiz\\Desktop\\Projetos\\PROJETO-ADEGA';
const ARTIFACTS = 'C:\\Users\\pabloruiz\\.gemini\\antigravity\\brain\\8a011840-7836-43ed-913c-eded6df9d1c6';

const ORIG_BRAND = path.join(PROJ, 'assets', 'originals', 'brand');
const ORIG_PRODUCTS = path.join(PROJ, 'assets', 'originals', 'products');
const PAGES_DIR = path.join(PROJ, 'assets', 'processed', 'pages');
const BOTTLES_DIR = path.join(PROJ, 'assets', 'processed', 'bottles');
const STUDIO_PROC_DIR = path.join(PROJ, 'assets', 'processed', 'studio');
const KEYFRAMES_DIR = path.join(PROJ, 'assets', 'processed', 'keyframes');

const PUB_MEDIA = path.join(PROJ, 'public', 'media');
const PUB_BRAND = path.join(PUB_MEDIA, 'brand');
const PUB_STUDIO = path.join(PUB_MEDIA, 'studio');
const PUB_CATALOG = path.join(PUB_MEDIA, 'catalog');
const PUB_PRODUCTS = path.join(PUB_MEDIA, 'products');

for (const d of [BOTTLES_DIR, STUDIO_PROC_DIR, KEYFRAMES_DIR, PUB_BRAND, PUB_STUDIO, PUB_CATALOG, PUB_PRODUCTS, path.join(PROJ, 'data'), path.join(PROJ, 'src', 'data')]) {
  fs.mkdirSync(d, { recursive: true });
}

// ============================================================================
// 1. FIX PDF PAGE 5 (/DeviceCMYK) -> TRUE sRGB AND EXPORT ALL 6 CATALOG PAGES
// ============================================================================
async function processCatalogPages() {
  console.log('1) Converting PDF Page 5 (CMYK -> sRGB) and exporting catalog pages...');
  const p5Raw = fs.readFileSync(path.join(PAGES_DIR, 'catalog_page_05_obj27.jpg'));
  const { data, info } = await sharp(p5Raw).pipelineColorspace('cmyk').toColorspace('cmyk').raw().toBuffer({ resolveWithObject: true });

  const rgb = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0, j = 0; i < data.length; i += 4, j += 3) {
    const kScale = data[i + 3] / 255;
    rgb[j] = Math.round(data[i] * kScale);
    rgb[j + 1] = Math.round(data[i + 1] * kScale);
    rgb[j + 2] = Math.round(data[i + 2] * kScale);
  }
  const p5TruePath = path.join(PAGES_DIR, 'catalog_page_05_true_srgb.png');
  await sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toFile(p5TruePath);

  const pageSources = [
    path.join(PAGES_DIR, 'catalog_page_01_obj15.jpg'),
    path.join(PAGES_DIR, 'catalog_page_02_obj18.jpg'),
    path.join(PAGES_DIR, 'catalog_page_03_obj21.jpg'),
    path.join(PAGES_DIR, 'catalog_page_04_obj24.jpg'),
    p5TruePath,
    path.join(PAGES_DIR, 'catalog_page_06_obj30.jpg'),
  ];

  for (let idx = 0; idx < pageSources.length; idx++) {
    const num = String(idx + 1).padStart(2, '0');
    await sharp(pageSources[idx])
      .toColorspace('srgb')
      .webp({ quality: 86 })
      .toFile(path.join(PUB_CATALOG, `page-${num}.webp`));
  }
  console.log('   Exported all 6 catalog pages to public/media/catalog/');
}

// ============================================================================
// 2. PROCESS ORIGINAL LOGO (FLOOD-FILL BACKGROUND REMOVAL, ZERO ALTERATION)
// ============================================================================
async function processLogo() {
  console.log('2) Processing original BALLEINHA logo (preserving original artwork intact)...');
  const logoSrc = path.join(ORIG_BRAND, 'logo_balleinha_original.jpg');

  // Preserve original framed logo
  await sharp(logoSrc).webp({ quality: 92 }).toFile(path.join(PUB_BRAND, 'logo-balleinha-original.webp'));

  // Flood-fill near-white background from the 4 corners only (never touches white eye highlights inside logo!)
  const { data, info } = await sharp(logoSrc).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const rgba = Buffer.from(data);
  const visited = new Uint8Array(w * h);
  const bgMask = new Uint8Array(w * h);

  // Sample corner background color
  const bgR = rgba[0], bgG = rgba[1], bgB = rgba[2];
  const colorDist = (idx) => {
    const o = idx * 4;
    const dr = rgba[o] - bgR;
    const dg = rgba[o + 1] - bgG;
    const db = rgba[o + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  const queue = [];
  const seeds = [0, w - 1, (h - 1) * w, h * w - 1];
  for (const s of seeds) {
    visited[s] = 1;
    queue.push(s);
  }

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    if (colorDist(curr) < 34) {
      bgMask[curr] = 1;
      const x = curr % w;
      const y = (curr - x) / w;
      const neighbors = [];
      if (x > 0) neighbors.push(curr - 1);
      if (x < w - 1) neighbors.push(curr + 1);
      if (y > 0) neighbors.push(curr - w);
      if (y < h - 1) neighbors.push(curr + w);
      for (const n of neighbors) {
        if (!visited[n]) {
          visited[n] = 1;
          queue.push(n);
        }
      }
    }
  }

  // Smoothly feather 1-2px transition along the exterior boundary of bgMask
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (bgMask[idx] === 1) {
        rgba[idx * 4 + 3] = 0;
      } else {
        // Check if adjacent to background & light colored (anti-aliased fringe)
        let adjBg = false;
        for (let dy = -1; dy <= 1 && !adjBg; dy++) {
          for (let dx = -1; dx <= 1 && !adjBg; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < w && ny >= 0 && ny < h && bgMask[ny * w + nx] === 1) {
              adjBg = true;
            }
          }
        }
        if (adjBg) {
          const dist = colorDist(idx);
          if (dist < 62) {
            rgba[idx * 4 + 3] = Math.round(((dist - 24) / 38) * 255);
            if (rgba[idx * 4 + 3] < 0) rgba[idx * 4 + 3] = 0;
          }
        }
      }
    }
  }

  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 10 })
    .extend({ top: 12, bottom: 12, left: 12, right: 12, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 95, alphaQuality: 100 })
    .toFile(path.join(PUB_BRAND, 'logo-balleinha.webp'));
  console.log('   Saved transparent original logo to public/media/brand/logo-balleinha.webp');
}

// ============================================================================
// 3. PROCESS NANO BANANA STUDIO BACKDROPS & VIDEO KEYFRAMES
// ============================================================================
const STUDIO_ASSETS = [
  {
    src: path.join(ARTIFACTS, 'hero_liquid_studio_desktop_1797851748494.jpg'),
    procOut: path.join(STUDIO_PROC_DIR, 'hero_liquid_studio_desktop.png'),
    pubOut: path.join(PUB_STUDIO, 'hero-desktop.webp'),
    width: 1600,
  },
  {
    src: path.join(ARTIFACTS, 'hero_liquid_studio_mobile_v2_1797851870974.jpg'),
    procOut: path.join(STUDIO_PROC_DIR, 'hero_liquid_studio_mobile.png'),
    pubOut: path.join(PUB_STUDIO, 'hero-mobile.webp'),
    width: 900,
  },
  {
    src: path.join(ARTIFACTS, 'ice_studio_stage_1797851755081.jpg'),
    procOut: path.join(STUDIO_PROC_DIR, 'ice_studio_stage.png'),
    pubOut: path.join(PUB_STUDIO, 'ice-studio.webp'),
    width: 1600,
  },
  {
    src: path.join(ARTIFACTS, 'liquid_motion_keyframe_1797851749134.jpg'),
    procOut: path.join(KEYFRAMES_DIR, 'liquid_motion_keyframe.png'),
    pubOut: path.join(PUB_STUDIO, 'liquid-motion.webp'),
    width: 1600,
  },
  {
    src: path.join(ARTIFACTS, 'editorial_golden_studio_1797851848960.jpg'),
    procOut: path.join(STUDIO_PROC_DIR, 'editorial_golden_studio.png'),
    pubOut: path.join(PUB_STUDIO, 'editorial-golden.webp'),
    width: 1600,
  },
  {
    src: path.join(ARTIFACTS, 'editorial_berry_studio_1797851845850.jpg'),
    procOut: path.join(STUDIO_PROC_DIR, 'editorial_berry_studio.png'),
    pubOut: path.join(PUB_STUDIO, 'editorial-berry.webp'),
    width: 1600,
  },
];

async function processStudioBackdrops() {
  console.log('3) Exporting Nano Banana studio backdrops & video keyframes...');
  for (const item of STUDIO_ASSETS) {
    await sharp(item.src).png().toFile(item.procOut);
    await sharp(item.src)
      .resize({ width: item.width, withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(item.pubOut);
  }
  console.log('   Exported all 6 Nano Banana studio assets.');
}

// ============================================================================
// 4. PRECISION BOTTLE SILHOUETTE MASK + STUDIO COMPOSITING FOR ALL 17 PRODUCTS
// ============================================================================
function buildBottleMaskSvg(w, h, opts = {}) {
  // Surgically calibrated 500 ml BALLEINHA bottle contour:
  // Rounded black cap -> slim tapered neck -> realistic concave-to-convex shoulder -> cylindrical body -> rounded petaloid base.
  const capW = (opts.capW ?? 0.475) * w;
  const capH = (opts.capH ?? 0.088) * h;
  const neckTopW = (opts.neckTopW ?? 0.39) * w;
  const neckBotW = (opts.neckBotW ?? 0.46) * w;
  const neckY = (opts.neckY ?? 0.21) * h;
  const shoulderY = (opts.shoulderY ?? 0.435) * h;
  const baseCurveY = (opts.baseCurveY ?? 0.93) * h;
  const cx = w / 2 + (opts.cxOffset ?? 0) * w;

  const capL = cx - capW / 2;
  const capR = cx + capW / 2;
  const neckTopL = cx - neckTopW / 2;
  const neckTopR = cx + neckTopW / 2;
  const neckBotL = cx - neckBotW / 2;
  const neckBotR = cx + neckBotW / 2;
  const bodyL = (opts.bodyInset ?? 0.028) * w;
  const bodyR = w - (opts.bodyInsetRight ?? opts.bodyInset ?? 0.028) * w;
  const topY = (opts.topInset ?? 0.01) * h;
  const botY = h - (opts.bottomInset ?? 0.012) * h;
  const capRCorner = Math.min(18, capW * 0.14);

  const d = [
    `M ${capL + capRCorner} ${topY}`,
    `L ${capR - capRCorner} ${topY}`,
    `Q ${capR} ${topY} ${capR} ${topY + capRCorner}`,
    `L ${capR} ${capH - 3}`,
    `Q ${capR} ${capH + 3} ${neckTopR + 4} ${capH + 5}`,
    `L ${neckTopR} ${capH + 10}`,
    // Slim tapered neck down to neckY
    `L ${neckBotR} ${neckY}`,
    // Concave-to-convex bottle shoulder curve (stays tucked in along upper shoulder, then smoothly rounds to full body)
    `C ${neckBotR + (bodyR - neckBotR) * 0.16} ${neckY + (shoulderY - neckY) * 0.42}, ${bodyR} ${shoulderY - (shoulderY - neckY) * 0.38}, ${bodyR} ${shoulderY}`,
    `L ${bodyR} ${baseCurveY}`,
    `Q ${bodyR} ${botY - 4} ${bodyR - w * 0.16} ${botY}`,
    `Q ${cx} ${botY + 2} ${bodyL + w * 0.16} ${botY}`,
    `Q ${bodyL} ${botY - 4} ${bodyL} ${baseCurveY}`,
    `L ${bodyL} ${shoulderY}`,
    `C ${bodyL} ${shoulderY - (shoulderY - neckY) * 0.38}, ${neckBotL - (neckBotL - bodyL) * 0.16} ${neckY + (shoulderY - neckY) * 0.42}, ${neckBotL} ${neckY}`,
    `L ${neckTopL} ${capH + 10}`,
    `L ${neckTopL - 4} ${capH + 5}`,
    `Q ${capL} ${capH + 3} ${capL} ${capH - 3}`,
    `L ${capL} ${topY + capRCorner}`,
    `Q ${capL} ${topY} ${capL + capRCorner} ${topY}`,
    `Z`,
  ].join(' ');

  return Buffer.from(
    `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="f" x="-2%" y="-2%" width="104%" height="104%">
          <feGaussianBlur stdDeviation="0.9"/>
        </filter>
      </defs>
      <path d="${d}" fill="white" filter="url(#f)"/>
    </svg>`
  );
}

const SRC = {
  p2: path.join(PAGES_DIR, 'catalog_page_02_obj18.jpg'),
  p3: path.join(PAGES_DIR, 'catalog_page_03_obj21.jpg'),
  p4: path.join(PAGES_DIR, 'catalog_page_04_obj24.jpg'),
  p5: path.join(PAGES_DIR, 'catalog_page_05_true_srgb.png'),
  p6: path.join(PAGES_DIR, 'catalog_page_06_obj30.jpg'),
  o7Belo: path.join(ORIG_PRODUCTS, 'original_7_belo.jpg'),
  oEspanhola: path.join(ORIG_PRODUCTS, 'original_espanhola_de_vinho.jpg'),
  oMaracujaDuo: path.join(ORIG_PRODUCTS, 'original_maracuja_vodka_tequila.jpg'),
  oMorango: path.join(ORIG_PRODUCTS, 'original_morango_tequila_drinks.jpg'),
  oNinho: path.join(ORIG_PRODUCTS, 'original_ninho.jpg'),
  oPina: path.join(ORIG_PRODUCTS, 'original_pina_colada.jpg'),
  oTropical: path.join(ORIG_PRODUCTS, 'original_tropical.jpg'),
  oUva: path.join(ORIG_PRODUCTS, 'original_uva.jpg'),
};

const STUDIO_BG = {
  berry: path.join(PUB_STUDIO, 'editorial-berry.webp'),
  golden: path.join(PUB_STUDIO, 'editorial-golden.webp'),
  ice: path.join(PUB_STUDIO, 'ice-studio.webp'),
  hero: path.join(PUB_STUDIO, 'hero-desktop.webp'),
};

// Complete verified inventory of ALL 17 REAL BALLEINHA PRODUCTS
const PRODUCTS = [
  {
    id: 'bal-01',
    slug: '7-belo',
    name: '7 Belo',
    variant: 'Clássico',
    category: 'Frutas Vermelhas & Cremosos',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 2,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 2 e arte individual original).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: true,
    featuredRank: 2,
    palette: { primary: '#E8257A', secondary: '#FF78B4', glow: 'rgba(232,37,122,0.42)', bgTint: '#2B091A' },
    studioBackdrop: 'berry',
    tagline: 'Perfil rosado cremoso de assinatura icônica no catálogo BALLEINHA.',
    description: 'Apresentação oficial de 500 ml com teor alcoólico de 9% vol. Servir bem gelado e agitar antes de beber, conforme instrução do rótulo original.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: ['Nome 7 Belo sinalizado para avaliação jurídica de propriedade intelectual e CONAR antes da publicação comercial.'],
    sourceFile: 'assets/originals/products/original_7_belo.jpg',
    crop: { src: 'o7Belo', left: 386, top: 244, width: 204, height: 634 },
    altCrop: { src: 'p2', left: 96, top: 148, width: 248, height: 692 },
    maskOpts: { capW: 0.50, capH: 0.09, neckTopW: 0.40, neckBotW: 0.46, neckY: 0.21, shoulderY: 0.43, bodyInset: 0.032 },
  },
  {
    id: 'bal-02',
    slug: 'maracuja-com-tequila',
    name: 'Maracujá com Tequila',
    variant: 'Com Tequila',
    category: 'Linha Tequila',
    spiritBase: 'Com Tequila',
    originPage: 2,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 2 e arte duo original).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: true,
    featuredRank: 3,
    palette: { primary: '#F5B731', secondary: '#FFE082', glow: 'rgba(245,183,49,0.42)', bgTint: '#291B04' },
    studioBackdrop: 'golden',
    tagline: 'Luminosidade dourada com intensidade cítrica na linha Com Tequila.',
    description: 'Bebida alcoólica mista de 500 ml e 9% vol. da coleção Com Tequila. Agite antes de beber e aprecie bem gelada.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: ['Variação visual de rótulo detectada: PDF pág. 2 exibe ilustração com sombrero; arte individual duo não exibe sombrero. Ambas preservadas sem alteração.'],
    sourceFile: 'assets/originals/products/original_maracuja_vodka_tequila.jpg',
    crop: { src: 'oMaracujaDuo', left: 336, top: 14, width: 284, height: 938 },
    altCrop: { src: 'p2', left: 544, top: 148, width: 246, height: 696 },
    maskOpts: { capW: 0.52, capH: 0.10, neckTopW: 0.42, neckBotW: 0.48, neckY: 0.23, shoulderY: 0.43, bodyInset: 0.03 },
  },
  {
    id: 'bal-03',
    slug: 'morango-com-tequila',
    name: 'Morango com Tequila',
    variant: 'Com Tequila',
    category: 'Linha Tequila',
    spiritBase: 'Com Tequila',
    originPage: 2,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 2 e arte promocional original).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: true,
    featuredRank: 1,
    palette: { primary: '#F42A78', secondary: '#FF85B3', glow: 'rgba(244,42,120,0.46)', bgTint: '#2E0719' },
    studioBackdrop: 'hero',
    tagline: 'Assinatura visual de destaque da coleção BALLEINHA em 500 ml.',
    description: 'Bebida alcoólica mista sabor Morango com Tequila, 500 ml e 9% vol. Embalagem frontal integralmente preservada a partir do catálogo oficial.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: ['Vídeo original MP4 deste sabor (WhatsApp_Video_2026-12-17) retido em revisão CONAR por conter animação do mascote baleia.'],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 2)',
    crop: { src: 'p2', left: 304, top: 396, width: 268, height: 772 },
    altCrop: { src: 'oMorango', left: 482, top: 184, width: 246, height: 722 },
    maskOpts: { capW: 0.49, capH: 0.088, neckTopW: 0.39, neckBotW: 0.46, neckY: 0.21, shoulderY: 0.43, bodyInset: 0.03 },
  },
  {
    id: 'bal-04',
    slug: 'uva',
    name: 'Uva',
    variant: 'Clássico',
    category: 'Frutas & Tropicais',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 3,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 3 e arte individual original).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: true,
    featuredRank: 5,
    palette: { primary: '#9D4EDD', secondary: '#D09BFF', glow: 'rgba(157,78,221,0.44)', bgTint: '#1B092E' },
    studioBackdrop: 'berry',
    tagline: 'Tonalidade violeta profunda em contraste com gelo e iluminação de estúdio.',
    description: 'Bebida alcoólica mista sabor Uva em embalagem de 500 ml e 9% vol. Servir bem gelada e agitar antes de beber.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: [],
    sourceFile: 'assets/originals/products/original_uva.jpg',
    crop: { src: 'oUva', left: 342, top: 102, width: 282, height: 894 },
    altCrop: { src: 'p3', left: 96, top: 148, width: 248, height: 692 },
    maskOpts: { capW: 0.55, capH: 0.10, neckTopW: 0.44, neckBotW: 0.50, neckY: 0.24, shoulderY: 0.43, bodyInset: 0.03 },
  },
  {
    id: 'bal-05',
    slug: 'tropical',
    name: 'Tropical',
    variant: 'Clássico',
    category: 'Frutas & Tropicais',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 3,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 3 e arte individual original).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: false,
    palette: { primary: '#F59E0B', secondary: '#FDE68A', glow: 'rgba(245,158,11,0.42)', bgTint: '#291904' },
    studioBackdrop: 'golden',
    tagline: 'Vibração solar e acabamento dourado no portfólio de frutas tropicais.',
    description: 'Bebida alcoólica mista sabor Tropical, 500 ml e 9% vol., extraída diretamente do material oficial da marca.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: [],
    sourceFile: 'assets/originals/products/original_tropical.jpg',
    crop: { src: 'oTropical', left: 336, top: 176, width: 236, height: 780 },
    altCrop: { src: 'p3', left: 544, top: 148, width: 246, height: 696 },
    maskOpts: { capW: 0.54, capH: 0.095, neckTopW: 0.43, neckBotW: 0.49, neckY: 0.24, shoulderY: 0.44, bodyInset: 0.03 },
  },
  {
    id: 'bal-06',
    slug: 'espanhola-de-vinho',
    name: 'Espanhola de Vinho',
    variant: 'Especial de Vinho',
    category: 'Especiais & Vinho',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 3,
    volumeMl: 500,
    abvDisplay: 'Em conferência (6% / 9% vol.)',
    abvConfirmed: false,
    abvNote: 'DIVERGÊNCIA REGISTRADA: Catálogo PDF pág. 3 informa 9% VOL; arte individual original informa 6% vol. Aguardando confirmação do proprietário.',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'needs_technical_confirmation',
    featured: true,
    featuredRank: 6,
    palette: { primary: '#C81D77', secondary: '#F472B6', glow: 'rgba(200,29,119,0.44)', bgTint: '#26081B' },
    studioBackdrop: 'berry',
    tagline: 'Releitura engarrafada de Espanhola de Vinho em acabamento rubi acetinado.',
    description: 'Bebida alcoólica mista de 500 ml presente na página 3 do catálogo oficial. Nota de transparência: há divergência de teor alcoólico entre o catálogo (9% vol.) e a arte avulsa (6% vol.), aguardando validação técnica final.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: ['Divergência técnica de teor alcoólico: PDF pág. 3 exibe 9% VOL enquanto original_espanhola_de_vinho.jpg exibe 6% vol.'],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 3)',
    crop: { src: 'p3', left: 304, top: 396, width: 268, height: 772 },
    altCrop: { src: 'oEspanhola', left: 354, top: 106, width: 246, height: 786 },
    maskOpts: { capW: 0.49, capH: 0.088, neckTopW: 0.39, neckBotW: 0.46, neckY: 0.21, shoulderY: 0.43, bodyInset: 0.03 },
  },
  {
    id: 'bal-07',
    slug: 'ninho',
    name: 'Ninho',
    variant: 'Cremoso',
    category: 'Frutas Vermelhas & Cremosos',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 4,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 4 e arte individual original).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: false,
    palette: { primary: '#E8C374', secondary: '#FFF3C4', glow: 'rgba(232,195,116,0.38)', bgTint: '#241C0B' },
    studioBackdrop: 'golden',
    tagline: 'Textura cremosa em tonalidade champanhe suave na coleção BALLEINHA.',
    description: 'Bebida alcoólica mista sabor Ninho em garrafa de 500 ml e 9% vol. Agite antes de beber e mantenha refrigerada.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: ['Nome Ninho sinalizado para avaliação de propriedade intelectual e CONAR antes da publicação comercial.'],
    sourceFile: 'assets/originals/products/original_ninho.jpg',
    crop: { src: 'oNinho', left: 48, top: 98, width: 274, height: 896 },
    altCrop: { src: 'p4', left: 96, top: 148, width: 248, height: 692 },
    maskOpts: { capW: 0.54, capH: 0.10, neckTopW: 0.43, neckBotW: 0.50, neckY: 0.24, shoulderY: 0.44, bodyInset: 0.03 },
  },
  {
    id: 'bal-08',
    slug: 'pina-colada',
    name: 'Piña Colada',
    variant: 'Coquetel Clássico',
    category: 'Frutas & Tropicais',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 4,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 4 e fotografia de estúdio individual).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: true,
    featuredRank: 4,
    palette: { primary: '#F3C65F', secondary: '#FEF0C7', glow: 'rgba(243,198,95,0.42)', bgTint: '#261D09' },
    studioBackdrop: 'golden',
    tagline: 'Clássico de coquetelaria tropical em apresentação pronta de 500 ml.',
    description: 'Bebida alcoólica mista sabor Piña Colada (500 ml · 9% vol.), com registro fotográfico de alta nitidez fornecido pelo proprietário.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: [],
    sourceFile: 'assets/originals/products/original_pina_colada.jpg',
    crop: { src: 'oPina', left: 352, top: 74, width: 288, height: 894 },
    altCrop: { src: 'p4', left: 544, top: 148, width: 246, height: 696 },
    maskOpts: { capW: 0.54, capH: 0.09, neckTopW: 0.44, neckBotW: 0.52, neckY: 0.22, shoulderY: 0.42, bodyInset: 0.032, baseCurveY: 0.91 },
  },
  {
    id: 'bal-09',
    slug: 'acai-com-tequila',
    name: 'Açaí com Tequila',
    variant: 'Com Tequila',
    category: 'Linha Tequila',
    spiritBase: 'Com Tequila',
    originPage: 4,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo frontal desobstruído (PDF pág. 4).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: false,
    palette: { primary: '#8B3DFF', secondary: '#C49BFF', glow: 'rgba(139,61,255,0.44)', bgTint: '#19092C' },
    studioBackdrop: 'berry',
    tagline: 'Contraste intenso entre açaí profundo e assinatura Com Tequila.',
    description: 'Bebida alcoólica mista sabor Açaí com Tequila, 500 ml e 9% vol., extraída em primeiro plano da página 4 do catálogo oficial.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: [],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 4)',
    crop: { src: 'p4', left: 304, top: 396, width: 268, height: 772 },
    maskOpts: { capW: 0.49, capH: 0.088, neckTopW: 0.39, neckBotW: 0.46, neckY: 0.21, shoulderY: 0.43, bodyInset: 0.03 },
  },
  {
    id: 'bal-10',
    slug: 'lactobacilos-loucos',
    name: 'Lactobacilos Loucos',
    variant: 'Especial Cremoso',
    category: 'Frutas Vermelhas & Cremosos',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 5,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 5, após conversão CMYK→sRGB).',
    qualityStatus: 'needs_clean_packshot',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: false,
    palette: { primary: '#F3C757', secondary: '#FFF0B3', glow: 'rgba(243,199,87,0.38)', bgTint: '#241B08' },
    studioBackdrop: 'golden',
    tagline: 'Sabor especial de assinatura cremosa no catálogo BALLEINHA 2027.',
    description: 'Bebida alcoólica mista de 500 ml e 9% vol. Extraída da página 5 do catálogo oficial; recomendada captura fotográfica individual futura para remoção da leve sobreposição inferior.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: [
      'Qualidade de imagem: base inferior direita levemente sobreposta pela garrafa frontal no PDF pág. 5 (classificado como needs_clean_packshot).',
      'Nome sinalizado para revisão regulatória CONAR.',
    ],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 5)',
    crop: { src: 'p5', left: 76, top: 152, width: 208, height: 574 },
    maskOpts: { capW: 0.47, capH: 0.088, neckTopW: 0.38, neckBotW: 0.46, neckY: 0.21, shoulderY: 0.43, bodyInset: 0.034 },
  },
  {
    id: 'bal-11',
    slug: 'marulinha',
    name: 'Marulinha',
    variant: 'Especial Cremoso',
    category: 'Especiais & Vinho',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 5,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 5, após conversão CMYK→sRGB).',
    qualityStatus: 'needs_clean_packshot',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: false,
    palette: { primary: '#D9823B', secondary: '#F7C28D', glow: 'rgba(217,130,59,0.42)', bgTint: '#261407' },
    studioBackdrop: 'golden',
    tagline: 'Tonalidade caramelo-âmbar inspirada em licores cremosos noturnos.',
    description: 'Bebida alcoólica mista sabor Marulinha, 500 ml e 9% vol. Extraída da página 5 do catálogo oficial; recomendada foto isolada de estúdio em atualização futura.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: ['Qualidade de imagem: borda esquerda inferior levemente sobreposta pela garrafa Blue Ice no PDF pág. 5 (classificado como needs_clean_packshot).'],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 5)',
    crop: { src: 'p5', left: 408, top: 152, width: 196, height: 572 },
    maskOpts: { capW: 0.47, capH: 0.088, neckTopW: 0.38, neckBotW: 0.46, neckY: 0.21, shoulderY: 0.43, bodyInset: 0.034 },
  },
  {
    id: 'bal-12',
    slug: 'coco',
    name: 'Coco',
    variant: 'Clássico Cremoso',
    category: 'Frutas Vermelhas & Cremosos',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 5,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo desobstruído (PDF pág. 5, após conversão CMYK→sRGB).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: false,
    palette: { primary: '#E5DFD3', secondary: '#FFFFFF', glow: 'rgba(229,223,211,0.34)', bgTint: '#1C1A17' },
    studioBackdrop: 'ice',
    tagline: 'Estética marfim acetinada com iluminação prateada e reflexos frios.',
    description: 'Bebida alcoólica mista sabor Coco, 500 ml e 9% vol., extraída em visão frontal integral da página 5 do catálogo oficial.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: [],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 5)',
    crop: { src: 'p5', left: 594, top: 186, width: 214, height: 634 },
    maskOpts: { capW: 0.48, capH: 0.088, neckTopW: 0.39, neckBotW: 0.46, neckY: 0.21, shoulderY: 0.43, bodyInset: 0.034 },
  },
  {
    id: 'bal-13',
    slug: 'blue-ice',
    name: 'Blue Ice',
    variant: 'Glacial',
    category: 'Glacial & Refrescantes',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 5,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo frontal desobstruído (PDF pág. 5, após conversão CMYK→sRGB).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: true,
    featuredRank: 7,
    palette: { primary: '#38BDF8', secondary: '#BAE6FD', glow: 'rgba(56,189,248,0.46)', bgTint: '#051B2E' },
    studioBackdrop: 'ice',
    tagline: 'Frescor glacial em azul safira com estética de gelo cristalino.',
    description: 'Bebida alcoólica mista Blue Ice em 500 ml e 9% vol., destaque frontal da página 5 do catálogo oficial.',
    servingNote: 'Agite antes de beber · Servir bem gelado',
    discrepancies: [],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 5)',
    crop: { src: 'p5', left: 240, top: 370, width: 240, height: 698 },
    maskOpts: { capW: 0.455, capH: 0.086, neckTopW: 0.37, neckBotW: 0.45, neckY: 0.22, shoulderY: 0.44, bodyInset: 0.035, cxOffset: -0.01 },
  },
  {
    id: 'bal-14',
    slug: 'morango-com-vodka',
    name: 'Morango com Vodka',
    variant: 'Com Vodka',
    category: 'Linha Vodka',
    spiritBase: 'Com Vodka',
    originPage: 6,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (PDF pág. 6; última letra de "ml" parcialmente coberta pela garrafa frontal).',
    qualityStatus: 'partially_occluded_in_catalog',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: false,
    palette: { primary: '#F43F80', secondary: '#FDA4AF', glow: 'rgba(244,63,128,0.42)', bgTint: '#2B0818' },
    studioBackdrop: 'berry',
    tagline: 'Versão Com Vodka do perfil de morango na linha BALLEINHA.',
    description: 'Bebida alcoólica mista Morango com Vodka (500 ml · 9% vol.). Preservada exatamente conforme a página 6 do catálogo sem reconstrução artificial da área sobreposta.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: ['Oclusão parcial no PDF pág. 6 pela tampa/ombro de Maracujá com Vodka. Classificado como partially_occluded_in_catalog (solicitar foto individual ao proprietário).'],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 6)',
    crop: { src: 'p6', left: 52, top: 146, width: 242, height: 642 },
    maskOpts: { capW: 0.47, capH: 0.088, neckTopW: 0.38, neckBotW: 0.45, neckY: 0.21, shoulderY: 0.43, bodyInset: 0.035 },
  },
  {
    id: 'bal-15',
    slug: 'maracuja-com-vodka',
    name: 'Maracujá com Vodka',
    variant: 'Com Vodka',
    category: 'Linha Vodka',
    spiritBase: 'Com Vodka',
    originPage: 6,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo (arte duo original e PDF pág. 6).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: false,
    palette: { primary: '#FACC15', secondary: '#FEF08A', glow: 'rgba(250,204,21,0.42)', bgTint: '#292104' },
    studioBackdrop: 'golden',
    tagline: 'Equilíbrio cítrico dourado na variação Com Vodka de 500 ml.',
    description: 'Bebida alcoólica mista sabor Maracujá com Vodka, 500 ml e 9% vol., extraída em alta definição da arte oficial duo da marca.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: ['Microtexto de arroba no PDF pág. 6 apresenta artefato de impressão (@RALLENHA_OURINHOS); utilizamos a foto duo oficial onde @BALLEINHA_OURINHOS está 100% legível.'],
    sourceFile: 'assets/originals/products/original_maracuja_vodka_tequila.jpg',
    crop: { src: 'oMaracujaDuo', left: 52, top: 14, width: 282, height: 938 },
    altCrop: { src: 'p6', left: 202, top: 422, width: 240, height: 682 },
    maskOpts: { capW: 0.52, capH: 0.10, neckTopW: 0.42, neckBotW: 0.48, neckY: 0.23, shoulderY: 0.43, bodyInset: 0.03 },
  },
  {
    id: 'bal-16',
    slug: 'abacaxi',
    name: 'Abacaxi',
    variant: 'Clássico',
    category: 'Frutas & Tropicais',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 6,
    volumeMl: 500,
    abvDisplay: 'Em conferência (rótulo ocluso)',
    abvConfirmed: false,
    abvNote: 'Dígito do teor alcoólico parcialmente encoberto no PDF pág. 6 pela garrafa Chocotela (visível "% vol. 500 ml"). Aguardando foto individual sem oclusão.',
    qualityStatus: 'partially_occluded_in_catalog',
    approvalStatus: 'needs_technical_confirmation',
    featured: false,
    palette: { primary: '#EAB308', secondary: '#FDE047', glow: 'rgba(234,179,8,0.42)', bgTint: '#261D04' },
    studioBackdrop: 'golden',
    tagline: 'Perfil tropical dourado de Abacaxi na linha de 500 ml.',
    description: 'Bebida alcoólica mista sabor Abacaxi (500 ml) presente na página 6 do catálogo. Mantida fiel ao arquivo original sem reconstrução artificial da área parcialmente encoberta.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: [
      'Oclusão parcial esquerda do rótulo no PDF pág. 6 pelo gargalo de Chocotela (cobrindo parcialmente "B" de BALLEINHA, "A" de ABACAXI e o dígito antes de "% vol.").',
      'Teor alcoólico marcado como "Em conferência" em respeito à Regra 04 e Seção 06 (não assumir automaticamente 9% sem leitura integral do rótulo).',
    ],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 6)',
    crop: { src: 'p6', left: 572, top: 144, width: 236, height: 642 },
    maskOpts: { capW: 0.47, capH: 0.088, neckTopW: 0.38, neckBotW: 0.45, neckY: 0.21, shoulderY: 0.43, bodyInset: 0.035 },
  },
  {
    id: 'bal-17',
    slug: 'chocotela',
    name: 'Chocotela',
    variant: 'Especial Cremoso',
    category: 'Especiais & Vinho',
    spiritBase: 'Bebida Alcoólica Mista',
    originPage: 6,
    volumeMl: 500,
    abvDisplay: '9% vol.',
    abvConfirmed: true,
    abvNote: 'Confirmado em rótulo frontal desobstruído (PDF pág. 6).',
    qualityStatus: 'high_fidelity',
    approvalStatus: 'pending_brand_and_legal_review',
    featured: false,
    palette: { primary: '#B4693A', secondary: '#E5B28A', glow: 'rgba(180,105,58,0.42)', bgTint: '#211108' },
    studioBackdrop: 'golden',
    tagline: 'Tonalidade cacau-avelã encorpada em contraste com obsidiana e luz âmbar.',
    description: 'Bebida alcoólica mista sabor Chocotela em embalagem de 500 ml e 9% vol., extraída integralmente em primeiro plano da página 6 do catálogo oficial.',
    servingNote: 'Agite antes de beber · Servir gelado',
    discrepancies: ['Nome Chocotela sinalizado para revisão jurídica de marca e CONAR antes da publicação comercial.'],
    sourceFile: 'assets/originals/catalog/CATALOGO_02_compresso.pdf (Página 6)',
    crop: { src: 'p6', left: 444, top: 422, width: 232, height: 682 },
    maskOpts: { capW: 0.46, capH: 0.086, neckTopW: 0.37, neckBotW: 0.44, neckY: 0.22, shoulderY: 0.45, bodyInset: 0.036, cxOffset: -0.015 },
  },
];

async function processAllProducts() {
  console.log('4) Extracting all 17 real bottles and compositing Nano Banana studio portraits...');
  const manifest = [];

  for (const p of PRODUCTS) {
    const outDir = path.join(PUB_PRODUCTS, p.slug);
    fs.mkdirSync(outDir, { recursive: true });

    const srcPath = SRC[p.crop.src];
    const meta = await sharp(srcPath).metadata();
    // Clamp crop bounds safely
    const left = Math.max(0, Math.min(p.crop.left, meta.width - 10));
    const top = Math.max(0, Math.min(p.crop.top, meta.height - 10));
    const width = Math.min(p.crop.width, meta.width - left);
    const height = Math.min(p.crop.height, meta.height - top);

    // 4A. Save raw unmasked original crop (for gallery transparency)
    const sourceCropBuf = await sharp(srcPath)
      .toColorspace('srgb')
      .extract({ left, top, width, height })
      .toBuffer();

    await sharp(sourceCropBuf)
      .resize({ height: 960, withoutEnlargement: false })
      .webp({ quality: 88 })
      .toFile(path.join(outDir, 'source.webp'));

    // Also save alternate catalog/creative view when present
    let altSourceWebPath = null;
    if (p.altCrop) {
      const altSrcPath = SRC[p.altCrop.src];
      const altMeta = await sharp(altSrcPath).metadata();
      const aLeft = Math.max(0, Math.min(p.altCrop.left, altMeta.width - 10));
      const aTop = Math.max(0, Math.min(p.altCrop.top, altMeta.height - 10));
      const aWidth = Math.min(p.altCrop.width, altMeta.width - aLeft);
      const aHeight = Math.min(p.altCrop.height, altMeta.height - aTop);
      await sharp(altSrcPath)
        .toColorspace('srgb')
        .extract({ left: aLeft, top: aTop, width: aWidth, height: aHeight })
        .resize({ height: 960, withoutEnlargement: false })
        .webp({ quality: 88 })
        .toFile(path.join(outDir, 'source-alt.webp'));
      altSourceWebPath = `/media/products/${p.slug}/source-alt.webp`;
    }

    // 4B. Create precision transparent bottle cutout (100% original untouched bottle pixels!)
    const maskSvg = buildBottleMaskSvg(width, height, p.maskOpts);
    const cutoutBuf = await sharp(sourceCropBuf)
      .ensureAlpha()
      .composite([{ input: maskSvg, blend: 'dest-in' }])
      .png()
      .toBuffer();

    // Save processed cutout PNG archive & web-optimized transparent WebP
    await sharp(cutoutBuf).png().toFile(path.join(BOTTLES_DIR, `${p.slug}_cutout.png`));
    await sharp(cutoutBuf)
      .resize({ height: 960, withoutEnlargement: false })
      .webp({ quality: 92, alphaQuality: 100 })
      .toFile(path.join(outDir, 'cutout.webp'));

    // 4C. Composite REAL bottle over Nano Banana luxury studio backdrop (3:4 720x960 studio card)
    const cardW = 720;
    const cardH = 960;
    const bottleH = 740;
    const resizedBottle = await sharp(cutoutBuf)
      .resize({ height: bottleH, fit: 'inside' })
      .png()
      .toBuffer({ resolveWithObject: true });

    const bW = resizedBottle.info.width;
    const bH = resizedBottle.info.height;
    const bLeft = Math.round((cardW - bW) / 2);
    const bTop = Math.round((cardH - bH) / 2) + 8;

    // Subtle atmospheric radial rim glow behind the bottle + contact shadow + luxury dark vignette
    const studioOverlaySvg = Buffer.from(
      `<svg width="${cardW}" height="${cardH}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="rimGlow" cx="50%" cy="52%" r="48%">
            <stop offset="0%" stop-color="${p.palette.primary}" stop-opacity="0.48"/>
            <stop offset="55%" stop-color="${p.palette.primary}" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#050508" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="vignette" cx="50%" cy="48%" r="72%">
            <stop offset="40%" stop-color="#06060A" stop-opacity="0.06"/>
            <stop offset="100%" stop-color="#06060A" stop-opacity="0.78"/>
          </radialGradient>
          <radialGradient id="shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#000000" stop-opacity="0.88"/>
            <stop offset="65%" stop-color="#000000" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${cardW}" height="${cardH}" fill="url(#vignette)"/>
        <rect width="${cardW}" height="${cardH}" fill="url(#rimGlow)"/>
        <ellipse cx="${cardW / 2}" cy="${bTop + bH - 8}" rx="${Math.round(bW * 0.62)}" ry="24" fill="url(#shadow)"/>
      </svg>`
    );

    // Subtle soft bottom reflection of the bottle base on the wet marble surface
    const reflectionSliceH = Math.min(110, Math.round(bH * 0.16));
    const reflBuf = await sharp(resizedBottle.data)
      .extract({ left: 0, top: bH - reflectionSliceH, width: bW, height: reflectionSliceH })
      .flip()
      .blur(3)
      .composite([
        {
          input: Buffer.from(
            `<svg width="${bW}" height="${reflectionSliceH}" xmlns="http://www.w3.org/2000/svg">
              <defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="white" stop-opacity="0.32"/>
                <stop offset="100%" stop-color="white" stop-opacity="0"/>
              </linearGradient></defs>
              <rect width="${bW}" height="${reflectionSliceH}" fill="url(#fade)"/>
            </svg>`
          ),
          blend: 'dest-in',
        },
      ])
      .png()
      .toBuffer();

    const bgPath = STUDIO_BG[p.studioBackdrop] || STUDIO_BG.hero;
    const studioOutPath = path.join(outDir, 'studio.webp');

    await sharp(bgPath)
      .resize(cardW, cardH, { fit: 'cover', position: 'center' })
      .composite([
        { input: studioOverlaySvg, top: 0, left: 0 },
        { input: reflBuf, top: Math.min(cardH - reflectionSliceH, bTop + bH - 10), left: bLeft },
        { input: resizedBottle.data, top: bTop, left: bLeft },
      ])
      .webp({ quality: 88 })
      .toFile(studioOutPath);

    manifest.push({
      id: p.id,
      slug: p.slug,
      name: p.name,
      variant: p.variant,
      category: p.category,
      spiritBase: p.spiritBase,
      originPage: p.originPage,
      sourceFile: p.sourceFile,
      images: {
        original: `/media/products/${p.slug}/source.webp`,
        originalAlt: altSourceWebPath,
        cutout: `/media/products/${p.slug}/cutout.webp`,
        studio: `/media/products/${p.slug}/studio.webp`,
        catalogPage: `/media/catalog/page-${String(p.originPage).padStart(2, '0')}.webp`,
      },
      video: {
        status: p.slug === 'morango-com-tequila' ? 'held_for_regulatory_review' : 'prompt_and_keyframe_ready',
        keyframe: p.studioBackdrop === 'ice' ? '/media/studio/ice-studio.webp' : p.studioBackdrop === 'golden' ? '/media/studio/editorial-golden.webp' : '/media/studio/editorial-berry.webp',
        note: p.slug === 'morango-com-tequila'
          ? 'Vídeo original fornecido preservado em assets/originals/videos/ e retido até revisão CONAR (mascote animado).'
          : 'Roteiro, especificações de câmera e prompt Veo documentados em docs/prompts/05-cinematic-video-engine.md.',
      },
      palette: p.palette,
      volumeMl: p.volumeMl,
      volumeConfirmed: true,
      abvDisplay: p.abvDisplay,
      abvConfirmed: p.abvConfirmed,
      abvNote: p.abvNote,
      tagline: p.tagline,
      description: p.description,
      servingNote: p.servingNote,
      qualityStatus: p.qualityStatus,
      approvalStatus: p.approvalStatus,
      featured: Boolean(p.featured),
      featuredRank: p.featuredRank ?? null,
      discrepancies: p.discrepancies,
    });

    console.log(`   [${p.id}] ${p.name} -> cutout + studio + source OK (${p.qualityStatus})`);
  }

  const manifestDoc = {
    schemaVersion: '1.0.0',
    generatedAt: new Date().toISOString(),
    brand: {
      displayName: 'BALLEINHA',
      catalogEdition: 'CATÁLOGO 2027',
      spellingNote: 'Logotipo e catálogo enviados utilizam BALLEINHA (dois L). Divergência histórica BALEINHA vs BALLEINHA registrada para confirmação do proprietário.',
      whatsappDisplay: '(14) 99689-3302',
      whatsappHref: 'https://wa.me/5514996893302',
      instagramHandle: '@balleinha_ourinhos',
      instagramHref: 'https://www.instagram.com/balleinha_ourinhos/',
      logoTransparent: '/media/brand/logo-balleinha.webp',
      logoOriginal: '/media/brand/logo-balleinha-original.webp',
    },
    totalProducts: manifest.length,
    qualitySummary: {
      highFidelity: manifest.filter((m) => m.qualityStatus === 'high_fidelity').length,
      needsCleanPackshot: manifest.filter((m) => m.qualityStatus === 'needs_clean_packshot').length,
      partiallyOccluded: manifest.filter((m) => m.qualityStatus === 'partially_occluded_in_catalog').length,
      needsTechnicalConfirmation: manifest.filter((m) => m.approvalStatus === 'needs_technical_confirmation').length,
    },
    products: manifest,
  };

  fs.writeFileSync(path.join(PROJ, 'data', 'catalog-manifest.json'), JSON.stringify(manifestDoc, null, 2), 'utf8');
  fs.writeFileSync(path.join(PROJ, 'src', 'data', 'catalog-manifest.json'), JSON.stringify(manifestDoc, null, 2), 'utf8');
  console.log(`\nManifest written with ${manifest.length} verified products.`);
}

await processCatalogPages();
await processLogo();
await processStudioBackdrops();
await processAllProducts();
console.log('\nHYDROGEN + NANO BANANA PIPELINE COMPLETE.');
