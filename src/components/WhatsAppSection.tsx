import React from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import type { SiteSettings } from '../types';
import { WhatsAppIcon } from './LogoEmblem';

interface WhatsAppSectionProps {
  settings: SiteSettings;
}

export const WhatsAppSection: React.FC<WhatsAppSectionProps> = ({ settings }) => {
  const cleanWa = settings.whatsappNumber.replace(/\D/g, '') || '919955640355';
  const groupUrl = settings.whatsappGroupUrl || `https://wa.me/${cleanWa}`;

  return (
    <section className="py-10 sm:py-14 border-t border-green-100 bg-green-50/45">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-green-200 bg-white p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <div className="w-20 h-20 rounded-3xl bg-[#16a34a] text-white flex items-center justify-center shrink-0 shadow-sm">
              <WhatsAppIcon className="w-11 h-11" />
            </div>
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-green-800">
                त्वरित राशन सूचना सेवा · JOIN OUR WHATSAPP GROUP
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
                हमारे व्हाट्सएप ग्रुप से जुड़ें
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                राशन वितरण शुरू होने की तारीख, दुकान खुलने का समय, नया स्टॉक और e-KYC की
                जानकारी सीधे अपने मोबाइल व्हाट्सएप पर पाएं।
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
            <a
              href={groupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#16a34a] px-6 py-3 text-base font-bold text-white hover:bg-[#15803d] transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>व्हाट्सएप ग्रुप जॉइन करें</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>

            <a
              href={`https://wa.me/${cleanWa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-green-200 bg-green-50/70 px-5 py-2.5 text-sm font-semibold text-green-900 hover:bg-green-100 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>सीधा व्हाट्सएप संदेश (+91 {settings.phone})</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
