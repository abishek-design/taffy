import type { NavTopItem } from '../types/store';

export const ANNOUNCEMENTS: string[] = [
  'Buy 2 Get 40% Off',
  'Buy 2 Get 40% Off',
  'Buy 2 Get 40% Off',
  'Buy 2 Get 40% Off',
  'Buy 2 Get 40% Off',
  'Buy 2 Get 40% Off',
];

export const TOP_NAVIGATION: NavTopItem[] = [
  {
    id: 'new-arrival',
    label: 'NEW ARRIVAL',
    to: '/collections/new-arrivals-club',
    columns: [],
  },
  {
    id: 'shop-by-offers',
    label: 'SHOP BY OFFERS',
    to: '/collections/offers',
    columns: [
      {
        heading: 'Offers',
        links: [
          { label: 'KIDS', to: '/collections/offers' },
          { label: '40% OFF', to: '/collections/store-exclusives' },
        ],
      },
    ],
  },
  {
    id: 'shop-by-age',
    label: 'SHOP BY AGE',
    to: '/collections/all',
    columns: [
      {
        heading: 'Age Groups',
        links: [
          { label: '2-3 YEARS', to: '/collections/age-2-3' },
          { label: '3-4 YEARS', to: '/collections/age-3-4' },
          { label: '5-6 YEARS', to: '/collections/age-5-6' },
          { label: '7-8 YEARS', to: '/collections/age-7-8' },
          { label: '9-10 YEARS', to: '/collections/age-9-10' },
          { label: '11-12 YEARS', to: '/collections/age-11-12' },
        ],
      },
    ],
  },
  {
    id: 'girls',
    label: 'GIRLS',
    to: '/collections/girls',
    columns: [],
  },
  {
    id: 'boys',
    label: 'BOYS',
    to: '/collections/boys',
    columns: [],
  },
  {
    id: 'shop-by-category',
    label: 'SHOP BY CATEGORY',
    to: '/collections/all',
    columns: [
      {
        heading: 'Categories',
        links: [
          { label: 'SETS & SUITS', to: '/collections/co-ord-sets' },
          { label: 'DRESSES', to: '/collections/dresses' },
          { label: 'TOPS', to: '/collections/tops' },
          { label: 'WINTERWEAR', to: '/collections/outerwear' },
          { label: 'JUMPSUITS', to: '/collections/jumpsuits' },
          { label: 'BOTTOMS', to: '/collections/bottoms' },
          { label: 'NIGHTWEAR', to: '/collections/nightwear' },
        ],
      },
    ],
  },
  {
    id: 'shop-by-occasion',
    label: 'SHOP BY OCCASION',
    to: '/collections/stand-out',
    columns: [
      {
        heading: 'Occasions',
        links: [
          { label: 'STAND OUT', to: '/collections/stand-out' },
          { label: 'BIRTHDAY', to: '/collections/birthday' },
          { label: 'HOLIDAY', to: '/collections/holiday' },
          { label: 'PLAYDATE', to: '/collections/playdate' },
        ],
      },
    ],
  },
  {
    id: 'trends',
    label: 'TRENDS',
    to: '/collections/floral-fantasy',
    columns: [
      {
        heading: 'Trends',
        links: [
          { label: 'FLORAL FANTASY', to: '/collections/floral-fantasy' },
          { label: 'RESORT READY', to: '/collections/resort-ready' },
          { label: 'BOSS GIRL', to: '/collections/boss-girl' },
          { label: 'GIRLY POP', to: '/collections/girly-pop' },
          { label: 'SPARKLE N SHINE', to: '/collections/sparkle-and-shine' },
          { label: 'Y2K RETRO', to: '/collections/y2k-retro' },
          { label: 'ELEVATED ESSENTIALS', to: '/collections/elevated-essentials' },
          { label: 'ANIMAL PRINT', to: '/collections/animal-print' },
        ],
      },
    ],
  },
];

export interface CategoryTileItem {
  overlayTitle: string;
  caption: string;
  to: string;
  image: string;
  bgTone: string;
}

export const GIRLS_HOMEPAGE_TILES: CategoryTileItem[] = [
  {
    overlayTitle: 'CO-ORD SETS',
    caption: 'WHOLE LOOK',
    to: '/collections/co-ord-sets',
    image: '/src/assets/images/product_y2k_coord_set_1797228435736.jpg',
    bgTone: '#F7EFE6',
  },
  {
    overlayTitle: 'DRESSES',
    caption: 'DRESSES',
    to: '/collections/dresses',
    image: '/src/assets/images/product_rose_party_dress_1797228435131.jpg',
    bgTone: '#F6EBF0',
  },
  {
    overlayTitle: 'TOPS',
    caption: 'TOPS',
    to: '/collections/tops',
    image: '/src/assets/images/hero_main_character_1797228435089.jpg',
    bgTone: '#E8F2F8',
  },
  {
    overlayTitle: 'JUMPSUITS',
    caption: 'JUMPSUITS',
    to: '/collections/jumpsuits',
    image: '/src/assets/images/product_floral_jumpsuit_1797228437383.jpg',
    bgTone: '#EFEFEA',
  },
  {
    overlayTitle: 'PANTS',
    caption: 'BOTTOMS',
    to: '/collections/bottoms',
    image: '/src/assets/images/product_resort_linen_set_1797228437002.jpg',
    bgTone: '#EEF2EC',
  },
  {
    overlayTitle: 'JACKETS',
    caption: 'JACKETS',
    to: '/collections/outerwear',
    image: '/src/assets/images/product_boys_varsity_jacket_1797228435835.jpg',
    bgTone: '#F4EEF6',
  },
];

