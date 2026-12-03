import { memo, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

function getModernVariants(src: string): { avif?: string; webp?: string } {
  if (!/\.(png|jpe?g)$/i.test(src)) {
    return {};
  }
  const base = src.replace(/\.(png|jpe?g)$/i, '');
  return {
    avif: `${base}.avif`,
    webp: `${base}.webp`,
  };
}

export const ResilientImage = memo(function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Cafe Pride',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  width,
  height,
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

  const { avif, webp } = getModernVariants(src);

  return (
    <picture className="contents">
      {avif && <source srcSet={avif} type="image/avif" />}
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </picture>
  );
});
