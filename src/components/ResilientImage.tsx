import { memo, useState } from 'react';
import { BlackBirdLogo } from './BlackBirdLogo';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
  compact?: boolean;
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
  fallbackTitle = "Black Bird's Cafe",
  fallbackSubtitle = 'Naroda, Ahmedabad',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  width,
  height,
  compact = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#181514] via-[#101013] to-[#0A0A0C] text-[#F6F2EA] text-center ${
          compact ? 'p-3' : 'p-6'
        } ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(217,104,39,0.22),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(201,164,92,0.16),transparent_55%)]"
        />
        <div className="relative z-10 flex flex-col items-center">
          <BlackBirdLogo size={compact ? 32 : 48} className={compact ? 'mb-1.5' : 'mb-3'} />
          {!compact && (
            <>
              <span className="font-display text-xl sm:text-2xl tracking-wide text-[#F6F2EA]">
                {fallbackTitle}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#C9A45C] mt-1">
                {fallbackSubtitle}
              </span>
            </>
          )}
        </div>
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
