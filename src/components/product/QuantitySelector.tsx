import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onChange: (next: number) => void;
}

export function QuantitySelector({ quantity, onChange }: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center border border-[var(--border)] rounded-lg bg-white h-12">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
        className="w-11 h-full flex items-center justify-center text-[var(--foreground)] disabled:opacity-40 cursor-pointer hover:bg-[var(--surface)] rounded-l-lg"
      >
        <Minus className="w-4 h-4" aria-hidden="true" />
      </button>
      <span
        className="w-10 text-center text-sm font-semibold tabular-nums"
        aria-live="polite"
        aria-label={`Quantity ${quantity}`}
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        aria-label="Increase quantity"
        className="w-11 h-full flex items-center justify-center text-[var(--foreground)] cursor-pointer hover:bg-[var(--surface)] rounded-r-lg"
      >
        <Plus className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
