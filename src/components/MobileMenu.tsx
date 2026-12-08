import React, { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/pillars', label: 'What We Do / Our Pillars' },
  { to: '/join', label: 'Join Us / Membership' },
  { to: '/events', label: 'Events & Programmes' },
  { to: '/news', label: 'News & Insights' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Us' },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#111827]/65 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col justify-between overflow-y-auto">
        <div>
          <div className="px-5 h-16 flex items-center justify-between border-b border-neutral-200">
            <Link
              to="/"
              onClick={onClose}
              className="flex items-center gap-2.5"
            >
              <BrandMark className="w-9 h-9 shrink-0" />
              <span className="font-display font-bold text-base text-[#0E2B48]">
                {SITE_CONFIG.organisationName}
              </span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-[#111827] hover:bg-[#F5F7FA]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="px-4 py-5 space-y-1">
            {MOBILE_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `min-h-[48px] px-4 rounded-md flex items-center justify-between text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#ECF4EF] text-[#1E6B38] font-semibold'
                      : 'text-[#111827] hover:bg-[#F5F7FA]'
                  }`
                }
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4 opacity-50" />
              </NavLink>
            ))}
          </nav>

          <div className="px-5 pt-2 pb-6 space-y-3 border-t border-neutral-100">
            <Link
              to="/join"
              onClick={onClose}
              className="w-full min-h-[48px] px-5 py-3 flex items-center justify-center text-sm font-semibold bg-[#1E6B38] text-white rounded-md hover:bg-[#16522B] transition-colors"
            >
              Join the Movement
            </Link>
            <Link
              to="/donate"
              onClick={onClose}
              className="w-full min-h-[48px] px-5 py-3 flex items-center justify-center text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors"
            >
              Donate / Support Us
            </Link>
          </div>
        </div>

        <div className="px-5 py-5 bg-[#F5F7FA] border-t border-neutral-200 text-xs text-[#111827]/75 space-y-2">
          <p className="font-semibold text-[#0E2B48]">{SITE_CONFIG.slogan}</p>
          <p>{SITE_CONFIG.emails.general}</p>
          <div className="flex items-center gap-4 pt-1">
            <Link to="/privacy-policy" onClick={onClose} className="underline">
              Privacy Policy
            </Link>
            <Link to="/terms" onClick={onClose} className="underline">
              Terms of Membership
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
