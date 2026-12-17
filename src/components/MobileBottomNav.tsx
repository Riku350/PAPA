import React from 'react';
import { Bell, FileText, Home, Image as ImageIcon, PhoneCall } from 'lucide-react';
import type { ActiveSection } from '../types';

interface MobileBottomNavProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
}

const MOBILE_TABS: {
  id: ActiveSection;
  label: string;
  Icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'home', label: 'होम', Icon: Home },
  { id: 'services', label: 'सेवाएं', Icon: FileText },
  { id: 'notices', label: 'सूचना', Icon: Bell },
  { id: 'gallery', label: 'गैलरी', Icon: ImageIcon },
  { id: 'contact', label: 'संपर्क', Icon: PhoneCall },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeSection,
  onNavigate,
}) => {
  return (
    <nav
      aria-label="मोबाइल नेविगेशन"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-green-100 pb-safe"
    >
      <div className="grid grid-cols-5 items-center h-14">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                isActive ? 'text-green-700' : 'text-slate-500 hover:text-green-700'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
              <span className={`text-[11px] leading-tight whitespace-nowrap ${isActive ? 'font-bold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
