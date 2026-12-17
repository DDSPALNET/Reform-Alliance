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
  const [resolvedSrc, setResolvedSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setResolvedSrc(src);
    setHasError(false);
  }, [src]);

  const handleImageError = () => {
    if (resolvedSrc.startsWith('https://reformalliance.ng/')) {
      try {
        const localPath = new URL(resolvedSrc).pathname;
        if (localPath && localPath !== resolvedSrc) {
          setResolvedSrc(localPath);
          return;
        }
      } catch {
        // Fall through to fallback UI
      }
    }
    setHasError(true);
  };

  if (!resolvedSrc || hasError) {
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
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={handleImageError}
      className={className}
    />
  );
};

const CANONICAL_SITE_ORIGIN = 'https://reformalliance.ng';
const DEFAULT_SOCIAL_FLYER = '/assets/aistudio/1796760639046_61dbdee1.jpg';

function resolveAbsoluteShareImageUrl(rawSrc?: string): string {
  const fallback = `${CANONICAL_SITE_ORIGIN}${DEFAULT_SOCIAL_FLYER}`;

  if (!rawSrc) return fallback;
  const trimmed = rawSrc.trim();
  if (!trimmed || trimmed.startsWith('data:')) {
    return fallback;
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return `${CANONICAL_SITE_ORIGIN}${trimmed}`;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  const selector = `meta[${attrName}="${attrValue}"]`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetaTag(attrName: 'name' | 'property', attrValue: string): void {
  const el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (el) el.remove();
}

interface SEOHeadProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  author?: string;
  section?: string;
  jsonLd?: Record<string, unknown>;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  image,
  imageAlt,
  url,
  type = 'website',
  publishedTime,
  author,
  section,
  jsonLd,
}) => {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;

    const pathname =
      typeof window !== 'undefined' && window.location?.pathname
        ? window.location.pathname.replace(/\/+$/, '') || '/'
        : '/';
    const canonicalUrl = url || `${CANONICAL_SITE_ORIGIN}${pathname}`;
    const resolvedImage = resolveAbsoluteShareImageUrl(image);
    const resolvedAlt = imageAlt || title;

    const imageMime = /\.png(\?|$)/i.test(resolvedImage)
      ? 'image/png'
      : /\.webp(\?|$)/i.test(resolvedImage)
        ? 'image/webp'
        : 'image/jpeg';

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:type', type);
    upsertMetaTag('property', 'og:site_name', 'The Reform Alliance');
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:image', resolvedImage);
    upsertMetaTag('property', 'og:image:secure_url', resolvedImage);
    upsertMetaTag('property', 'og:image:type', imageMime);
    upsertMetaTag('property', 'og:image:width', '1200');
    upsertMetaTag('property', 'og:image:height', '630');
    upsertMetaTag('property', 'og:image:alt', resolvedAlt);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', resolvedImage);
    upsertMetaTag('name', 'twitter:image:alt', resolvedAlt);

    if (type === 'article' && publishedTime) {
      upsertMetaTag('property', 'article:published_time', publishedTime);
    } else {
      removeMetaTag('property', 'article:published_time');
    }

    if (type === 'article' && author) {
      upsertMetaTag('property', 'article:author', author);
    } else {
      removeMetaTag('property', 'article:author');
    }

    if (type === 'article' && section) {
      upsertMetaTag('property', 'article:section', section);
    } else {
      removeMetaTag('property', 'article:section');
    }

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const jsonLdId = 'tra-dynamic-jsonld';
    let scriptEl = document.getElementById(jsonLdId);
    if (serializedJsonLd) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = jsonLdId;
        scriptEl.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = serializedJsonLd.replace(/</g, '\\u003c');
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [
    title,
    description,
    image,
    imageAlt,
    url,
    type,
    publishedTime,
    author,
    section,
    serializedJsonLd,
  ]);

  return null;
};
