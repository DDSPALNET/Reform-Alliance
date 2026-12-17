import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, ArrowUpRight, Lock } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useAdminAuth } from '../context/AdminAuthContext';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  const { authenticated } = useAdminAuth();
  return (
    <footer className="bg-[#111827] text-white border-t-2 border-[#B58E31]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandMark className="w-12 h-12 shrink-0" inverted />
              <span className="font-display font-bold text-lg tracking-tight text-white">
                {SITE_CONFIG.organisationName}
              </span>
            </Link>
            <p className="text-sm text-[#CAA446] font-medium">
              {SITE_CONFIG.slogan}
            </p>
            <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">
              A Nigerian civic and leadership movement dedicated to empowering communities, promoting accountability, and inspiring positive change through unity, leadership, and active citizens&apos; engagement.
            </p>
            <div className="pt-2">
              <Link
                to="/donate"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold bg-[#B58E31] text-[#111827] rounded-md hover:bg-[#CAA446] transition-colors"
              >
                Donate / Support Us
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link to="/" className="hover:text-[#CAA446] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#CAA446] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/pillars" className="hover:text-[#CAA446] transition-colors">
                  Our Pillars
                </Link>
              </li>
              <li>
                <Link to="/join" className="hover:text-[#CAA446] transition-colors">
                  Join Us
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#CAA446] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-[#CAA446] transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#CAA446] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#CAA446] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contacts */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Official Channels
            </h3>
            <div className="space-y-3 text-sm text-neutral-300">
              <div>
                <p className="text-xs text-neutral-400">Official Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.emails.general}`}
                  className="inline-flex items-center gap-2 text-white hover:text-[#CAA446] transition-colors mt-0.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#CAA446]" />
                  <span>{SITE_CONFIG.emails.general}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-neutral-400">Membership</p>
                <a
                  href={`mailto:${SITE_CONFIG.emails.membership}`}
                  className="inline-flex items-center gap-2 text-white hover:text-[#CAA446] transition-colors mt-0.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#CAA446]" />
                  <span>{SITE_CONFIG.emails.membership}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-neutral-400">Telephone</p>
                <a
                  href={SITE_CONFIG.phone.telUrl}
                  className="inline-flex items-center gap-2 text-white hover:text-[#CAA446] transition-colors mt-0.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#CAA446]" />
                  <span>{SITE_CONFIG.phone.displayNumber}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-neutral-400">Official WhatsApp</p>
                <a
                  href={SITE_CONFIG.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:text-[#CAA446] transition-colors mt-0.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#CAA446]" />
                  <span>{SITE_CONFIG.whatsapp.displayNumber}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-neutral-400">Secretariat</p>
                <p className="text-neutral-300 mt-0.5">{SITE_CONFIG.address.display}</p>
              </div>
            </div>
          </div>

          {/* Social & Governance */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {SITE_CONFIG.socialChannels
                .filter((channel) => channel.id !== 'instagram')
                .map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#CAA446] transition-colors"
                    >
                      <span>{channel.platform}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                ))}
            </ul>

            <div className="pt-3 border-t border-slate-700/70 space-y-2 text-xs text-neutral-400">
              <Link
                to="/privacy-policy"
                className="block hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link to="/terms" className="block hover:text-white transition-colors">
                Terms of Membership
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-8 border-t border-slate-700/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© 2026 The Reform Alliance. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-neutral-300">{SITE_CONFIG.slogan}</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${SITE_CONFIG.emails.general}`}
              className="hover:text-white transition-colors"
            >
              Email: {SITE_CONFIG.emails.general}
            </a>
            <span aria-hidden="true">·</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-600 text-neutral-200 hover:border-[#B58E31] hover:text-[#CAA446] transition-colors font-semibold"
            >
              <Lock className="w-3 h-3" />
              <span>{authenticated ? 'Admin Panel' : 'Admin Login'}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