export const CATEGORY_STRIP_TILES: CategoryTileItem[] = [
  {
    overlayTitle: 'DRESSES',
    caption: 'DRESSES',
    to: '/collections/dresses',
    image: '/src/assets/images/product_rose_party_dress_1797228435131.jpg',
    bgTone: '#F6EBF0',
  },
  {
    overlayTitle: 'TOPS',
    caption: 'TOPS',
    to: '/collections/tops',
    image: '/src/assets/images/product_y2k_coord_set_1797228435736.jpg',
    bgTone: '#E8F2F8',
  },
  {
    overlayTitle: 'CO-ORD SETS',
    caption: 'WHOLE LOOK',
    to: '/collections/co-ord-sets',
    image: '/src/assets/images/product_resort_linen_set_1797228437002.jpg',
    bgTone: '#F7EFE6',
  },
  {
    overlayTitle: 'JUMPSUITS',
    caption: 'JUMPSUITS',
    to: '/collections/jumpsuits',
    image: '/src/assets/images/product_floral_jumpsuit_1797228437383.jpg',
    bgTone: '#EFEFEA',
  },
  {
    overlayTitle: 'PANTS',
    caption: 'BOTTOMS',
    to: '/collections/bottoms',
    image: '/src/assets/images/product_boys_varsity_jacket_1797228435835.jpg',
    bgTone: '#EEF2EC',
  },
  {
    overlayTitle: 'NIGHTWEAR',
    caption: 'NIGHTWEAR',
    to: '/collections/nightwear',
    image: '/src/assets/images/hero_main_character_1797228435089.jpg',
    bgTone: '#F4EEF6',
  },
];

export const BOYS_DISCOVERY_TILES: CategoryTileItem[] = [
  {
    overlayTitle: 'SHIRTS',
    caption: 'SHIRTS',
    to: '/collections/tops',
    image: '/src/assets/images/product_resort_linen_set_1797228437002.jpg',
    bgTone: '#F1F5F9',
  },
  {
    overlayTitle: 'TROUSERS',
    caption: 'TROUSERS',
    to: '/collections/bottoms',
    image: '/src/assets/images/product_y2k_coord_set_1797228435736.jpg',
    bgTone: '#EEF2F6',
  },
  {
    overlayTitle: 'JACKETS',
    caption: 'OUTER JACKET',
    to: '/collections/outerwear',
    image: '/src/assets/images/product_boys_varsity_jacket_1797228435835.jpg',
    bgTone: '#EFF6FF',
  },
  {
    overlayTitle: 'CO-ORD SETS',
    caption: 'CO-ORD SETS',
    to: '/collections/co-ord-sets',
    image: '/src/assets/images/hero_main_character_1797228435089.jpg',
    bgTone: '#F7EFE6',
  },
];

export const TREND_TILES = [
  {
    title: 'RESORT READY',
    overlayTop: 'RESORT',
    overlayBottom: 'Ready',
    to: '/collections/resort-ready',
    image: '/src/assets/images/product_resort_linen_set_1797228437002.jpg',
    accentColor: '#0284C7',
  },
  {
    title: 'Y2K RETRO',
    overlayTop: 'Y2K RETRO',
    overlayBottom: '',
    to: '/collections/y2k-retro',
    image: '/src/assets/images/product_y2k_coord_set_1797228435736.jpg',
    accentColor: '#E11D48',
  },
  {
    title: 'FLORAL FANTASY',
    overlayTop: 'Floral Vibes',
    overlayBottom: '',
    to: '/collections/floral-fantasy',
    image: '/src/assets/images/product_floral_jumpsuit_1797228437383.jpg',
    accentColor: '#9333EA',
  },
  {
    title: 'SPARKLE AND SHINE',
    overlayTop: 'SPARKLE & SHINE',
    overlayBottom: '',
    to: '/collections/sparkle-and-shine',
    image: '/src/assets/images/product_rose_party_dress_1797228435131.jpg',
    accentColor: '#111827',
  },
];

export const OCCASION_TILES = [
  {
    caption: 'STANDOUT',
    overlayText: 'PICNIC IN THE PARK',
    to: '/collections/stand-out',
    image: '/src/assets/images/hero_main_character_1797228435089.jpg',
    accent: '#2563EB',
  },
  {
    caption: 'BIRTHDAY LOOK',
    overlayText: 'Birthday Look',
    to: '/collections/birthday',
    image: '/src/assets/images/product_rose_party_dress_1797228435131.jpg',
    accent: '#E11D48',
  },
  {
    caption: 'HOLIDAY',
    overlayText: 'VACATION',
    to: '/collections/holiday',
    image: '/src/assets/images/product_resort_linen_set_1797228437002.jpg',
    accent: '#0284C7',
  },
  {
    caption: 'PLAYDATE',
    overlayText: 'GAME DAY',
    to: '/collections/playdate',
    image: '/src/assets/images/product_y2k_coord_set_1797228435736.jpg',
    accent: '#111827',
  },
];
