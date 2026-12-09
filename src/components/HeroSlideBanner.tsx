import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MediaImage } from './BrandMark';

interface BannerSlide {
  id: string;
  imageUrl: string;
  alt: string;
  title: string;
  ctaLabel: string;
  ctaTo: string;
}

const HERO_SLIDES: BannerSlide[] = [
  {
    id: 'kwara-across-16-lgas',
    imageUrl: '/assets/aistudio/1796760639046_61dbdee1.jpg',
    alt: 'The Reform Alliance Kwara State banner — Reforming Today, Building Tomorrow Across Kwara State with community leaders and citizens',
    title: 'Reforming Today, Building Tomorrow Across Kwara State',
    ctaLabel: 'Join the Movement',
    ctaTo: '/join',
  },
  {
    id: 'civic-dialogue-town-halls',
    imageUrl: '/assets/aistudio/1796760611101_8f1feb36.jpg',
    alt: 'The Reform Alliance Kwara State banner — One Standard for Leadership: Improving Everyday Lives at a community town hall',
    title: 'One Standard for Leadership: Improving Everyday Lives',
    ctaLabel: 'View Events & Town Halls',
    ctaTo: '/events',
  },
  {
    id: 'civic-education-literacy',
    imageUrl: '/assets/aistudio/1796760632551_8ee76c14.jpg',
    alt: 'The Reform Alliance Kwara State banner — Equipping Kwara Wards, Campuses and Communities during an interactive civic workshop',
    title: "Equipping Kwara's Wards, Campuses & Communities",
    ctaLabel: 'Explore Civic Literacy',
    ctaTo: '/pillars#civic-education',
  },
  {
    id: 'agricultural-human-potential',
    imageUrl: '/assets/aistudio/1796760623058_344237ee.jpg',
    alt: 'The Reform Alliance Kwara State banner — Unlocking Kwara Agricultural and Human Potential showing local farmers in the field',
    title: "Unlocking Kwara's Agricultural & Human Potential",
    ctaLabel: 'Read Policy & News',
    ctaTo: '/news',
  },
];

const AUTO_ADVANCE_MS = 6000;

export const HeroSlideBanner: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isHoveredOrFocused || totalSlides <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(goToNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isHoveredOrFocused, totalSlides, goToNext]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      goToNext();
    } else {
      goToPrev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="The Reform Alliance Featured Slide Banner"
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => setIsHoveredOrFocused(false)}
      onFocus={() => setIsHoveredOrFocused(true)}
      onBlur={() => setIsHoveredOrFocused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="bg-[#091D33] border-b-2 border-[#B58E31] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CAA446]"
    >
      <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 sm:py-4">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full aspect-[16/9] overflow-hidden sm:rounded-lg bg-[#0E2B48] sm:border sm:border-white/15"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <Link
                key={slide.id}
                to={slide.ctaTo}
                tabIndex={isActive ? 0 : -1}
                aria-hidden={!isActive}
                aria-label={`${slide.title} — ${slide.ctaLabel}`}
                className={`absolute inset-0 block transition-opacity duration-300 ${
                  isActive
                    ? 'opacity-100 z-10 pointer-events-auto'
                    : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <MediaImage
                  src={slide.imageUrl}
                  alt={slide.alt}
                  fallbackTitle={slide.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
