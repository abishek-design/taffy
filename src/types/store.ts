export type Gender = 'Girls' | 'Boys' | 'Unisex';

export type AgeGroup =
  | '2-3 Years'
  | '3-4 Years'
  | '5-6 Years'
  | '7-8 Years'
  | '9-10 Years'
  | '11-12 Years';

export type GarmentCategory =
  | 'Dresses'
  | 'Co-ord Sets'
  | 'Tops'
  | 'Winterwear'
  | 'Jumpsuits'
  | 'Bottoms'
  | 'Nightwear'
  | 'Shirts'
  | 'Trousers'
  | 'Outer Jackets';

export type TrendTheme =
  | 'Resort Ready'
  | 'Y2K Retro'
  | 'Floral Fantasy'
  | 'Sparkle and Shine';

export type OccasionTheme =
  | 'Stand Out'
  | 'Birthday'
  | 'Holiday'
  | 'Playdate';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'newest';

export type GarmentSilhouette =
  | 'dress'
  | 'coord'
  | 'jacket'
  | 'shirt-shorts'
  | 'jumpsuit'
  | 'top'
  | 'bottoms'
  | 'nightwear';

export interface ProductVisualPalette {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backdropColor: string;
  pattern: 'solid' | 'stripe' | 'floral' | 'varsity' | 'star' | 'check';
  silhouette: GarmentSilhouette;
}

export interface ProductMedia {
  id: string;
  type: 'photo' | 'illustration';
  src?: string;
  alt: string;
  label: string;
  palette?: ProductVisualPalette;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  title: string;
  price: number;
  compareAtPrice: number | null;
  discountLabel?: string;
  gender: Gender;
  ageGroups: AgeGroup[];
  category: GarmentCategory;
  occasion: OccasionTheme;
  trend: TrendTheme;
  inStock: boolean;
  isNewArrival: boolean;
  isOfferExclusive?: boolean;
  featuredRank: number;
  createdAt: string;
  images: ProductMedia[];
  description: string;
  material: string;
  care: string[];
  packContents: string;
  styleCode: string;
  rating: number;
  reviewCount: number;
}

export interface CollectionFilterPredicate {
  gender?: Gender;
  category?: GarmentCategory;
  categories?: GarmentCategory[];
  trend?: TrendTheme;
  occasion?: OccasionTheme;
  ageGroup?: AgeGroup;
  isNewArrival?: boolean;
  isOffer?: boolean;
  isStoreExclusive?: boolean;
}

export interface CollectionDefinition {
  slug: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  predicate: CollectionFilterPredicate;
}

export interface ReviewItem {
  id: string;
  productId: string;
  productSlug: string;
  productTitle: string;
  author: string;
  city: string;
  date: string;
  rating: number;
  title: string;
  comment: string;
  verifiedDemo: boolean;
  media: ProductMedia;
}

export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}

export interface MegaMenuColumn {
  heading: string;
  links: NavLinkItem[];
}

export interface NavTopItem {
  id: string;
  label: string;
  to: string;
  columns: MegaMenuColumn[];
  featuredCard?: {
    eyebrow: string;
    title: string;
    ctaLabel: string;
    to: string;
  };
}

export interface FilterState {
  inStockOnly: boolean;
  genders: Gender[];
  ageGroups: AgeGroup[];
  categories: GarmentCategory[];
  minPrice: number | null;
  maxPrice: number | null;
  searchQuery: string;
}

export interface CartItem {
  productId: string;
  selectedSize: AgeGroup;
  quantity: number;
}

export interface DemoUser {
  name: string;
  email: string;
}

export interface DemoOrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: 'COD' | 'UPI Demo';
  subtotal: number;
  promoDiscount: number;
  shippingFee: number;
  total: number;
  itemCount: number;
  placedAt: string;
}
