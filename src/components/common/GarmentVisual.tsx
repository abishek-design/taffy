import { useState } from 'react';
import type { ProductMedia, ProductVisualPalette } from '../../types/store';

interface GarmentVisualProps {
  media?: ProductMedia;
  title: string;
  className?: string;
  priority?: boolean;
}

const DEFAULT_PALETTE: ProductVisualPalette = {
  primaryColor: '#E11D48',
  secondaryColor: '#FFE4E6',
  accentColor: '#141413',
  backdropColor: '#F8F7F4',
  pattern: 'solid',
  silhouette: 'dress',
};

function renderPatternOverlay(palette: ProductVisualPalette) {
  switch (palette.pattern) {
    case 'stripe':
      return (
        <g opacity="0.32">
          <rect x="65" y="45" width="8" height="175" fill={palette.secondaryColor} />
          <rect x="85" y="45" width="8" height="175" fill={palette.secondaryColor} />
          <rect x="105" y="45" width="8" height="175" fill={palette.secondaryColor} />
          <rect x="125" y="45" width="8" height="175" fill={palette.secondaryColor} />
        </g>
      );
    case 'floral':
      return (
        <g>
          <circle cx="88" cy="112" r="5" fill={palette.accentColor} opacity="0.85" />
          <circle cx="114" cy="138" r="6" fill={palette.primaryColor} opacity="0.7" />
          <circle cx="96" cy="168" r="5" fill={palette.accentColor} opacity="0.75" />
          <circle cx="118" cy="186" r="4" fill={palette.secondaryColor} opacity="0.9" />
        </g>
      );
    case 'star':
      return (
        <g fill={palette.accentColor} opacity="0.85">
          <circle cx="90" cy="95" r="3" />
          <circle cx="112" cy="108" r="2.5" />
          <circle cx="100" cy="84" r="2.5" />
        </g>
      );
    case 'check':
      return (
        <g stroke={palette.secondaryColor} strokeWidth="1.5" opacity="0.55">
          <line x1="70" y1="60" x2="70" y2="175" />
          <line x1="92" y1="60" x2="92" y2="175" />
          <line x1="114" y1="60" x2="114" y2="175" />
          <line x1="55" y1="88" x2="145" y2="88" />
          <line x1="55" y1="118" x2="145" y2="118" />
          <line x1="55" y1="148" x2="145" y2="148" />
        </g>
      );
    case 'varsity':
      return (
        <g>
          <rect x="88" y="80" width="24" height="18" rx="3" fill={palette.secondaryColor} />
          <text
            x="100"
            y="93"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={palette.primaryColor}
          >
            TK
          </text>
        </g>
      );
    default:
      return null;
  }
}

