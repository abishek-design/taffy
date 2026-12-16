import type { Product } from '../types/store';

export interface ProductSeoMetadata {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalPath: string;
  canonicalUrl: string;
  jsonLd: Record<string, unknown>;
}

const DEFAULT_TITLE = "Taffykids — Playful Children's Fashion & Main Character Fits";
const DEFAULT_DESCRIPTION =
  'Shop comfortable, expressive girls and boys outfits aged 2–12 years. Discover New Arrivals Club, Buy 2 Get 40% Off exclusives, Y2K Retro, and Resort Ready fits.';

export function buildProductSeo(
  product: Product,
  origin = 'https://thetaffy.in'
): ProductSeoMetadata {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const canonicalPath = `/products/${product.slug}`;
  const canonicalUrl = `${cleanOrigin}${canonicalPath}`;
  const metaTitle = `${product.title} – ${product.gender} ${product.category} | taffykids`;

  const rawDesc = `${product.description} Styled for ${product.occasion} (${product.ageGroups[0]} to ${product.ageGroups[product.ageGroups.length - 1]}). Buy 2 Get 40% Off at taffykids.`;
  const metaDescription =
    rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trimEnd()}...` : rawDesc;

  const keywords = [
    product.title,
    `${product.gender} ${product.category}`,
    product.trend,
    product.occasion,
    product.styleCode,
    'taffykids',
  ];

  const firstPhoto = product.images.find((img) => img.type === 'photo' && img.src)?.src;

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    sku: product.styleCode,
    category: product.category,
    description: metaDescription,
    url: canonicalUrl,
    ...(firstPhoto ? { image: [`${cleanOrigin}${firstPhoto}`] } : {}),
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: String(product.price),
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url: canonicalUrl,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(product.rating),
      reviewCount: String(product.reviewCount),
    },
  };

  return {
    metaTitle,
    metaDescription,
    keywords,
    canonicalPath,
    canonicalUrl,
    jsonLd,
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyDocumentSeo(options: {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  jsonLd?: Record<string, unknown> | null;
}) {
  if (typeof document === 'undefined') return;

  const title = options.title ?? DEFAULT_TITLE;
  const description = options.description ?? DEFAULT_DESCRIPTION;

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);

  if (options.keywords && options.keywords.length > 0) {
    setMetaTag('name', 'keywords', options.keywords.join(', '));
  }

  if (options.canonicalUrl) {
    setMetaTag('property', 'og:url', options.canonicalUrl);
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', options.canonicalUrl);
  }

  const existingScript = document.getElementById('taffykids-seo-jsonld');
  if (options.jsonLd) {
    const script = existingScript ?? document.createElement('script');
    script.id = 'taffykids-seo-jsonld';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(options.jsonLd);
    if (!existingScript) {
      document.head.appendChild(script);
    }
  } else if (existingScript) {
    existingScript.remove();
  }
}
