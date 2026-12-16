import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { CommunityModal } from '../layout/CommunityModal';

function DemoCommunityQrSvg() {
  return (
    <div className="relative bg-white p-3 rounded-lg shadow-lg w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-neutral-900"
        role="img"
        aria-label="Taffyland WhatsApp Community QR"
      >
        <rect x="6" y="6" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="13" y="13" width="10" height="10" fill="currentColor" />
        <rect x="70" y="6" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="77" y="13" width="10" height="10" fill="currentColor" />
        <rect x="6" y="70" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="13" y="77" width="10" height="10" fill="currentColor" />

        <path
          d="M36 8h6v6h-6zm12 0h6v12h-6zm12 6h6v6h-6zM36 20h6v6h-6zm20 4h6v6h-6zM8 38h10v6H8zm16 0h6v10h-6zm10 4h8v6h-8zm26-4h6v6h-6zm12 0h16v6H72zm-4 10h6v10h-6zm12 4h10v6H80zM8 54h6v10H8zm14 4h10v6H22zm48 12h8v6h-8zm14 0h10v8H84zm-44 8h6v14h-6zm12 2h10v6H52zm14 4h6v10h-6zm12 4h12v6H78z"
          fill="currentColor"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow">
          <MessageCircle className="w-5 h-5 fill-white" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

export function TaffylandBanner() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="w-full bg-white border-t border-neutral-100" aria-label="Taffyland WhatsApp Community">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left editorial photo + QR invite */}
          <div className="relative min-h-[380px] sm:min-h-[460px] overflow-hidden bg-neutral-900">
            <img
              src="/src/assets/images/product_y2k_coord_set_1797228435736.jpg"
              alt="Join the Taffyland WhatsApp parents community"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top opacity-70"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/35"
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-8 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
                JOIN OUR WHATSAPP COMMUNITY
              </p>
              <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-wide uppercase">
                TAFFYLAND
              </h3>
              <p className="mt-2 max-w-sm text-xs sm:text-sm text-white/90 leading-relaxed">
                Where parents get exclusive offers and giveaways, fashion updates, and styling tips!
              </p>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="mt-6 cursor-pointer transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-white rounded-lg"
                aria-label="Join Taffyland WhatsApp community"
              >
                <DemoCommunityQrSvg />
              </button>
            </div>
          </div>

          {/* Right crisp white copy block */}
          <div className="bg-white flex items-center justify-center px-6 sm:px-14 lg:px-20 py-12 sm:py-16">
            <div className="max-w-md w-full">
              <h2 className="font-display text-3xl sm:text-[2.25rem] font-normal tracking-tight text-neutral-900">
                TAFFYLAND <span aria-hidden="true">🍭</span>
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                Indulge in a world of latest fashion and vibrant flavours!{' '}
                <span aria-hidden="true">🍭</span> Join us in the Taffyland WhatsApp
                community, where fashion enthusiasts unite to share the joy of all
                things sweet deals!
              </p>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="mt-6 inline-flex items-center gap-2 border border-neutral-900 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Join Community</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <CommunityModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
