import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFE8DF] text-[#5C5355] p-6 text-center ${className}`}
      >
        <ImageOff className="w-7 h-7 mb-2 text-[#A9843E]" aria-hidden="true" />
        <span className="font-serif text-lg font-semibold text-[#1F1C1D]">
          {fallbackTitle || 'ASR Events Visual'}
        </span>
        <span className="text-xs mt-1 text-[#5C5355]">
          Sample celebration photograph
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
