import { Language } from '../types/project';

interface PendingLotDrawingProps {
  lang: Language;
  lotLabel?: string;
  variant?: 'card' | 'modal' | 'lightbox';
}

export function PendingLotDrawing({
  lang,
  lotLabel,
  variant = 'card',
}: PendingLotDrawingProps) {
  const centerText = lang === 'es' ? 'Imagen pendiente' : 'Image pending';

  return (
    <div
      role="img"
      aria-label={`${centerText}${lotLabel ? ` — ${lotLabel}` : ''}`}
      className={`w-full h-full bg-slate-50 flex items-center justify-center select-none ${
        variant === 'lightbox' ? 'p-8 bg-white rounded-lg border border-slate-200' : ''
      }`}
    >
      <svg
        viewBox="0 0 400 250"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`lot-grid-${variant}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        {/* Subtle survey grid */}
        <rect width="400" height="250" fill={`url(#lot-grid-${variant})`} />

        {/* Road / frontage corridor line at bottom */}
        <line
          x1="28"
          y1="212"
          x2="372"
          y2="212"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <line
          x1="28"
          y1="218"
          x2="372"
          y2="218"
          stroke="#CBD5E1"
          strokeWidth="1"
          strokeDasharray="6 6"
        />

        {/* Outer lot parcel boundary polygon */}
        <polygon
          points="74,46 312,38 336,184 58,192"
          fill="#F0FDFA"
          fillOpacity="0.85"
          stroke="#0F766E"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Inner dashed setback / buildable perimeter */}
        <polygon
          points="88,60 298,53 319,170 74,177"
          fill="none"
          stroke="#0F766E"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />

        {/* Survey corner vertex markers */}
        {[
          [74, 46],
          [312, 38],
          [336, 184],
          [58, 192],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.75" />
          </g>
        ))}

        {/* Minimalist North indicator top-right */}
        <g transform="translate(358, 34)" stroke="#64748B" strokeWidth="1.25" fill="none">
          <line x1="0" y1="14" x2="0" y2="-8" />
          <polyline points="-4,-2 0,-8 4,-2" />
          <text
            x="0"
            y="-12"
            textAnchor="middle"
            fill="#64748B"
            stroke="none"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            N
          </text>
        </g>

        {/* Centered pending text inside the lot polygon */}
        <text
          x="196"
          y="119"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#0F172A"
          fontSize="16"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="-0.01em"
        >
          {centerText}
        </text>
      </svg>
    </div>
  );
}
