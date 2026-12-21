import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  getAllCategories,
  getAllProducts,
  getAllSpiritBases,
  getBrandInfo,
  getCatalogManifest,
  getFeaturedProducts,
  getProductBySlug,
  getRelatedProducts,
  filterProducts,
} from '@/lib/catalog';
import { VERIFIED_RETAILERS } from '@/data/retailers';
import { buildWhatsAppUrl } from '@/lib/utils';

const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

describe('BALLEINHA Catalog Manifest & Asset Integrity (Hydrogen QA)', () => {
  it('validates all 17 real catalog products with unique IDs and slugs', () => {
    const manifest = getCatalogManifest();
    const products = getAllProducts();

    expect(manifest.totalProducts).toBe(17);
    expect(products).toHaveLength(17);

    const ids = new Set(products.map((p) => p.id));
    const slugs = new Set(products.map((p) => p.slug));
    expect(ids.size).toBe(17);
    expect(slugs.size).toBe(17);
  });

  it('verifies every referenced public media file exists on disk with non-zero bytes', () => {
    const brand = getBrandInfo();
    const products = getAllProducts();

    const assetPaths = new Set<string>([
      brand.logoTransparent,
      brand.logoOriginal,
      '/media/studio/hero-desktop.webp',
      '/media/studio/hero-mobile.webp',
      '/media/studio/ice-studio.webp',
      '/media/studio/liquid-motion.webp',
      '/media/studio/editorial-golden.webp',
      '/media/studio/editorial-berry.webp',
    ]);

    for (const p of products) {
      assetPaths.add(p.images.original);
      assetPaths.add(p.images.cutout);
      assetPaths.add(p.images.studio);
      assetPaths.add(p.images.catalogPage);
      assetPaths.add(p.video.keyframe);
      if (p.images.originalAlt) {
        assetPaths.add(p.images.originalAlt);
      }
    }

    for (const relPath of assetPaths) {
      const absPath = path.join(PUBLIC_DIR, relPath.replace(/^\//, ''));
      expect(fs.existsSync(absPath), `Missing asset: ${relPath}`).toBe(true);
      const stat = fs.statSync(absPath);
      expect(stat.size, `Empty asset: ${relPath}`).toBeGreaterThan(1000);
    }
  });

  it('preserves strict technical & regulatory honesty on flagged products', () => {
    const espanhola = getProductBySlug('espanhola-de-vinho');
    expect(espanhola).toBeDefined();
    expect(espanhola?.abvConfirmed).toBe(false);
    expect(espanhola?.discrepancies.length).toBeGreaterThan(0);

    const abacaxi = getProductBySlug('abacaxi');
    expect(abacaxi).toBeDefined();
    expect(abacaxi?.abvConfirmed).toBe(false);
    expect(abacaxi?.qualityStatus).toBe('partially_occluded_in_catalog');

    const morangoTequila = getProductBySlug('morango-com-tequila');
    expect(morangoTequila?.video.status).toBe('held_for_regulatory_review');
  });

  it('enforces verified commercial channels and zero fictional retailers', () => {
    const brand = getBrandInfo();
    expect(brand.whatsappHref).toBe('https://wa.me/5514996893302');
    expect(brand.instagramHandle).toBe('@balleinha_ourinhos');
    expect(buildWhatsAppUrl('Teste')).toContain('https://wa.me/5514996893302?text=');
    expect(VERIFIED_RETAILERS).toHaveLength(0);
  });

  it('filters catalog accurately by category, spirit base, and search query', () => {
    const tequilaProducts = filterProducts({ spiritBase: 'Com Tequila' });
    expect(tequilaProducts.map((p) => p.slug).sort()).toEqual([
      'acai-com-tequila',
      'maracuja-com-tequila',
      'morango-com-tequila',
    ]);

    const vodkaProducts = filterProducts({ spiritBase: 'Com Vodka' });
    expect(vodkaProducts.map((p) => p.slug).sort()).toEqual([
      'maracuja-com-vodka',
      'morango-com-vodka',
    ]);

    const blueSearch = filterProducts({ query: 'blue ice' });
    expect(blueSearch).toHaveLength(1);
    expect(blueSearch[0]?.slug).toBe('blue-ice');

    expect(getAllCategories().length).toBeGreaterThanOrEqual(5);
    expect(getAllSpiritBases()).toContain('Com Tequila');
    expect(getFeaturedProducts().length).toBeGreaterThanOrEqual(5);

    const sample = getProductBySlug('morango-com-tequila')!;
    const related = getRelatedProducts(sample, 4);
    expect(related).toHaveLength(4);
    expect(related.every((r) => r.slug !== sample.slug)).toBe(true);
  });
});
