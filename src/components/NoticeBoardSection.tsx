import React, { useState } from 'react';
import { Bell, Calendar, CalendarClock, Clock, Megaphone, Phone, Pin } from 'lucide-react';
import type { Notice, NoticeCategory, SiteSettings } from '../types';
import { WhatsAppIcon } from './LogoEmblem';
import { PWAInstallButton } from './PWAInstallButton';

interface NoticeBoardSectionProps {
  notices: Notice[];
  settings?: SiteSettings;
  loading?: boolean;
}

const STATUS_LABELS: Record<
  SiteSettings['distributionStatus'],
  { hi: string; en: string; style: string }
> = {
  active: {
    hi: 'राशन वितरण चालू है',
    en: 'Distribution Active',
    style: 'text-green-800 bg-green-100/80 border-green-200',
  },
  upcoming: {
    hi: 'वितरण शीघ्र प्रारंभ होगा',
    en: 'Distribution Upcoming',
    style: 'text-emerald-900 bg-emerald-50 border-emerald-200',
  },
  closed: {
    hi: 'दुकान आज बंद है',
    en: 'Shop Closed Today',
    style: 'text-amber-900 bg-amber-50 border-amber-200',
  },
  server_issue: {
    hi: 'e-POS सर्वर / नेटवर्क धीमा है',
    en: 'Server / Machine Issue',
    style: 'text-rose-900 bg-rose-50 border-rose-200',
  },
};

const CATEGORY_META: Record<NoticeCategory, { hi: string; en: string; tone: string }> = {
  distribution_started: {
    hi: 'राशन वितरण शुरू',
    en: 'Distribution Started',
    tone: 'text-green-800',
  },
  stock_arrived: {
    hi: 'नया स्टॉक प्राप्त',
    en: 'Stock Arrived',
    tone: 'text-emerald-800',
  },
  timing: {
    hi: 'वितरण तिथि व समय',
    en: 'Date & Timing',
    tone: 'text-teal-800',
  },
  shop_closed: {
    hi: 'दुकान बंद सूचना',
    en: 'Shop Closed',
    tone: 'text-amber-800',
  },
  server_issue: {
    hi: 'मशीन / सर्वर समस्या',
    en: 'Machine / Server Issue',
    tone: 'text-rose-800',
  },
  govt_announcement: {
    hi: 'सरकारी घोषणा',
    en: 'Govt Announcement',
    tone: 'text-slate-800',
  },
};

function formatNoticeDate(notice: Notice): string {
  if (notice.createdAt && typeof notice.createdAt.toDate === 'function') {
    return notice.createdAt.toDate().toLocaleDateString('hi-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }
  return notice.createdAtLabel || 'नवीनतम सूचना';
}

export const NoticeBoardSection: React.FC<NoticeBoardSectionProps> = ({
  notices,
  settings,
  loading = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | NoticeCategory>('all');

  const visibleNotices = notices
    .filter((n) => n.isPublished)
    .filter((n) => selectedCategory === 'all' || n.category === selectedCategory)
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));

  const statusInfo = settings
    ? STATUS_LABELS[settings.distributionStatus] || STATUS_LABELS.active
    : null;
  const cleanPhone = settings?.phone.replace(/\s+/g, '') || '9955640355';
  const cleanWa = settings?.whatsappNumber.replace(/\D/g, '') || '919955640355';

  return (
    <section id="notices" className="py-8 sm:py-12 bg-green-50/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Live Distribution Status, Timing & Quick Call/WhatsApp Strip */}
        {settings && statusInfo && (
          <div className="rounded-2xl border border-green-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className={`rounded-xl border p-3.5 flex items-start gap-3 ${statusInfo.style}`}>
                <Megaphone className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium opacity-80">वर्तमान स्थिति · {statusInfo.en}</p>
                  <p className="text-sm sm:text-base font-bold mt-0.5">{statusInfo.hi}</p>
                </div>
              </div>

              <div className="rounded-xl border border-green-100 bg-green-50/40 p-3.5 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500">राशन वितरण तिथि</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5 tabular-nums">
                    {settings.distributionDates}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-green-100 bg-green-50/40 p-3.5 flex items-start gap-3">
                <Clock className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500">वितरण समय</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5 tabular-nums">
                    {settings.distributionTiming}
                  </p>
                </div>
              </div>
            </div>

            {settings.heroAnnouncement && (
              <p className="text-sm text-slate-700 leading-relaxed pt-3 border-t border-green-100">
                <strong className="text-green-900">मुख्य सूचना:</strong> {settings.heroAnnouncement}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2 text-sm font-bold text-white hover:bg-green-800 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>कॉल करें · {settings.phone}</span>
              </a>
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#16a34a] px-4 py-2 text-sm font-bold text-white hover:bg-[#15803d] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>व्हाट्सएप चैट</span>
              </a>
              <PWAInstallButton />
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-green-800">
              <Bell className="w-4 h-4 shrink-0" />
              <span>नंदलाल राशन सेवा सूचना पट्ट</span>
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
              ताज़ा सूचनाएं एवं वितरण अपडेट
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-white rounded-xl border border-green-100">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-green-700 text-white'
                  : 'text-slate-600 hover:bg-green-50'
              }`}
            >
              सभी
            </button>
            {(Object.keys(CATEGORY_META) as NoticeCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-green-700 text-white'
                    : 'text-slate-600 hover:bg-green-50'
                }`}
              >
                {CATEGORY_META[cat].hi}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-36 rounded-2xl bg-white border border-green-100 animate-pulse p-5"
              />
            ))}
          </div>
        ) : visibleNotices.length === 0 ? (
          <div className="rounded-2xl border border-green-100 bg-white p-8 text-center">
            <CalendarClock className="w-8 h-8 text-green-700 mx-auto" />
            <p className="mt-2 text-base font-semibold text-slate-800">
              इस श्रेणी में अभी कोई सूचना प्रकाशित नहीं है।
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleNotices.map((notice) => {
              const meta = CATEGORY_META[notice.category] || CATEGORY_META.govt_announcement;
              return (
                <article
                  key={notice.id}
                  className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
                    notice.isPinned ? 'bg-white border-green-400' : 'bg-white border-green-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className={`font-bold ${meta.tone}`}>{meta.hi}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatNoticeDate(notice)}</span>
                    </div>
                    {notice.isPinned && (
                      <span className="inline-flex items-center gap-1 text-green-800 font-semibold">
                        <Pin className="w-3.5 h-3.5" />
                        <span>प्रमुख सूचना</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {notice.titleHi}
                  </h3>
                  {notice.titleEn && (
                    <p className="text-xs font-medium text-slate-500 mt-0.5">{notice.titleEn}</p>
                  )}
                  <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                    {notice.bodyHi}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
