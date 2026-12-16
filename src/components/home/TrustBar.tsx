import { PackageCheck, RefreshCw, ShieldCheck, Truck } from 'lucide-react';

const TRUST_BENEFITS = [
  {
    icon: PackageCheck,
    title: 'Happy customer',
    description: 'Dispatched 1L+ demo orders',
  },
  {
    icon: Truck,
    title: 'Express Delivery',
    description: 'Across India in 48 hours',
  },
  {
    icon: ShieldCheck,
    title: 'Easy Refund',
    description: 'No questions asked',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: 'Free pick up',
  },
];

export function TrustBar() {
  return (
    <section
      className="py-10 sm:py-12 bg-white border-t border-neutral-100"
      aria-label="Storefront service highlights"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {TRUST_BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="w-10 h-10 flex items-center justify-center text-neutral-900 shrink-0">
                  <Icon className="w-6 h-6 stroke-[1.6]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-neutral-900">{item.title}</h3>
                  <p className="mt-0.5 text-xs text-neutral-600">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
