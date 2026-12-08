interface AsrLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

/**
 * Custom editorial brand mark for ASR Events:
 * Architectural celebration arch + subtle four-point celebration spark + ASR monogram.
 */
export function AsrLogo({
  variant = 'dark',
  size = 'md',
  showText = true,
}: AsrLogoProps) {
  const strokeColor = variant === 'light' ? '#E2C992' : '#5E1B2B';
  const accentColor = variant === 'light' ? '#FAF7F2' : '#C5A059';
  const textColor = variant === 'light' ? 'text-[#FAF7F2]' : 'text-[#1F1C1D]';

  const dimensions =
    size === 'sm'
      ? 'w-8 h-8'
      : size === 'lg'
        ? 'w-14 h-14'
        : 'w-10 h-10';

  const wordmarkSize =
    size === 'sm'
      ? 'text-xl'
      : size === 'lg'
        ? 'text-3xl sm:text-4xl'
        : 'text-2xl';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dimensions} shrink-0`}
        aria-hidden="true"
      >
        {/* Outer Celebration Arch Frame */}
        <path
          d="M12 52V28C12 16.954 20.954 8 32 8C43.046 8 52 16.954 52 28V52"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Inner Fine Champagne Arch */}
        <path
          d="M17 52V28.5C17 19.94 23.716 13 32 13C40.284 13 47 19.94 47 28.5V52"
          stroke={accentColor}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Celebration Four-Point Sparkle Crown */}
        <path
          d="M32 2L33.8 6.2L38 8L33.8 9.8L32 14L30.2 9.8L26 8L30.2 6.2L32 2Z"
          fill={accentColor}
        />
        {/* Monogram Letters: ASR */}
        <text
          x="32"
          y="40"
          textAnchor="middle"
          fill={variant === 'light' ? '#FAF7F2' : '#1F1C1D'}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontWeight="700"
          fontSize="16"
          letterSpacing="1.5"
        >
          ASR
        </text>
        {/* Architectural Base Line */}
        <line
          x1="10"
          y1="52"
          x2="54"
          y2="52"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <span
          className={`font-serif ${wordmarkSize} font-semibold tracking-tight whitespace-nowrap ${textColor}`}
        >
          ASR Events
        </span>
      )}
    </span>
  );
}
