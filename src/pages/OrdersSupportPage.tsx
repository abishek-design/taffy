import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lock,
  LogOut,
  Package,
  Truck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CommunityModal } from '../components/layout/CommunityModal';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/catalog';

interface DemoOrderEntry {
  orderNumber: string;
  placedAt: string;
  status: string;
  itemCount: number;
  total: number;
  summary: string;
}

const SAMPLE_DEMO_ORDER: DemoOrderEntry = {
  orderNumber: 'TK-1028',
  placedAt: '08 Dec 2026',
  status: 'Dispatched · Demo Express',
  itemCount: 2,
  total: 2498,
  summary: 'Knit Rose Applique Dress (5-6 Years) + Groovy Club Co-ord Set',
};

export function OrdersSupportPage() {
  const { user, signInDemo, signOutDemo } = useAuth();
  const { lastOrderReceipt } = useCart();
  const [mobile, setMobile] = useState('');
  const [step, setStep] = useState<'phone' | 'otp' | 'orders'>(() =>
    user ? 'orders' : 'phone'
  );
  const [otpInput, setOtpInput] = useState('1234');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'track' | 'manage'>('track');
  const [communityOpen, setCommunityOpen] = useState(false);
  const [supportFormOpen, setSupportFormOpen] = useState(false);
  const [supportMessage, setSupportMessage] = useState('');
  const [supportSubmitted, setSupportSubmitted] = useState(false);
  const [returnDoneIds, setReturnDoneIds] = useState<string[]>([]);

  useEffect(() => {
    if (user && step === 'phone') {
      setStep('orders');
    }
  }, [user, step]);

  const digits = mobile.replace(/\D/g, '');
  const isPhoneValid = digits.length === 10;

  const ordersList: DemoOrderEntry[] = [
    ...(lastOrderReceipt
      ? [
          {
            orderNumber: lastOrderReceipt.orderNumber,
            placedAt: lastOrderReceipt.placedAt,
            status: `Confirmed · ${lastOrderReceipt.paymentMethod}`,
            itemCount: lastOrderReceipt.itemCount,
            total: lastOrderReceipt.total,
            summary: `${lastOrderReceipt.customerName} · ${lastOrderReceipt.address}`,
          },
        ]
      : []),
    SAMPLE_DEMO_ORDER,
  ];

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPhoneValid) {
      setError('Enter a valid 10-digit mobile number to continue.');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() !== '1234') {
      setError('Enter demo code 1234 to sign in and view sample orders.');
      return;
    }
    setError('');
    signInDemo('Taffy Shopper', `+91 ${digits}`);
    setStep('orders');
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (supportMessage.trim().length < 5) {
      return;
    }
    setSupportSubmitted(true);
    setSupportMessage('');
  };

  return (
    <>
      <section
        className="w-full min-h-[calc(100vh-140px)] bg-[#F4F3EE] py-8 sm:py-12 px-4 flex items-start justify-center"
        aria-label="Customer login and orders portal"
      >
        <div className="w-full max-w-[440px] bg-[#FAF9F5] rounded-2xl border border-neutral-200/90 shadow-xs overflow-hidden">
          {/* Top Brand + Customer Care Pill Header */}
          <div className="px-5 pt-5 pb-4 flex items-center justify-between gap-3">
            <Link
              to="/"
              className="font-display text-2xl font-extrabold tracking-tight text-[#F48FB1] leading-none"
              aria-label="taffykids home"
            >
              taffykids<sup className="text-[9px] font-semibold ml-0.5">®</sup>
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700">
              <Lock className="w-3 h-3 text-neutral-600" aria-hidden="true" />
              <span>Customer care</span>
            </span>
          </div>

          {/* Inner White Login & Order Lookup Card */}
          <div className="mx-5 bg-white rounded-2xl border border-neutral-200/80 p-5 sm:p-6 shadow-xs">
            {step === 'phone' && (
              <form onSubmit={handleRequestOtp}>
                <h1 className="text-base sm:text-[17px] font-semibold text-neutral-900">
                  Let’s find your orders
                </h1>
                <p className="mt-1 text-xs sm:text-[13px] text-neutral-600">
                  Use the mobile number you ordered with.
                </p>

                <div className="relative mt-5">
                  <label
                    htmlFor="orders-mobile"
                    className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-medium text-neutral-600"
                  >
                    Mobile number
                  </label>
                  <div className="flex items-center h-12 rounded-xl border border-neutral-300 px-3.5 focus-within:border-neutral-900 bg-white">
                    <span className="text-sm text-neutral-800 mr-2 select-none">+91</span>
                    <input
                      id="orders-mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/[^\d]/g, ''))}
                      placeholder="9876543210"
                      className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                {error && (
                  <p className="mt-2.5 text-xs text-rose-600 font-medium">{error}</p>
                )}

                <button
                  type="submit"
                  className={`mt-4 w-full h-11 rounded-xl text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    isPhoneValid
                      ? 'bg-[#F472B6] hover:bg-[#EC4899]'
                      : 'bg-[#F9B4D4] hover:bg-[#F48FB1]'
                  }`}
                >
                  <span>Get verification code</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <h1 className="text-base font-semibold text-neutral-900">
                    Demo verification check
                  </h1>
                  <p className="mt-1 text-xs text-neutral-600">
                    Enter demo code <span className="font-semibold text-neutral-900">1234</span> for +91 {digits}. No real SMS is sent.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="orders-otp"
                    className="block text-[11px] font-medium text-neutral-600 mb-1"
                  >
                    Verification code (Demo)
                  </label>
                  <input
                    id="orders-otp"
                    type="text"
                    maxLength={6}
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-neutral-300 text-sm tracking-widest tabular-nums focus:outline-2 focus:outline-black"
                  />
                </div>

                {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('phone');
                      setError('');
                    }}
                    className="px-4 h-11 rounded-xl border border-neutral-300 text-xs font-medium text-neutral-700 hover:border-black cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 h-11 rounded-xl bg-[#F472B6] hover:bg-[#EC4899] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    Verify &amp; Sign In
                  </button>
                </div>
              </form>
            )}

            {step === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="text-base font-semibold text-neutral-900">
                      {activeTab === 'track' ? 'Your Demo Orders' : 'Manage Demo Orders'}
                    </h1>
                    <p className="text-[11px] text-neutral-500">
                      Signed in as {user?.email || `+91 ${digits}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      signOutDemo();
                      setStep('phone');
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-600 hover:text-black cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {ordersList.map((ord) => {
                    const returned = returnDoneIds.includes(ord.orderNumber);
                    return (
                      <div
                        key={ord.orderNumber}
                        className="p-3.5 rounded-xl border border-neutral-200 bg-[#FAF9F5] space-y-1.5 text-xs"
                      >
                        <div className="flex items-center justify-between font-semibold text-neutral-900">
                          <span>{ord.orderNumber}</span>
                          <span className="tabular-nums">{formatINR(ord.total)}</span>
                        </div>
                        <p className="text-neutral-600">{ord.summary}</p>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[11px] font-medium text-emerald-700">
                            {returned ? 'Return / Exchange Requested (Demo)' : ord.status}
                          </span>
                          {!returned && (
                            <button
                              type="button"
                              onClick={() =>
                                setReturnDoneIds((prev) => [...prev, ord.orderNumber])
                              }
                              className="text-[11px] font-medium text-[#D82E6F] hover:underline cursor-pointer"
                            >
                              Request Return
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Security Note + Track / Manage Quick Strip */}
          <div className="px-6 pt-5 pb-6 text-center border-b border-neutral-200/80">
            <p className="inline-flex items-center justify-center gap-1.5 text-[11px] text-neutral-600">
              <Lock className="w-3 h-3 text-neutral-500" aria-hidden="true" />
              <span>A quick, secure check. No password needed.</span>
            </p>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setActiveTab('track')}
                className={`flex flex-col items-center gap-1.5 py-2 rounded-xl transition-colors cursor-pointer ${
                  activeTab === 'track' ? 'text-neutral-950' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <Truck className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                <span className="text-xs font-medium">Track packages</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('manage')}
                className={`flex flex-col items-center gap-1.5 py-2 rounded-xl transition-colors cursor-pointer ${
                  activeTab === 'manage' ? 'text-neutral-950' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <Package className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                <span className="text-xs font-medium">Manage orders</span>
              </button>
            </div>
          </div>

          {/* Bottom Support Actions */}
          <div className="px-6 py-7 text-center flex flex-col items-center">
            <p className="text-xs sm:text-[13px] font-medium text-neutral-800">
              A little help, whenever you need it.
            </p>

            <button
              type="button"
              onClick={() => {
                setSupportFormOpen((prev) => !prev);
                setSupportSubmitted(false);
              }}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F48FB1] hover:bg-[#EC4899] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 transition-colors cursor-pointer"
            >
              <span>Contact Taffy support</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {supportFormOpen && (
              <div className="mt-4 w-full bg-white rounded-xl border border-neutral-200 p-4 text-left">
                {supportSubmitted ? (
                  <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Demo support request noted for support@thetaffy.in.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSupportSubmit} className="space-y-2.5">
                    <label
                      htmlFor="support-msg"
                      className="block text-[11px] font-medium text-neutral-700"
                    >
                      How can we help with your order or size exchange?
                    </label>
                    <textarea
                      id="support-msg"
                      rows={2}
                      value={supportMessage}
                      onChange={(e) => setSupportMessage(e.target.value)}
                      placeholder="Order number or question..."
                      className="w-full rounded-lg border border-neutral-300 p-2 text-xs focus:outline-2 focus:outline-black"
                      required
                    />
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-black text-white text-xs font-semibold cursor-pointer"
                    >
                      Send Demo Note
                    </button>
                  </form>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setCommunityOpen(true)}
              className="mt-2.5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F48FB1] hover:bg-[#EC4899] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors cursor-pointer"
            >
              <span>Chat on WhatsApp</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <CommunityModal isOpen={communityOpen} onClose={() => setCommunityOpen(false)} />
    </>
  );
}
