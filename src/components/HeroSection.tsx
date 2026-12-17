import React, { useState } from 'react';
import { Store } from 'lucide-react';
import type { SiteSettings } from '../types';

export const PROMOTIONAL_BANNER_URL =
  'https://influential-amethyst-jttlhvcy.edgeone.dev/file.png';

interface HeroSectionProps {
  settings: SiteSettings;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ settings }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      aria-label="NANDLAL RATION SEVA प्रचार बैनर"
      className="w-full bg-white border-b border-green-100 overflow-x-hidden"
    >
      <div className="w-full max-w-6xl mx-auto">
        {!imgFailed ? (
          <img
            src={PROMOTIONAL_BANNER_URL}
            alt={`${settings.shopName} — ${settings.ownerName}, ${settings.addressHindi}`}
            width={1536}
            height={1024}
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="block w-full h-auto object-contain select-none"
          />
        ) : (
          <div className="w-full py-10 px-4 flex flex-col items-center justify-center text-center bg-green-50/60">
            <Store className="w-10 h-10 text-green-700" />
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {settings.shopName}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-slate-700">
              {settings.ownerName} · {settings.addressHindi}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
