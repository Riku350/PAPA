import React from 'react';
import { Phone } from 'lucide-react';
import { WheatLogoIcon } from './LogoEmblem';
import type { ActiveSection } from '../types';

interface HeaderProps {
  shopName: string;
  phone: string;
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
}

const NAV_ITEMS: { id: ActiveSection; label: string }[] = [
  { id: 'home', label: 'होम' },
  { id: 'services', label: 'सेवाएं' },
  { id: 'notices', label: 'सूचना पट्ट' },
  { id: 'gallery', label: 'गैलरी' },
  { id: 'contact', label: 'संपर्क' },
];

export const Header: React.FC<HeaderProps> = ({
  shopName,
  phone,
  activeSection,
  onNavigate,
}) => {
  const cleanPhone = phone.replace(/\s+/g, '');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-green-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-12 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-green-700 rounded-lg"
        >
          <WheatLogoIcon className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
          <span className="font-display">{shopName}</span>
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav aria-label="मुख्य नेविगेशन" className="hidden md:flex items-center gap-6 text-sm font-semibold">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`py-1.5 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  isActive
                    ? 'border-green-700 text-green-800'
                    : 'border-transparent text-slate-600 hover:text-green-800 hover:border-green-300'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center shrink-0">
          <a
            href={`tel:${cleanPhone}`}
            className="inline-flex min-h-[38px] md:min-h-[42px] items-center gap-2 rounded-xl bg-green-700 px-3.5 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-semibold text-white hover:bg-green-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>कॉल करें</span>
          </a>
        </div>
      </div>
    </header>
  );
};
