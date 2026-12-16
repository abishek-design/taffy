import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaTo?: string;
  align?: 'left' | 'center';
  uppercaseTitle?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaTo,
  align = 'left',
  uppercaseTitle = false,
}: SectionHeadingProps) {
  if (align === 'center') {
    return (
      <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
        {eyebrow && (
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--primary)] mb-1.5">
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-display text-2xl sm:text-[2.25rem] tracking-tight text-neutral-900 text-balance ${
            uppercaseTitle ? 'font-bold uppercase tracking-normal' : 'font-normal'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-base text-neutral-700 leading-relaxed max-w-xl">
            {subtitle}
          </p>
        )}
        {ctaLabel && ctaTo && (
          <Link
            to={ctaTo}
            className="mt-2.5 inline-flex items-center text-xs sm:text-[13px] font-normal text-neutral-600 hover:text-black transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {ctaLabel}
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-7">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="text-xs font-medium tracking-wider uppercase text-[var(--primary)] mb-1.5">
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)] text-balance ${
            uppercaseTitle ? 'uppercase' : ''
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {ctaLabel && ctaTo && (
        <Link
          to={ctaTo}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
