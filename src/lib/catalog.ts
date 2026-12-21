import { z } from 'zod';
import rawManifest from '@/data/catalog-manifest.json';

export const ProductPaletteSchema = z.object({
  primary: z.string().min(4),
  secondary: z.string().min(4),
  glow: z.string().min(4),
  bgTint: z.string().min(4),
});

export const ProductImagesSchema = z.object({
  original: z.string().startsWith('/media/'),
  originalAlt: z.string().startsWith('/media/').nullable(),
  cutout: z.string().startsWith('/media/'),
  studio: z.string().startsWith('/media/'),
  catalogPage: z.string().startsWith('/media/'),
});

export const ProductVideoSchema = z.object({
  status: z.enum(['held_for_regulatory_review', 'prompt_and_keyframe_ready', 'available']),
  keyframe: z.string().startsWith('/media/'),
  note: z.string().min(1),
});

export const ProductSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  variant: z.string().min(1),
  category: z.string().min(1),
  spiritBase: z.string().min(1),
  originPage: z.number().int().min(1).max(6),
  sourceFile: z.string().min(1),
  images: ProductImagesSchema,
  video: ProductVideoSchema,
  palette: ProductPaletteSchema,
  volumeMl: z.number().int().positive(),
  volumeConfirmed: z.boolean(),
  abvDisplay: z.string().min(1),
  abvConfirmed: z.boolean(),
  abvNote: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  servingNote: z.string().min(1),
  qualityStatus: z.enum([
    'high_fidelity',
    'needs_clean_packshot',
    'partially_occluded_in_catalog',
  ]),
  approvalStatus: z.enum([
    'approved',
    'pending_brand_and_legal_review',
    'needs_technical_confirmation',
  ]),
  featured: z.boolean(),
  featuredRank: z.number().int().nullable(),
  discrepancies: z.array(z.string()),
});

export const BrandInfoSchema = z.object({
  displayName: z.string().min(1),
  catalogEdition: z.string().min(1),
  spellingNote: z.string().min(1),
  whatsappDisplay: z.string().min(1),
  whatsappHref: z.string().url(),
  instagramHandle: z.string().min(1),
  instagramHref: z.string().url(),
  logoTransparent: z.string().startsWith('/media/'),
  logoOriginal: z.string().startsWith('/media/'),
});

export const CatalogManifestSchema = z.object({
  schemaVersion: z.string(),
  generatedAt: z.string(),
  brand: BrandInfoSchema,
  totalProducts: z.number().int().positive(),
  qualitySummary: z.object({
    highFidelity: z.number().int().nonnegative(),
    needsCleanPackshot: z.number().int().nonnegative(),
    partiallyOccluded: z.number().int().nonnegative(),
    needsTechnicalConfirmation: z.number().int().nonnegative(),
  }),
  products: z.array(ProductSchema).min(1),
});

export type Product = z.infer<typeof ProductSchema>;
export type BrandInfo = z.infer<typeof BrandInfoSchema>;
export type CatalogManifest = z.infer<typeof CatalogManifestSchema>;

const parsedManifest = CatalogManifestSchema.parse(rawManifest);

export function getCatalogManifest(): CatalogManifest {
  return parsedManifest;
}

export function getBrandInfo(): BrandInfo {
  return parsedManifest.brand;
}

export function getAllProducts(): Product[] {
  return parsedManifest.products;
}

export function getFeaturedProducts(): Product[] {
  return [...parsedManifest.products]
    .filter((p) => p.featured)
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
}

export function getProductBySlug(slug: string): Product | undefined {
  return parsedManifest.products.find((p) => p.slug === slug);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(parsedManifest.products.map((p) => p.category)));
}

export function getAllSpiritBases(): string[] {
  return Array.from(new Set(parsedManifest.products.map((p) => p.spiritBase)));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = parsedManifest.products.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  );
  const sameBase = parsedManifest.products.filter(
    (p) =>
      p.slug !== product.slug &&
      p.category !== product.category &&
      p.spiritBase === product.spiritBase
  );
  const rest = parsedManifest.products.filter(
    (p) =>
      p.slug !== product.slug &&
      p.category !== product.category &&
      p.spiritBase !== product.spiritBase
  );
  return [...sameCategory, ...sameBase, ...rest].slice(0, limit);
}

export function filterProducts(params: {
  query?: string;
  category?: string;
  spiritBase?: string;
}): Product[] {
  const q = (params.query ?? '').trim().toLowerCase();
  const cat = params.category && params.category !== 'Todos' ? params.category : null;
  const base = params.spiritBase && params.spiritBase !== 'Todas' ? params.spiritBase : null;

  return parsedManifest.products.filter((p) => {
    if (cat && p.category !== cat) return false;
    if (base && p.spiritBase !== base) return false;
    if (q) {
      const hay = `${p.name} ${p.variant} ${p.category} ${p.spiritBase} ${p.tagline}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function getQualityLabel(status: Product['qualityStatus']): {
  label: string;
  tone: 'emerald' | 'amber';
} {
  switch (status) {
    case 'high_fidelity':
      return { label: 'Embalagem original em alta fidelidade', tone: 'emerald' };
    case 'needs_clean_packshot':
      return { label: 'Catálogo original · foto isolada recomendada', tone: 'amber' };
    case 'partially_occluded_in_catalog':
      return { label: 'Catálogo original · sobreposição parcial preservada', tone: 'amber' };
  }
}
