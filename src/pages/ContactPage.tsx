import React from 'react';
import {
  Mail,
  MessageCircle,
  Phone,
  MapPin,
  ArrowUpRight,
  Share2,
} from 'lucide-react';
import { SEOHead } from '../components/BrandMark';
import { ContactForm } from '../components/ContactForm';
import { SITE_CONFIG } from '../config/siteConfig';

export const ContactPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Contact Us — The Reform Alliance"
        description="Reach The Reform Alliance Secretariat for general enquiries, membership support, press requests, telephone, and WhatsApp communication."
      />

      {/* Header */}
      <section className="bg-[#0E2B48] text-white py-14 sm:py-20 border-b border-[#091D33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#CAA446]">
              Official Secretariat Desk
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight uppercase">
              WE WOULD LOVE TO HEAR FROM YOU.
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              Connect with our General Secretariat, Membership Directorate, or Press &amp; Media team across Nigeria.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F5F7FA] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Official Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#0E2B48]">
                  Official Contact Details
                </p>
                <h2 className="font-display font-bold text-2xl text-[#111827] mt-1">
                  Secretariat Directory
                </h2>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-neutral-500">General Enquiries</p>
                    <a
                      href={`mailto:${SITE_CONFIG.emails.general}`}
                      className="font-semibold text-[#111827] hover:text-[#0E2B48] transition-colors"
                    >
                      {SITE_CONFIG.emails.general}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-neutral-500">Membership</p>
                    <a
                      href={`mailto:${SITE_CONFIG.emails.membership}`}
                      className="font-semibold text-[#111827] hover:text-[#0E2B48] transition-colors"
                    >
                      {SITE_CONFIG.emails.membership}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-neutral-500">Press / Media</p>
                    <a
                      href={`mailto:${SITE_CONFIG.emails.press}`}
                      className="font-semibold text-[#111827] hover:text-[#0E2B48] transition-colors"
                    >
                      {SITE_CONFIG.emails.press}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-neutral-500">Telephone</p>
                    <a
                      href={SITE_CONFIG.phone.telUrl}
                      className="font-semibold text-[#111827] hover:text-[#0E2B48] transition-colors"
                    >
                      {SITE_CONFIG.phone.displayNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle className="w-5 h-5 text-[#B58E31] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-neutral-500">Official WhatsApp</p>
                    <a
                      href={SITE_CONFIG.whatsapp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1E6B38] hover:underline inline-flex items-center gap-1"
                    >
                      <span>{SITE_CONFIG.whatsapp.displayNumber}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-2 border-t border-neutral-100">
                  <MapPin className="w-5 h-5 text-[#1E6B38] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-neutral-500">Address</p>
                    <p className="font-semibold text-[#111827]">
                      {SITE_CONFIG.address.display}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      {SITE_CONFIG.address.fullAddressPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Channels */}
            <div
              id="social-channels"
              className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-4 scroll-mt-24"
            >
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-[#0E2B48]" />
                <h2 className="font-display font-bold text-lg text-[#111827]">
                  Official Social Media Channels
                </h2>
              </div>

              <div className="divide-y divide-neutral-100">
                {SITE_CONFIG.socialChannels.map((channel) => (
                  <div
                    key={channel.id}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#111827]">
                        {channel.platform}
                      </p>
                      <p className="text-xs text-neutral-600">
                        {channel.handleOrName}
                      </p>
                    </div>

                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E2B48] hover:underline"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B58E31]" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
};
