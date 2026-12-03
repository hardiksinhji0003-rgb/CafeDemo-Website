import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Cafe Pride',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0D241C] via-[#101815] to-[#0B0E0D] border border-[#C9A96E]/25 text-[#F5F1E8] p-6 text-center ${className}`}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#C9A96E] mb-3 opacity-80" />
        <span className="font-display text-xl tracking-wide text-[#F5F1E8]">
          {fallbackTitle}
        </span>
        <span className="text-xs text-[#C9A96E]/80 mt-1">
          Sargasan, Gandhinagar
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