function GarmentSvgCard({
  palette,
  title,
  label,
}: {
  palette: ProductVisualPalette;
  title: string;
  label?: string;
}) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-between p-4 select-none"
      style={{ backgroundColor: palette.backdropColor }}
      role="img"
      aria-label={title}
    >
      <div className="w-full flex items-center justify-between pr-10 text-[11px] font-medium tracking-wide text-[var(--muted-foreground)]">
        <span>TAFFYKIDS STUDIO</span>
      </div>

      <svg
        viewBox="0 0 200 230"
        className="w-4/5 max-w-[190px] h-auto drop-shadow-sm"
        aria-hidden="true"
      >
        {palette.silhouette === 'dress' && (
          <g>
            <path
              d="M72 44 C82 54, 118 54, 128 44 L138 66 L128 106 L154 198 C122 206, 78 206, 46 198 L72 106 L62 66 Z"
              fill={palette.primaryColor}
            />
            <path
              d="M74 106 L126 106"
              stroke={palette.secondaryColor}
              strokeWidth="2.5"
              opacity="0.7"
            />
            <circle cx="122" cy="56" r="9" fill={palette.secondaryColor} />
            <circle cx="122" cy="56" r="4" fill={palette.accentColor} />
          </g>
        )}

        {(palette.silhouette === 'coord' || palette.silhouette === 'shirt-shorts') && (
          <g>
            <path
              d="M68 42 L132 42 L152 68 L136 82 L128 70 L128 112 L72 112 L72 70 L64 82 L48 68 Z"
              fill={palette.primaryColor}
            />
            <path
              d="M72 118 L128 118 L138 196 L106 196 L100 150 L94 196 L62 196 Z"
              fill={palette.secondaryColor}
            />
          </g>
        )}

        {palette.silhouette === 'jacket' && (
          <g>
            <path
              d="M66 46 L134 46 L156 76 L146 146 L130 144 L130 168 L70 168 L70 144 L54 146 L44 76 Z"
              fill={palette.primaryColor}
            />
            <path
              d="M66 46 L44 76 L54 146 L70 144 L70 72 Z"
              fill={palette.secondaryColor}
            />
            <path
              d="M134 46 L156 76 L146 146 L130 144 L130 72 Z"
              fill={palette.secondaryColor}
            />
            <line
              x1="100"
              y1="52"
              x2="100"
              y2="168"
              stroke={palette.accentColor}
              strokeWidth="2"
            />
          </g>
        )}

        {palette.silhouette === 'jumpsuit' && (
          <g>
            <path
              d="M72 42 L128 42 L138 66 L124 98 L142 200 L108 200 L100 140 L92 200 L58 200 L76 98 L62 66 Z"
              fill={palette.secondaryColor}
              stroke={palette.primaryColor}
              strokeWidth="2"
            />
            <rect x="74" y="96" width="52" height="7" rx="3" fill={palette.primaryColor} />
          </g>
        )}

        {palette.silhouette === 'top' && (
          <g>
            <path
              d="M68 48 L132 48 L156 78 L138 96 L128 84 L128 172 L72 172 L72 84 L62 96 L44 78 Z"
              fill={palette.primaryColor}
            />
            <path
              d="M84 48 C92 60, 108 60, 116 48"
              fill="none"
              stroke={palette.secondaryColor}
              strokeWidth="3"
            />
          </g>
        )}

        {palette.silhouette === 'bottoms' && (
          <g>
            <path
              d="M66 48 L134 48 L146 196 L108 196 L100 112 L92 196 L54 196 Z"
              fill={palette.primaryColor}
            />
            <rect x="66" y="48" width="68" height="10" fill={palette.accentColor} opacity="0.25" />
          </g>
        )}

        {palette.silhouette === 'nightwear' && (
          <g>
            <path
              d="M70 42 L130 42 L150 68 L134 84 L128 74 L128 116 L72 116 L72 74 L66 84 L50 68 Z"
              fill={palette.secondaryColor}
              stroke={palette.primaryColor}
              strokeWidth="2"
            />
            <path
              d="M72 124 L128 124 L138 196 L106 196 L100 148 L94 196 L62 196 Z"
              fill={palette.secondaryColor}
              stroke={palette.primaryColor}
              strokeWidth="2"
            />
          </g>
        )}

        {renderPatternOverlay(palette)}
      </svg>

      <div className="w-full pt-2 border-t border-black/5 flex items-center justify-between gap-2 text-[11px] text-[var(--muted-foreground)]">
        <span className="truncate">{title}</span>
        {label && <span className="shrink-0 font-medium">{label}</span>}
      </div>
    </div>
  );
}

export function GarmentVisual({
  media,
  title,
  className = '',
  priority = false,
}: GarmentVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (media?.type === 'photo' && media.src && !imgError) {
    return (
      <img
        src={media.src}
        alt={media.alt || title}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover object-top ${className}`}
      />
    );
  }

  return (
    <GarmentSvgCard
      palette={media?.palette ?? DEFAULT_PALETTE}
      title={title}
      label={media?.label}
    />
  );
}
