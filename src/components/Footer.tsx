import React from 'react';
import { Lock } from 'lucide-react';
import type { SiteSettings } from '../types';
import { WheatLogoIcon } from './LogoEmblem';
import { PWAInstallButton } from './PWAInstallButton';

interface FooterProps {
  settings: SiteSettings;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onOpenAdmin }) => {
  return (
    <footer className="border-t border-green-200 bg-green-50/40 pt-10 pb-24 md:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <WheatLogoIcon className="w-9 h-9 shrink-0 mt-0.5" />
            <div>
              <p className="font-display text-lg font-bold text-slate-900">{settings.shopName}</p>
              <p className="text-sm text-slate-600">
                संचालक: {settings.ownerName} · {settings.addressHindi}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <PWAInstallButton />
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Lock className="w-4 h-4 text-green-700" />
              <span>एडमिन पैनल (Admin Login)</span>
            </button>
          </div>
        </div>

        {/* Mandatory Disclaimer & Fee Information */}
        <div className="rounded-2xl border border-green-200 bg-white p-5 space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <p>
            <strong className="text-slate-900">महत्वपूर्ण अस्वीकरण (Disclaimer):</strong> यह एक
            स्वतंत्र रूप से संचालित उचित मूल्य राशन दुकान सूचना वेबसाइट है। यह{' '}
            <strong>बिहार सरकार की कोई आधिकारिक वेबसाइट नहीं है</strong>। राशन कार्ड आवेदन की
            स्वीकृति, संशोधन या कार्ड जारी करने का कार्य केवल संबंधित सरकारी विभाग द्वारा किया जाता
            है।
          </p>
          <p className="text-slate-600">
            <strong>शुल्क संबंधी जानकारी:</strong> किसी भी सेवा के लागू आधिकारिक शुल्क की जानकारी
            केवल बिहार सरकार के आधिकारिक पोर्टल (ePDS / RTPS) पर ही सत्यापित करें।
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-green-200/70 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {settings.shopName} · संपर्क: {settings.phone}
          </p>
          <p>बरवत सेना, बेतिया, वार्ड नं. 38, पश्चिम चंपारण, बिहार</p>
        </div>
      </div>
    </footer>
  );
};
