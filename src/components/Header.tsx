import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/pillars', label: 'Our Pillars' },
  { to: '/join', label: 'Join Us' },
  { to: '/events', label: 'Events' },
  { to: '/news', label: 'News' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  onOpenMobileMenu,
  onOpenSearch,
}) => {
  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#0E2B48] text-white border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <a
            href={`mailto:${SITE_CONFIG.emails.general}`}
            className="hover:text-[#CAA446] transition-colors font-medium whitespace-nowrap"
          >
            {SITE_CONFIG.emails.general}
          </a>
          <p className="text-white/95 font-medium tracking-wide whitespace-nowrap">
            {SITE_CONFIG.slogan}
          </p>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group"
            aria-label="The Reform Alliance Home"
          >
            <BrandMark className="w-10 h-10 lg:w-12 lg:h-12 shrink-0" />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#0E2B48] group-hover:text-[#1E6B38] transition-colors whitespace-nowrap shrink-0">
              {SITE_CONFIG.organisationName}
            </span>
          </Link>

          {/* Zone 2: Center Primary Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0E2B48] font-semibold border-[#B58E31]'
                      : 'text-[#111827]/80 border-transparent hover:text-[#0E2B48] hover:border-[#1E6B38]/40'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary Actions + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search website"
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-md text-[#111827]/75 hover:text-[#0E2B48] hover:bg-[#F5F7FA] transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              to="/join"
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-[#1E6B38] border border-[#1E6B38] rounded-md hover:bg-[#1E6B38] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Join the Movement
            </Link>

            <Link
              to="/donate"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors whitespace-nowrap shrink-0"
            >
              Donate / Support Us
            </Link>

            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Open navigation menu"
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-[#111827] hover:bg-[#F5F7FA] transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
