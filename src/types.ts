export type Language = 'en' | 'ru';

export type LightingTheme = 'day' | 'evening';

export type KelvinTemp = 2700 | 3000 | 4000;

export type CategorySlug =
  | 'table-lamps'
  | 'floor-lamps'
  | 'pendant-lights'
  | 'wall-sconces';

export type MaterialType = 'Brass' | 'Ceramic' | 'Opal Glass' | 'Oak';

export interface LocalizedText {
  en: string;
  ru: string;
}

export interface ProductFinish {
  id: string;
  name: LocalizedText;
  swatchHex: string;
  sku: string;
}

export interface ProductImage {
  src: string;
  alt: LocalizedText;
  kind: 'studio' | 'interior' | 'evening' | 'dimensions';
  /** Percentage coordinates (0–100) where the Evening radial glow emanates */
  glowOrigin: {
    x: number;
    y: number;
    radius?: number;
  };
}

export interface Product {
  id: string;
  slug: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  category: CategorySlug;
  materials: MaterialType[];
  priceEur: number;
  featuredRank: number;
  isNew?: boolean;
  /** Primary card image shown in catalog */
  cardImage: string;
  cardImageKind: 'studio' | 'interior';
  /** Optional evening image that crossfades in on the first gallery frame */
  eveningImage?: string;
  images: ProductImage[];
  finishes: ProductFinish[];
  specs: {
    dimensions: LocalizedText;
    materialsAndCare: LocalizedText;
    shipping: LocalizedText;
    lightSource: LocalizedText;
    weight: string;
  };
}

export interface CartItem {
  productId: string;
  finishId: string;
  quantity: number;
}
