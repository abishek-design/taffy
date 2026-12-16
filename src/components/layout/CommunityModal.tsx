import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../common/Button';

interface CommunityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommunityModal({ isOpen, onClose }: CommunityModalProps) {
  const [phone, setPhone] = useState('');
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Enter a valid 10-digit mobile number to preview the community invite.');
      return;
    }
    setError('');
    setJoined(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Join Taffyland community"
    >
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md bg-white rounded-2xl border border-[var(--border)] shadow-2xl p-6 z-10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[var(--surface)] flex items-center justify-center text-[var(--primary)]">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]">
                Taffyland Club
              </p>
              <h2 className="font-display text-lg font-semibold text-[var(--foreground)]">
                WhatsApp Community Preview
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close community modal"
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[var(--surface)] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {joined ? (
          <div className="py-4 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" aria-hidden="true" />
            <p className="font-display text-lg font-semibold text-[var(--foreground)]">
              Demo Invite Confirmed
            </p>
            <p className="text-sm text-[var(--muted-foreground)]">
              In this frontend replica, no real WhatsApp messages are sent. Thanks for exploring Taffyland!
            </p>
            <Button
              variant="primary"
              onClick={() => {
                setJoined(false);
                setPhone('');
                onClose();
              }}
            >
              Back to Storefront
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
              Get early access to New Arrivals Club drops, birthday styling ideas, and member-only bundle offers.
            </p>
            <div>
              <label htmlFor="community-phone" className="block text-xs font-medium text-[var(--foreground)] mb-1">
                Mobile Number (Demo Only)
              </label>
              <input
                id="community-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full h-11 px-3.5 rounded-lg border border-[var(--border)] text-sm focus:outline-2 focus:outline-[var(--foreground)]"
                required
              />
            </div>
            {error && <p className="text-xs text-[var(--primary)] font-medium">{error}</p>}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button type="submit" variant="primary">
                Join Taffyland
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
