import React, { useEffect, useState } from 'react';
import { Compass } from 'lucide-react';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export const BRAND_LOGO_URL =
  '/assets/aistudio/InShot_20261208_151405311_621f76b1.jpg';

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-10 h-10',
  inverted = false,
}) => {
  return (
    <img
      src={BRAND_LOGO_URL}
      alt="The Reform Alliance logo"
      referrerPolicy="no-referrer"
      className={`object-contain bg-white shrink-0 ${
        inverted ? 'rounded-md p-0.5' : 'rounded'
      } ${className}`}
    />
  );
};

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export const MediaImage: React.FC<MediaImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[200px] bg-gradient-to-br from-[#0E2B48] via-[#091D33] to-[#111827] flex flex-col items-center justify-center p-6 text-center text-white"
      >
        <div className="w-10 h-10 rounded border border-[#B58E31]/60 flex items-center justify-center mb-3">
          <Compass className="w-5 h-5 text-[#CAA446]" />
        </div>
        <p className="text-sm font-medium text-white/95 max-w-xs">
          {fallbackTitle || alt}
        </p>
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
};

interface SEOHeadProps {
  title: string;
  description: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ title, description }) => {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
};
