import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileMinus2,
  FilePlus2,
  Info,
  PackageCheck,
  SearchCheck,
  ShieldAlert,
  UserCog,
} from 'lucide-react';
import { GOV_PORTALS } from '../data/defaultData';
import type { ServiceGuide } from '../types';

interface ServicesSectionProps {
  serviceGuides: ServiceGuide[];
  selectedSlug: string;
  onSelectSlug: (slug: string) => void;
  onJumpToNotices: () => void;
}

export const QUICK_SERVICE_CARDS = [
  {
    id: 'ration-distribution',
    targetSlug: 'other-services',
    action: 'notices' as const,
    titleHi: 'राशन वितरण',
    titleEn: 'Ration Distribution',
    subtitleHi: 'वितरण तिथि, समय व स्टॉक की जानकारी',
    Icon: PackageCheck,
  },
  {
    id: 'new-ration-card',
    targetSlug: 'new-ration-card',
    action: 'guide' as const,
    titleHi: 'नया राशन कार्ड',
    titleEn: 'New Ration Card',
    subtitleHi: 'आवश्यक 9 दस्तावेज़ों की पूरी सूची',
    Icon: FilePlus2,
  },
  {
    id: 'add-member',
    targetSlug: 'add-member',
    action: 'guide' as const,
    titleHi: 'सदस्य जोड़ें',
    titleEn: 'Add Member',
    subtitleHi: 'बच्चे या नवविवाहित बहू का नाम जोड़ें',
    Icon: UserCog,
  },
  {
    id: 'delete-member',
    targetSlug: 'delete-member',
    action: 'guide' as const,
    titleHi: 'सदस्य हटाएं',
    titleEn: 'Delete Member',
    subtitleHi: 'मृत्यु, विवाह या स्थानांतरण पर विलोपन',
    Icon: FileMinus2,
  },
  {
    id: 'correction',
    targetSlug: 'correction',
    action: 'guide' as const,
    titleHi: 'राशन कार्ड सुधार',
    titleEn: 'Ration Card Correction',
    subtitleHi: 'नाम, उम्र, पता या आधार त्रुटि सुधार',
    Icon: FileCheck2,
  },
  {
    id: 'check-status',
    targetSlug: 'other-services',
    action: 'portals' as const,
    titleHi: 'आवेदन स्थिति जांचें',
    titleEn: 'Check Application Status',
    subtitleHi: 'Smart PDS 2.0 व सरकारी पोर्टल लिंक',
    Icon: SearchCheck,
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  serviceGuides,
  selectedSlug,
  onSelectSlug,
  onJumpToNotices,
}) => {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const activeGuides = serviceGuides.filter((g) => g.isActive).sort((a, b) => a.order - b.order);
  const currentGuide =
    activeGuides.find((g) => g.slug === selectedSlug) || activeGuides[0];

  const toggleDocCheck = (key: string) => {
    setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="services" className="py-12 sm:py-16 border-t border-green-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* 6 Quick Service Cards */}
        <div>
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              प्रमुख राशन सेवाएं एवं मार्गदर्शन
            </h2>
            <p className="mt-2 text-base text-slate-600">
              अपनी आवश्यकता चुनें — दस्तावेज़ सूची और सही सरकारी प्रक्रिया सरल हिंदी में देखें।
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUICK_SERVICE_CARDS.map((card) => {
              const Icon = card.Icon;
              const isHighlighted = card.action === 'guide' && currentGuide?.slug === card.targetSlug;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    if (card.action === 'notices') {
                      onJumpToNotices();
                    } else if (card.action === 'portals') {
                      onSelectSlug(card.targetSlug);
                      document.getElementById('govt-portals')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      onSelectSlug(card.targetSlug);
                      document.getElementById('service-checklist-panel')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={`group text-left rounded-2xl p-5 border transition-all min-h-[116px] flex items-start gap-4 ${
                    isHighlighted
                      ? 'border-green-600 bg-green-50/70'
                      : 'border-green-100 bg-white hover:border-green-300 hover:bg-green-50/30'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-green-100 text-green-800 flex items-center justify-center shrink-0 group-hover:bg-green-700 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {card.titleHi}
                    </h3>
                    <p className="text-xs font-medium text-green-800 mt-0.5">{card.titleEn}</p>
                    <p className="mt-1.5 text-sm text-slate-600 leading-snug">
                      {card.subtitleHi}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Document Checklist Panel (A - E) */}
        <div
          id="service-checklist-panel"
          className="rounded-3xl border border-green-200 bg-green-50/35 p-5 sm:p-8"
        >
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                दस्तावेज़ जांच सूची व सेवा विवरण (Document Checklist)
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                नीचे दिए गए बटन दबाकर सेवा चुनें और घर से निकलने से पहले कागज़ात मिला लें:
              </p>
            </div>

            {/* Interactive Segmented Tabs */}
            <div
              role="tablist"
              aria-label="सेवा श्रेणी चुनें"
              className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-green-100"
            >
              {activeGuides.map((guide) => {
                const active = currentGuide?.slug === guide.slug;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectSlug(guide.slug)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-green-700 text-white'
                        : 'text-slate-700 hover:bg-green-50 hover:text-green-900'
                    }`}
                  >
                    {guide.titleHi.split('(')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>

          {currentGuide && (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Required Documents Checklist */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-green-100 p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-green-100">
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                      {currentGuide.titleHi}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">{currentGuide.titleEn}</p>
                  </div>
                  <span className="text-xs font-semibold text-green-800 tabular-nums">
                    कुल बिंदु: {currentGuide.documentsHi.length}
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {currentGuide.summaryHi}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {currentGuide.documentsHi.map((docText, idx) => {
                    const checkKey = `${currentGuide.slug}-${idx}`;
                    const isChecked = !!checkedDocs[checkKey];
                    return (
                      <li key={checkKey}>
                        <button
                          type="button"
                          onClick={() => toggleDocCheck(checkKey)}
                          className={`w-full min-h-[44px] text-left flex items-start gap-3 rounded-xl p-3 border transition-colors ${
                            isChecked
                              ? 'bg-green-50 border-green-300 text-slate-900'
                              : 'bg-white border-slate-200/80 hover:border-green-200 text-slate-800'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-5 h-5 mt-0.5 shrink-0 ${
                              isChecked ? 'text-green-700' : 'text-slate-300'
                            }`}
                          />
                          <span className="text-sm sm:text-base leading-snug">{docText}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right: Process Steps + Official Authority & Fee Disclaimer */}
              <div className="lg:col-span-5 space-y-4">
                {currentGuide.stepsHi.length > 0 && (
                  <div className="bg-white rounded-2xl border border-green-100 p-5 sm:p-6">
                    <h5 className="text-base font-bold text-slate-900">प्रक्रिया व सुझाव</h5>
                    <ol className="mt-3 space-y-2.5 text-sm text-slate-700 list-decimal list-inside leading-relaxed">
                      {currentGuide.stepsHi.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
                    <div className="space-y-2 text-sm text-amber-950 leading-relaxed">
                      <p className="font-bold">महत्वपूर्ण सरकारी सूचना</p>
                      <p>
                        राशन कार्ड आवेदन की जांच, स्वीकृति या अस्वीकृति केवल{' '}
                        <strong>अधिकृत बिहार सरकार विभाग</strong> द्वारा ही की जाती है, इस
                        वेबसाइट द्वारा नहीं। यहां कोई ऑनलाइन फॉर्म जमा नहीं होता।
                      </p>
                      <p>
                        <strong>शुल्क जानकारी:</strong> किसी भी सेवा के लागू आधिकारिक सरकारी
                        शुल्क की पुष्टि केवल संबंधित सरकारी पोर्टल पर ही करें।
                      </p>
                      {currentGuide.portalNoteHi && (
                        <p className="text-xs text-amber-900 pt-1 border-t border-amber-200/70">
                          {currentGuide.portalNoteHi}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Official Government Portals & Smart PDS 2.0 */}
        <div id="govt-portals" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                बिहार सरकारी पोर्टल एवं Smart PDS 2.0 लिंक
              </h3>
              <p className="mt-1 text-sm sm:text-base text-slate-600">
                केवल सत्यापित और सक्रिय आधिकारिक पोर्टल पर ही आवेदन या जांच करें।
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-green-800">
              <Info className="w-4 h-4 shrink-0" />
              <span>Smart PDS 2.0 (बिहार खाद्य विभाग) प्रणाली लागू</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GOV_PORTALS.map((portal) => (
              <div
                key={portal.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                  portal.status === 'active'
                    ? 'border-green-200 bg-white'
                    : 'border-slate-200 bg-slate-50/80'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{portal.nameEn}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        portal.status === 'active' ? 'text-green-700 font-semibold' : 'text-amber-700 font-semibold'
                      }
                    >
                      {portal.statusLabelHi}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-lg font-bold text-slate-900">{portal.nameHi}</h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {portal.descriptionHi}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-500 truncate max-w-[240px]">
                    {portal.url}
                  </span>
                  {portal.showActionButton ? (
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{portal.actionLabelHi}</span>
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>
                  ) : (
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                    >
                      <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>पोर्टल स्थिति देखें</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
