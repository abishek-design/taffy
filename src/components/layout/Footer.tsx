import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CommunityModal } from './CommunityModal';

interface PolicyTopic {
  title: string;
  body: string;
}

const POLICY_TOPICS: Record<string, PolicyTopic> = {
  'About Us': {
    title: 'About Taffykids',
    body: 'Taffykids is a playful, comfort-first children’s apparel brand by Hundredclothes Private Limited crafted for kids aged 2 to 12 years. This storefront replica demonstrates responsive browsing, collection filtering, and local demo bag interactions.',
  },
  'Terms And Conditions': {
    title: 'Terms & Conditions (Demo)',
    body: 'All product listings, MRP figures, and promotional bundles displayed in this React storefront are sample demonstration content. No real financial transactions or external account creations take place.',
  },
  'Return And Exchange Policy': {
    title: 'Return & Exchange Policy',
    body: 'Demo storefront standard: unworn garments with original tags qualify for 7-day size exchanges or hassle-free returns. Visit any product detail page to view full garment care and policy tabs.',
  },
  'Shipping Policy': {
    title: 'Shipping Policy',
    body: 'Orders over ₹1,499 qualify for complimentary express delivery across India in our demo bag calculator; orders below ₹1,499 include a flat ₹99 standard shipping charge.',
  },
  'Privacy Policy': {
    title: 'Privacy Policy',
    body: 'Your demo cart, wishlist, and simulated login stay strictly inside your browser’s localStorage and are never transmitted to external payment processors or tracking servers.',
  },
  FAQ: {
    title: 'Frequently Asked Questions',
    body: 'Use code TAFFY10 in the bag for an extra 10% demo discount, or mix any two outfits to unlock Buy 2 Get 40% Off automatically at checkout.',
  },
};

export function Footer() {
  const [communityOpen, setCommunityOpen] = useState(false);
  const [activeTopic, setActiveTopic] = useState<PolicyTopic | null>(null);

  return (
    <>
      <footer className="border-t border-neutral-200 bg-white text-neutral-700">
        {/* Clean 3-column storefront footer matching reference */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Contact Us */}
          <div className="md:col-span-5 space-y-2 text-xs leading-relaxed text-neutral-600">
            <h3 className="text-sm font-medium text-neutral-900 mb-3">Contact Us</h3>
            <p>Company name: dumbcompany prt ltd</p>
            <p>
              Plot No. 24, Green Park Industrial Estate, Sector 18, Andheri East, Mumbai - 400093
            </p>
            <p className="pt-2">Office Time: 10AM – 7PM</p>
            <p className="pt-2">Customer care: +91 8099090902(10AM – 7PM)</p>
            <p className="pt-2">
              <Link
                to="/orders"
                className="underline underline-offset-4 hover:text-black"
              >
                Return Or Exchange
              </Link>
            </p>
            <p className="pt-2">
              Email:{' '}
              <button
                type="button"
                onClick={() => setCommunityOpen(true)}
                className="underline underline-offset-4 hover:text-black cursor-pointer"
              >
                support@dumpcompany
              </button>
            </p>
          </div>

          {/* Column 2: About Us */}
          <div className="md:col-span-3 space-y-2.5 text-xs text-neutral-600">
            <h3 className="text-sm font-medium text-neutral-900 mb-3">About Us</h3>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTopic(POLICY_TOPICS['About Us'])}
                  className="hover:text-black cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <Link to="/collections/all" className="hover:text-black">
                  Sitemap
                </Link>
              </li>
              <li>
                <Link to="/collections/new-arrivals-club" className="hover:text-black">
                  Blogs
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCommunityOpen(true)}
                  className="inline-flex items-center gap-1.5 hover:text-black cursor-pointer"
                >
                  <span>Contact Us · Taffyland Club</span>
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Help */}
          <div className="md:col-span-4 space-y-2.5 text-xs text-neutral-600">
            <h3 className="text-sm font-medium text-neutral-900 mb-3">Help</h3>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTopic(POLICY_TOPICS['Terms And Conditions'])}
                  className="hover:text-black cursor-pointer"
                >
                  Terms And Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTopic(POLICY_TOPICS['Return And Exchange Policy'])}
                  className="hover:text-black cursor-pointer"
                >
                  Return And Exchange Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTopic(POLICY_TOPICS['Shipping Policy'])}
                  className="hover:text-black cursor-pointer"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTopic(POLICY_TOPICS['Privacy Policy'])}
                  className="hover:text-black cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTopic(POLICY_TOPICS.FAQ)}
                  className="hover:text-black cursor-pointer"
                >
                  FAQ
                </button>
              </li>
              <li>
                <Link to="/orders" className="hover:text-black">
                  Return
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-100">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-5 text-[11px] text-neutral-500">
            © 2026 taffykids. All rights reserved.
          </div>
        </div>
      </footer>

      <CommunityModal isOpen={communityOpen} onClose={() => setCommunityOpen(false)} />

      {activeTopic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeTopic.title}
        >
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setActiveTopic(null)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-md bg-white rounded-xl border border-neutral-200 shadow-2xl p-6 z-10">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="font-display text-lg font-semibold text-neutral-900">
                {activeTopic.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                aria-label="Close modal"
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed">{activeTopic.body}</p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                className="px-4 py-2 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
